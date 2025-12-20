import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Users, 
  Database, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Activity,
  Server,
  Lock,
  Key,
  TrendingUp,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";

const adminStats = [
  { label: "Total Users", value: "12,847", icon: Users, color: "text-discord-blurple" },
  { label: "Active Sessions", value: "1,234", icon: Activity, color: "text-discord-green" },
  { label: "Database Size", value: "2.4 GB", icon: Database, color: "text-discord-fuchsia" },
  { label: "Security Alerts", value: "3", icon: AlertTriangle, color: "text-discord-yellow" },
];

const roleDistribution = [
  { role: "admin", count: 5, color: "bg-discord-red" },
  { role: "moderator", count: 24, color: "bg-discord-yellow" },
  { role: "user", count: 12818, color: "bg-discord-blurple" },
];

const recentActivity = [
  { action: "User role updated", user: "CyberNinja", time: "2 min ago", status: "success" },
  { action: "RLS policy modified", user: "Admin", time: "15 min ago", status: "warning" },
  { action: "Template published", user: "PixelWizard", time: "1 hour ago", status: "success" },
  { action: "Failed login attempt", user: "unknown", time: "2 hours ago", status: "error" },
  { action: "Database backup", user: "System", time: "6 hours ago", status: "success" },
];

export default function Admin() {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl gradient-primary glow-primary">
                <Shield className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
                <p className="text-muted-foreground">Manage users, roles, and system settings</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="success" className="gap-1">
              <CheckCircle className="h-3 w-3" />
              System Healthy
            </Badge>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {adminStats.map((stat) => (
            <Card key={stat.label} variant="gradient">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl bg-secondary ${stat.color}`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <Card variant="gradient" className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common admin tasks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/admin/templates">
                  <Server className="h-4 w-4 mr-2" />
                  Manage Templates
                  <ArrowRight className="h-4 w-4 ml-auto" />
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/admin/rls-test">
                  <Lock className="h-4 w-4 mr-2" />
                  RLS Test Harness
                  <ArrowRight className="h-4 w-4 ml-auto" />
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Key className="h-4 w-4 mr-2" />
                API Keys
                <ArrowRight className="h-4 w-4 ml-auto" />
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Database className="h-4 w-4 mr-2" />
                Database Viewer
                <ArrowRight className="h-4 w-4 ml-auto" />
              </Button>
            </CardContent>
          </Card>

          {/* Role Distribution */}
          <Card variant="gradient">
            <CardHeader>
              <CardTitle>Role Distribution</CardTitle>
              <CardDescription>User roles across the platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {roleDistribution.map((role) => (
                  <div key={role.role} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="capitalize font-medium">{role.role}</span>
                      <span className="text-muted-foreground">{role.count.toLocaleString()}</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${role.color} rounded-full transition-all`}
                        style={{ width: `${(role.count / 12847) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-3">Your Roles</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="warning">admin</Badge>
                  <Badge variant="fuchsia">moderator</Badge>
                  <Badge variant="info">user</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card variant="gradient">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest admin actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className={`mt-1 p-1 rounded-full ${
                      activity.status === "success" ? "bg-discord-green/20 text-discord-green" :
                      activity.status === "warning" ? "bg-discord-yellow/20 text-discord-yellow" :
                      "bg-discord-red/20 text-discord-red"
                    }`}>
                      {activity.status === "success" ? <CheckCircle className="h-3 w-3" /> :
                       activity.status === "warning" ? <AlertTriangle className="h-3 w-3" /> :
                       <XCircle className="h-3 w-3" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">by {activity.user}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
