import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Search, Eye, Download, Star, Filter, Grid, List } from "lucide-react";
import { toast } from "sonner";

interface Template {
  id: string;
  name: string;
  type: "rank" | "welcome";
  description: string;
  thumbnail: string;
  usageCount: number;
  author: string;
  isPremium: boolean;
}

const mockTemplates: Template[] = [
  {
    id: "1",
    name: "Neon Cyber",
    type: "rank",
    description: "Futuristic neon-styled rank card with glowing accents",
    thumbnail: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
    usageCount: 2340,
    author: "BotForge",
    isPremium: false,
  },
  {
    id: "2",
    name: "Sunset Vibes",
    type: "rank",
    description: "Warm gradient with sunset colors and smooth typography",
    thumbnail: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    usageCount: 1856,
    author: "BotForge",
    isPremium: false,
  },
  {
    id: "3",
    name: "Forest Dreams",
    type: "welcome",
    description: "Nature-inspired welcome card with earthy tones",
    thumbnail: "linear-gradient(135deg, #134e5e 0%, #71b280 100%)",
    usageCount: 1542,
    author: "BotForge",
    isPremium: false,
  },
  {
    id: "4",
    name: "Ocean Blue",
    type: "rank",
    description: "Deep blue oceanic theme with wave patterns",
    thumbnail: "linear-gradient(135deg, #2193b0 0%, #6dd5ed 100%)",
    usageCount: 1234,
    author: "BotForge",
    isPremium: true,
  },
  {
    id: "5",
    name: "Galaxy Nova",
    type: "welcome",
    description: "Space-themed welcome with star decorations",
    thumbnail: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    usageCount: 987,
    author: "BotForge",
    isPremium: true,
  },
  {
    id: "6",
    name: "Minimal Dark",
    type: "rank",
    description: "Clean, minimal dark theme with subtle accents",
    thumbnail: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
    usageCount: 876,
    author: "Community",
    isPremium: false,
  },
];

function TemplateCard({ template, onPreview, onUse }: { 
  template: Template; 
  onPreview: () => void;
  onUse: () => void;
}) {
  return (
    <Card variant="gradient" className="group overflow-hidden hover:border-primary/30 transition-all duration-300">
      <div 
        className="h-40 relative"
        style={{ background: template.thumbnail }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4 gap-2">
          <Button size="sm" variant="glass" onClick={onPreview}>
            <Eye className="h-4 w-4 mr-1" />
            Preview
          </Button>
          <Button size="sm" variant="discord" onClick={onUse}>
            <Download className="h-4 w-4 mr-1" />
            Use
          </Button>
        </div>
        <div className="absolute top-3 right-3 flex gap-1">
          <Badge variant={template.type === "rank" ? "info" : "fuchsia"}>
            {template.type}
          </Badge>
          {template.isPremium && (
            <Badge variant="warning">
              <Star className="h-3 w-3 mr-1" />
              Premium
            </Badge>
          )}
        </div>
      </div>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-foreground">{template.name}</h3>
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{template.description}</p>
          </div>
        </div>
        <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
          <span>by {template.author}</span>
          <span>{template.usageCount.toLocaleString()} uses</span>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Templates() {
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [filter, setFilter] = useState<"all" | "rank" | "welcome">("all");
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  const filteredTemplates = mockTemplates.filter((t) => {
    const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase()) ||
                         t.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || t.type === filter;
    return matchesSearch && matchesFilter;
  });

  const handleUseTemplate = (template: Template) => {
    toast.success(`Template "${template.name}" applied! Redirecting to editor...`);
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Template Gallery</h1>
            <p className="text-muted-foreground mt-1">
              Browse and use pre-designed templates for your rank and welcome cards
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)} className="w-full md:w-auto">
            <TabsList>
              <TabsTrigger value="all">All Templates</TabsTrigger>
              <TabsTrigger value="rank">Rank Cards</TabsTrigger>
              <TabsTrigger value="welcome">Welcome Cards</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search templates..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex items-center gap-1 border border-border rounded-lg p-1">
              <Button
                variant={view === "grid" ? "secondary" : "ghost"}
                size="icon-sm"
                onClick={() => setView("grid")}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={view === "list" ? "secondary" : "ghost"}
                size="icon-sm"
                onClick={() => setView("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Templates Grid */}
        <div className={view === "grid" 
          ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" 
          : "space-y-3"
        }>
          {filteredTemplates.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              onPreview={() => setSelectedTemplate(template)}
              onUse={() => handleUseTemplate(template)}
            />
          ))}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No templates found matching your criteria</p>
          </div>
        )}

        {/* Preview Dialog */}
        <Dialog open={!!selectedTemplate} onOpenChange={() => setSelectedTemplate(null)}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>{selectedTemplate?.name}</DialogTitle>
              <DialogDescription>{selectedTemplate?.description}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div 
                className="h-64 rounded-lg"
                style={{ background: selectedTemplate?.thumbnail }}
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant={selectedTemplate?.type === "rank" ? "info" : "fuchsia"}>
                    {selectedTemplate?.type} card
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {selectedTemplate?.usageCount.toLocaleString()} uses
                  </span>
                </div>
                <Button variant="discord" onClick={() => {
                  if (selectedTemplate) handleUseTemplate(selectedTemplate);
                  setSelectedTemplate(null);
                }}>
                  <Download className="h-4 w-4 mr-2" />
                  Use This Template
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
