import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  TestTube, 
  Play, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Database,
  Lock,
  Unlock,
  Eye,
  Edit,
  Trash,
  Plus,
  RefreshCw,
  Shield
} from "lucide-react";
import { toast } from "sonner";

interface RLSTestResult {
  operation: string;
  allowed: boolean;
  reason: string;
  policy?: string;
}

interface TableInfo {
  name: string;
  hasRLS: boolean;
  policies: string[];
  rowCount: number;
}

const mockTables: TableInfo[] = [
  { 
    name: "custom_cards", 
    hasRLS: true, 
    policies: ["Users can read own cards", "Users can insert own cards", "Users can update own cards"],
    rowCount: 1234 
  },
  { 
    name: "rank_templates", 
    hasRLS: true, 
    policies: ["Anyone can read published templates", "Admins can manage all templates"],
    rowCount: 45 
  },
  { 
    name: "guild_members", 
    hasRLS: true, 
    policies: ["Guild members can read own data", "Bot can update member XP"],
    rowCount: 12847 
  },
  { 
    name: "user_roles", 
    hasRLS: true, 
    policies: ["Users can read own roles", "Admins can manage roles"],
    rowCount: 12876 
  },
  { 
    name: "guilds", 
    hasRLS: true, 
    policies: ["Members can read guild info", "Owners can update guild settings"],
    rowCount: 24 
  },
];

const mockTestResults: Record<string, RLSTestResult[]> = {
  custom_cards: [
    { operation: "SELECT", allowed: true, reason: "User owns the card", policy: "Users can read own cards" },
    { operation: "INSERT", allowed: true, reason: "User ID matches auth.uid()", policy: "Users can insert own cards" },
    { operation: "UPDATE", allowed: true, reason: "User owns the card", policy: "Users can update own cards" },
    { operation: "DELETE", allowed: false, reason: "Delete policy not defined", policy: undefined },
  ],
  rank_templates: [
    { operation: "SELECT", allowed: true, reason: "Template is published", policy: "Anyone can read published templates" },
    { operation: "INSERT", allowed: false, reason: "User is not admin", policy: "Admins can manage all templates" },
    { operation: "UPDATE", allowed: false, reason: "User is not admin", policy: "Admins can manage all templates" },
    { operation: "DELETE", allowed: false, reason: "User is not admin", policy: "Admins can manage all templates" },
  ],
  guild_members: [
    { operation: "SELECT", allowed: true, reason: "User is a guild member", policy: "Guild members can read own data" },
    { operation: "INSERT", allowed: false, reason: "Only bot can insert", policy: undefined },
    { operation: "UPDATE", allowed: false, reason: "Only bot can update", policy: "Bot can update member XP" },
    { operation: "DELETE", allowed: false, reason: "Delete not allowed", policy: undefined },
  ],
  user_roles: [
    { operation: "SELECT", allowed: true, reason: "User reading own roles", policy: "Users can read own roles" },
    { operation: "INSERT", allowed: false, reason: "User is not admin", policy: "Admins can manage roles" },
    { operation: "UPDATE", allowed: false, reason: "User is not admin", policy: "Admins can manage roles" },
    { operation: "DELETE", allowed: false, reason: "User is not admin", policy: "Admins can manage roles" },
  ],
  guilds: [
    { operation: "SELECT", allowed: true, reason: "User is guild member", policy: "Members can read guild info" },
    { operation: "INSERT", allowed: false, reason: "User is not owner", policy: undefined },
    { operation: "UPDATE", allowed: false, reason: "User is not owner", policy: "Owners can update guild settings" },
    { operation: "DELETE", allowed: false, reason: "Delete not allowed", policy: undefined },
  ],
};

const currentUserRoles = ["user", "moderator"];

function OperationIcon({ operation }: { operation: string }) {
  switch (operation) {
    case "SELECT": return <Eye className="h-4 w-4" />;
    case "INSERT": return <Plus className="h-4 w-4" />;
    case "UPDATE": return <Edit className="h-4 w-4" />;
    case "DELETE": return <Trash className="h-4 w-4" />;
    default: return <Database className="h-4 w-4" />;
  }
}

