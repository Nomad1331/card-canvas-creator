import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  MessageSquare, 
  Trophy, 
  Paintbrush, 
  ArrowRight,
  TrendingUp,
  Bot,
  Zap
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  { label: "Total Members", value: "12,847", change: "+12%", icon: Users, color: "text-discord-blurple" },
  { label: "Messages Today", value: "3,429", change: "+8%", icon: MessageSquare, color: "text-discord-green" },
  { label: "Active Guilds", value: "24", change: "+3", icon: Bot, color: "text-discord-fuchsia" },
  { label: "XP Distributed", value: "847K", change: "+24%", icon: Zap, color: "text-discord-yellow" },
];

const recentGuilds = [
  { id: "1", name: "Gaming Paradise", members: 4821, icon: "🎮" },
  { id: "2", name: "Dev Community", members: 2340, icon: "💻" },
  { id: "3", name: "Music Lovers", members: 1856, icon: "🎵" },
  { id: "4", name: "Art Studio", members: 982, icon: "🎨" },
];

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Welcome back!</h1>
            <p className="text-muted-foreground mt-1">Here's what's happening with your bot today.</p>
          </div>
          <Button variant="discord" asChild>
            <Link to="/dashboard/guild/demo/editor">
              <Paintbrush className="h-4 w-4 mr-2" />
              Open Editor
            </Link>
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label} variant="gradient" className="hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    <div className="flex items-center gap-1 mt-2">
                      <TrendingUp className="h-3 w-3 text-discord-green" />
                      <span className="text-xs text-discord-green">{stat.change}</span>
                      <span className="text-xs text-muted-foreground">vs last week</span>
                    </div>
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
          {/* Recent Guilds */}
          <Card variant="gradient" className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Your Guilds</CardTitle>
                  <CardDescription>Manage your connected Discord servers</CardDescription>
                </div>
                <Button variant="ghost" size="sm">
                  View All <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentGuilds.map((guild) => (
                  <Link
                    key={guild.id}
                    to={`/dashboard/guild/${guild.id}/editor`}
                    className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">{guild.icon}</div>
                      <div>
                        <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                          {guild.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {guild.members.toLocaleString()} members
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card variant="gradient">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks and shortcuts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/templates">
                  <Paintbrush className="h-4 w-4 mr-2" />
                  Browse Templates
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/leaderboards/demo">
                  <Trophy className="h-4 w-4 mr-2" />
                  View Leaderboards
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/admin">
                  <Users className="h-4 w-4 mr-2" />
                  Admin Panel
                </Link>
              </Button>
              
              <div className="pt-4 border-t border-border">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm font-medium">Your Roles</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="info">User</Badge>
                  <Badge variant="warning">Admin</Badge>
                  <Badge variant="fuchsia">Moderator</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
