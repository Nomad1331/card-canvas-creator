import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff,
  Star,
  MoreVertical,
  Save
} from "lucide-react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface AdminTemplate {
  id: string;
  name: string;
  type: "rank" | "welcome";
  description: string;
  thumbnail: string;
  isPublished: boolean;
  isPremium: boolean;
  usageCount: number;
  createdAt: string;
}

const mockAdminTemplates: AdminTemplate[] = [
  {
    id: "1",
    name: "Neon Cyber",
    type: "rank",
    description: "Futuristic neon-styled rank card",
    thumbnail: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
    isPublished: true,
    isPremium: false,
    usageCount: 2340,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Sunset Vibes",
    type: "rank",
    description: "Warm gradient with sunset colors",
    thumbnail: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    isPublished: true,
    isPremium: false,
    usageCount: 1856,
    createdAt: "2024-01-10",
  },
  {
    id: "3",
    name: "Forest Dreams",
    type: "welcome",
    description: "Nature-inspired welcome card",
    thumbnail: "linear-gradient(135deg, #134e5e 0%, #71b280 100%)",
    isPublished: false,
    isPremium: false,
    usageCount: 0,
    createdAt: "2024-02-01",
  },
];

export default function AdminTemplates() {
  const [templates, setTemplates] = useState<AdminTemplate[]>(mockAdminTemplates);
  const [search, setSearch] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newTemplate, setNewTemplate] = useState({
    name: "",
    type: "rank" as "rank" | "welcome",
    description: "",
    isPremium: false,
  });

  const filteredTemplates = templates.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  const togglePublish = (id: string) => {
    setTemplates(prev =>
      prev.map(t => t.id === id ? { ...t, isPublished: !t.isPublished } : t)
    );
    toast.success("Template visibility updated");
  };

  const deleteTemplate = (id: string) => {
    setTemplates(prev => prev.filter(t => t.id !== id));
    toast.success("Template deleted");
  };

  const createTemplate = () => {
    const template: AdminTemplate = {
      id: `new-${Date.now()}`,
      name: newTemplate.name,
      type: newTemplate.type,
      description: newTemplate.description,
      thumbnail: "linear-gradient(135deg, #5865F2 0%, #7289da 100%)",
      isPublished: false,
      isPremium: newTemplate.isPremium,
      usageCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setTemplates(prev => [...prev, template]);
    setIsCreateOpen(false);
    setNewTemplate({ name: "", type: "rank", description: "", isPremium: false });
    toast.success("Template created! Open in editor to design.");
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Template Management</h1>
            <p className="text-muted-foreground mt-1">
              Create, edit, and manage template library
            </p>
          </div>
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button variant="discord">
                <Plus className="h-4 w-4 mr-2" />
                Create Template
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Template</DialogTitle>
                <DialogDescription>
                  Add a new template to the library
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Template Name</Label>
                  <Input
                    placeholder="e.g., Galaxy Nova"
                    value={newTemplate.name}
                    onChange={(e) => setNewTemplate(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select
                    value={newTemplate.type}
                    onValueChange={(v) => setNewTemplate(prev => ({ ...prev, type: v as "rank" | "welcome" }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rank">Rank Card</SelectItem>
                      <SelectItem value="welcome">Welcome Card</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    placeholder="Brief description of the template"
                    value={newTemplate.description}
                    onChange={(e) => setNewTemplate(prev => ({ ...prev, description: e.target.value }))}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Premium Template</Label>
                    <p className="text-xs text-muted-foreground">Restrict to premium users</p>
                  </div>
                  <Switch
                    checked={newTemplate.isPremium}
                    onCheckedChange={(v) => setNewTemplate(prev => ({ ...prev, isPremium: v }))}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                  Cancel
                </Button>
                <Button variant="discord" onClick={createTemplate} disabled={!newTemplate.name}>
                  <Save className="h-4 w-4 mr-2" />
                  Create & Open Editor
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search */}
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search templates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Templates Table */}
        <Card variant="gradient">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Template</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Type</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Usage</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Created</th>
                    <th className="text-right p-4 text-sm font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTemplates.map((template) => (
                    <tr key={template.id} className="border-b border-border/50 hover:bg-secondary/30">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-16 h-10 rounded-lg"
                            style={{ background: template.thumbnail }}
                          />
                          <div>
                            <p className="font-medium text-foreground flex items-center gap-2">
                              {template.name}
                              {template.isPremium && (
                                <Star className="h-3 w-3 text-discord-yellow" />
                              )}
                            </p>
                            <p className="text-xs text-muted-foreground truncate max-w-xs">
                              {template.description}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <Badge variant={template.type === "rank" ? "info" : "fuchsia"}>
                          {template.type}
                        </Badge>
                      </td>
                      <td className="p-4">
                        <Badge variant={template.isPublished ? "success" : "secondary"}>
                          {template.isPublished ? "Published" : "Draft"}
                        </Badge>
                      </td>
                      <td className="p-4 text-sm text-muted-foreground">
                        {template.usageCount.toLocaleString()}
                      </td>
                      <td className="p-4 text-sm text-muted-foreground">
                        {template.createdAt}
                      </td>
                      <td className="p-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon-sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit in Canvas
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => togglePublish(template.id)}>
                              {template.isPublished ? (
                                <>
                                  <EyeOff className="h-4 w-4 mr-2" />
                                  Unpublish
                                </>
                              ) : (
                                <>
                                  <Eye className="h-4 w-4 mr-2" />
                                  Publish
                                </>
                              )}
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => deleteTemplate(template.id)}
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