export default function RLSTest() {
  const [selectedTable, setSelectedTable] = useState<string>("custom_cards");
  const [testResults, setTestResults] = useState<RLSTestResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [simulatedRole, setSimulatedRole] = useState<string>("user");

  const runTests = () => {
    setIsRunning(true);
    // Simulate API call
    setTimeout(() => {
      setTestResults(mockTestResults[selectedTable] || []);
      setIsRunning(false);
      toast.success(`RLS tests completed for ${selectedTable}`);
    }, 1000);
  };

  const tableInfo = mockTables.find(t => t.name === selectedTable);

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-discord-fuchsia/20 text-discord-fuchsia">
              <TestTube className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">RLS Test Harness</h1>
              <p className="text-muted-foreground">Test Row Level Security policies across tables</p>
            </div>
          </div>
        </div>

        {/* Current User Info */}
        <Card variant="gradient">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Shield className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Current User Roles</p>
                  <div className="flex gap-2 mt-1">
                    {currentUserRoles.map(role => (
                      <Badge key={role} variant={role === "admin" ? "warning" : role === "moderator" ? "fuchsia" : "info"}>
                        {role}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">Simulate as:</span>
                <Select value={simulatedRole} onValueChange={setSimulatedRole}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="user">User</SelectItem>
                    <SelectItem value="moderator">Moderator</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="anonymous">Anonymous</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Table Selection */}
          <Card variant="gradient">
            <CardHeader>
              <CardTitle className="text-lg">Tables</CardTitle>
              <CardDescription>Select a table to test</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-80">
                <div className="space-y-2">
                  {mockTables.map((table) => (
                    <div
                      key={table.name}
                      className={`p-3 rounded-lg cursor-pointer transition-colors ${
                        selectedTable === table.name
                          ? "bg-primary/20 border border-primary/30"
                          : "bg-secondary/50 hover:bg-secondary"
                      }`}
                      onClick={() => {
                        setSelectedTable(table.name);
                        setTestResults([]);
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Database className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium text-sm">{table.name}</span>
                        </div>
                        {table.hasRLS ? (
                          <Lock className="h-3 w-3 text-discord-green" />
                        ) : (
                          <Unlock className="h-3 w-3 text-discord-red" />
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="secondary" className="text-[10px]">
                          {table.rowCount.toLocaleString()} rows
                        </Badge>
                        <Badge variant="outline" className="text-[10px]">
                          {table.policies.length} policies
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Test Results */}
          <Card variant="gradient" className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Test Results</CardTitle>
                  <CardDescription>
                    {tableInfo ? `Testing: ${tableInfo.name}` : "Select a table"}
                  </CardDescription>
                </div>
                <Button 
                  variant="discord" 
                  onClick={runTests}
                  disabled={isRunning || !selectedTable}
                >
                  {isRunning ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Testing...
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Run Tests
                    </>
                  )}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {tableInfo && (
                <div className="mb-6">
                  <p className="text-sm font-medium text-muted-foreground mb-2">Active Policies</p>
                  <div className="flex flex-wrap gap-2">
                    {tableInfo.policies.map((policy, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {policy}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {testResults.length > 0 ? (
                <div className="space-y-3">
                  {testResults.map((result, i) => (
                    <div
                      key={i}
                      className={`p-4 rounded-lg border ${
                        result.allowed
                          ? "bg-discord-green/10 border-discord-green/30"
                          : "bg-discord-red/10 border-discord-red/30"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${
                            result.allowed ? "bg-discord-green/20" : "bg-discord-red/20"
                          }`}>
                            <OperationIcon operation={result.operation} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-medium">{result.operation}</span>
                              {result.allowed ? (
                                <Badge variant="success" className="gap-1">
                                  <CheckCircle className="h-3 w-3" />
                                  Allowed
                                </Badge>
                              ) : (
                                <Badge variant="destructive" className="gap-1">
                                  <XCircle className="h-3 w-3" />
                                  Denied
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{result.reason}</p>
                          </div>
                        </div>
                      </div>
                      {result.policy && (
                        <div className="mt-3 pt-3 border-t border-border/50">
                          <p className="text-xs text-muted-foreground">
                            Matched policy: <span className="text-foreground">{result.policy}</span>
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <TestTube className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                  <p className="text-muted-foreground">
                    Click "Run Tests" to simulate RLS policy checks
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Tests will show which operations are allowed based on current policies
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
