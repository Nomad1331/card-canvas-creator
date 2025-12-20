import { useState } from "react";
import { useParams } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { 
  Trophy, 
  Medal, 
  Crown, 
  Search, 
  Share2, 
  MessageSquare,
  Zap,
  Users,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  ExternalLink
} from "lucide-react";
import { toast } from "sonner";

interface LeaderboardEntry {
  rank: number;
  id: string;
  username: string;
  avatar: string;
  level: number;
  xp: number;
  messages: number;
  progress: number;
}

const mockLeaderboard: LeaderboardEntry[] = Array.from({ length: 50 }, (_, i) => ({
  rank: i + 1,
  id: `user-${i}`,
  username: [
    "CyberNinja", "PixelWizard", "NeonDragon", "ShadowFox", "CosmicRaven",
    "ThunderWolf", "IceBlade", "FirePhoenix", "StormBringer", "VoidWalker"
  ][i % 10] + (i > 9 ? `_${Math.floor(i / 10)}` : ""),
  avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`,
  level: Math.max(1, 50 - Math.floor(i * 0.8)),
  xp: Math.max(100, 50000 - i * 900),
  messages: Math.max(10, 5000 - i * 90),
  progress: Math.random() * 100,
}));

const guildStats = {
  name: "Gaming Paradise",
  icon: "🎮",
  totalMembers: 4821,
  activeMembers: 1234,
  totalXP: 2847592,
  messagesThisWeek: 34892,
};

function RankIcon({ rank }: { rank: number }) {
  if (rank === 1) return <Crown className="h-5 w-5 text-discord-yellow" />;
  if (rank === 2) return <Medal className="h-5 w-5 text-gray-300" />;
  if (rank === 3) return <Medal className="h-5 w-5 text-amber-600" />;
  return <span className="text-sm font-mono text-muted-foreground">#{rank}</span>;
}

function LeaderboardRow({ entry, highlight }: { entry: LeaderboardEntry; highlight?: boolean }) {
  return (
    <div className={`flex items-center gap-4 p-4 rounded-lg transition-colors ${
      highlight ? "bg-primary/10 border border-primary/20" : "bg-secondary/30 hover:bg-secondary/50"
    }`}>
      <div className="w-12 flex justify-center">
        <RankIcon rank={entry.rank} />
      </div>
      <Avatar className="h-10 w-10 border-2 border-border">
        <AvatarImage src={entry.avatar} />
        <AvatarFallback>{entry.username.slice(0, 2)}</AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-foreground truncate">{entry.username}</p>
        <div className="flex items-center gap-2 mt-1">
          <Badge variant="info" className="text-[10px]">Lvl {entry.level}</Badge>
          <Progress value={entry.progress} className="h-1.5 w-24" />
        </div>
      </div>
      <div className="text-right hidden sm:block">
        <p className="text-sm font-medium text-foreground">{entry.xp.toLocaleString()} XP</p>
        <p className="text-xs text-muted-foreground">{entry.messages.toLocaleString()} msgs</p>
      </div>
    </div>
  );
}

export default function Leaderboards() {
  const { guildId } = useParams();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState<"xp" | "level" | "messages">("xp");
  const perPage = 10;

  const filteredLeaderboard = mockLeaderboard
    .filter((e) => e.username.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "xp") return b.xp - a.xp;
      if (sortBy === "level") return b.level - a.level;
      return b.messages - a.messages;
    });

  const paginatedLeaderboard = filteredLeaderboard.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.ceil(filteredLeaderboard.length / perPage);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Leaderboard link copied to clipboard!");
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Guild Header */}
        <Card variant="gradient" className="overflow-hidden">
          <div className="h-32 gradient-primary relative">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,...')] opacity-10" />
          </div>
          <CardContent className="-mt-12 relative">
            <div className="flex flex-col md:flex-row md:items-end gap-4">
              <div className="text-6xl bg-card p-4 rounded-2xl border border-border shadow-lg">
                {guildStats.icon}
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-foreground">{guildStats.name}</h1>
                <p className="text-muted-foreground">Guild Leaderboard</p>
              </div>
              <Button variant="outline" onClick={handleShare}>
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card variant="gradient">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-secondary text-discord-blurple">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">{guildStats.totalMembers.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Total Members</p>
              </div>
            </CardContent>
          </Card>
          <Card variant="gradient">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-secondary text-discord-green">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">{guildStats.activeMembers.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Active This Week</p>
              </div>
            </CardContent>
          </Card>
          <Card variant="gradient">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-secondary text-discord-yellow">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">{(guildStats.totalXP / 1000000).toFixed(1)}M</p>
                <p className="text-xs text-muted-foreground">Total XP</p>
              </div>
            </CardContent>
          </Card>
          <Card variant="gradient">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-secondary text-discord-fuchsia">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">{(guildStats.messagesThisWeek / 1000).toFixed(1)}K</p>
                <p className="text-xs text-muted-foreground">Messages This Week</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Leaderboard */}
        <Card variant="gradient">
          <CardHeader>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-discord-yellow" />
                  Leaderboard
                </CardTitle>
                <CardDescription>Top members by XP and activity</CardDescription>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search members..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <Tabs value={sortBy} onValueChange={(v) => setSortBy(v as typeof sortBy)}>
                  <TabsList>
                    <TabsTrigger value="xp">XP</TabsTrigger>
                    <TabsTrigger value="level">Level</TabsTrigger>
                    <TabsTrigger value="messages">Messages</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {paginatedLeaderboard.map((entry) => (
              <LeaderboardRow key={entry.id} entry={entry} highlight={entry.rank <= 3} />
            ))}

            {/* Pagination */}
            <div className="flex items-center justify-between pt-4">
              <p className="text-sm text-muted-foreground">
                Showing {(page - 1) * perPage + 1}-{Math.min(page * perPage, filteredLeaderboard.length)} of {filteredLeaderboard.length}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-sm px-3">
                  Page {page} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
