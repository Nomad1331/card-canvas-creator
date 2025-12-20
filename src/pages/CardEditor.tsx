import { useEffect, useRef, useState, useCallback } from "react";
import { Canvas as FabricCanvas, Rect, Circle, IText, Image as FabricImage, FabricObject, TPointerEvent, TPointerEventInfo } from "fabric";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import {
  Type,
  Square,
  Circle as CircleIcon,
  Image,
  User,
  BarChart3,
  Sparkles,
  Download,
  Save,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Trash2,
  Copy,
  Layers,
  ChevronUp,
  ChevronDown,
  Undo,
  Redo,
  ZoomIn,
  ZoomOut,
  Move,
  Plus,
} from "lucide-react";
import { LayerProperties, TEMPLATE_VARIABLES } from "@/types/editor";
import { cn } from "@/lib/utils";

const CANVAS_WIDTH = 934;
const CANVAS_HEIGHT = 282;

interface Layer {
  id: string;
  name: string;
  type: string;
  visible: boolean;
  locked: boolean;
  fabricObject: FabricObject;
}

export default function CardEditor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fabricCanvas, setFabricCanvas] = useState<FabricCanvas | null>(null);
  const [selectedLayer, setSelectedLayer] = useState<Layer | null>(null);
  const [layers, setLayers] = useState<Layer[]>([]);
  const [activeTool, setActiveTool] = useState<string>("select");
  const [zoom, setZoom] = useState(100);

  // Properties state
  const [properties, setProperties] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    rotation: 0,
    opacity: 100,
    fill: "#5865F2",
    text: "",
    fontSize: 24,
    fontFamily: "Outfit",
  });

  // Initialize canvas
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = new FabricCanvas(canvasRef.current, {
      width: CANVAS_WIDTH,
      height: CANVAS_HEIGHT,
      backgroundColor: "#1a1b1e",
      selection: true,
      preserveObjectStacking: true,
    });

    canvas.freeDrawingBrush.color = "#5865F2";
    canvas.freeDrawingBrush.width = 2;

    // Add default background
    const bg = new Rect({
      width: CANVAS_WIDTH,
      height: CANVAS_HEIGHT,
      fill: "linear-gradient(135deg, #1a1b1e 0%, #2d2f34 100%)",
      selectable: false,
      evented: false,
    });
    canvas.add(bg);

    setFabricCanvas(canvas);

    // Initialize layers
    setLayers([{
      id: "bg-layer",
      name: "Background",
      type: "background",
      visible: true,
      locked: true,
      fabricObject: bg,
    }]);

    toast.success("Canvas ready! Start designing your card.");

    return () => {
      canvas.dispose();
    };
  }, []);

  // Handle selection change
  useEffect(() => {
    if (!fabricCanvas) return;

    const handleSelection = (e: TPointerEventInfo<TPointerEvent>) => {
      const selected = fabricCanvas.getActiveObject();
      if (selected) {
        const layer = layers.find(l => l.fabricObject === selected);
        if (layer) {
          setSelectedLayer(layer);
          updatePropertiesFromObject(selected);
        }
      } else {
        setSelectedLayer(null);
      }
    };

    fabricCanvas.on("selection:created", handleSelection as any);
    fabricCanvas.on("selection:updated", handleSelection as any);
    fabricCanvas.on("selection:cleared", () => setSelectedLayer(null));
    fabricCanvas.on("object:modified", (e) => {
      if (e.target) updatePropertiesFromObject(e.target);
    });

    return () => {
      fabricCanvas.off("selection:created");
      fabricCanvas.off("selection:updated");
      fabricCanvas.off("selection:cleared");
      fabricCanvas.off("object:modified");
    };
  }, [fabricCanvas, layers]);

  const updatePropertiesFromObject = (obj: FabricObject) => {
    setProperties({
      x: Math.round(obj.left || 0),
      y: Math.round(obj.top || 0),
      width: Math.round(obj.width! * (obj.scaleX || 1)),
      height: Math.round(obj.height! * (obj.scaleY || 1)),
      rotation: Math.round(obj.angle || 0),
      opacity: Math.round((obj.opacity || 1) * 100),
      fill: typeof obj.fill === 'string' ? obj.fill : "#5865F2",
      text: obj instanceof IText ? obj.text || "" : "",
      fontSize: obj instanceof IText ? obj.fontSize || 24 : 24,
      fontFamily: obj instanceof IText ? obj.fontFamily || "Outfit" : "Outfit",
    });
  };

  const addLayer = useCallback((type: string) => {
    if (!fabricCanvas) return;

    let obj: FabricObject;
    let name: string;

    switch (type) {
      case "rect":
        obj = new Rect({
          left: 100,
          top: 100,
          width: 100,
          height: 60,
          fill: "#5865F2",
          rx: 8,
          ry: 8,
        });
        name = "Rectangle";
        break;
      case "circle":
        obj = new Circle({
          left: 100,
          top: 100,
          radius: 40,
          fill: "#5865F2",
        });
        name = "Circle";
        break;
      case "text":
        obj = new IText("${username}", {
          left: 100,
          top: 100,
          fontSize: 28,
          fontFamily: "Outfit",
          fill: "#ffffff",
        });
        name = "Text";
        break;
      case "avatar":
        obj = new Circle({
          left: 50,
          top: 50,
          radius: 64,
          fill: "#36393f",
          stroke: "#5865F2",
          strokeWidth: 4,
        });
        name = "Avatar Mask";
        break;
      case "xpbar":
        obj = new Rect({
          left: 200,
          top: 200,
          width: 400,
          height: 20,
          fill: "#23a55a",
          rx: 10,
          ry: 10,
        });
        name = "XP Bar";
        break;
      default:
        return;
    }

    fabricCanvas.add(obj);
    fabricCanvas.setActiveObject(obj);
    fabricCanvas.renderAll();

    const newLayer: Layer = {
      id: `layer-${Date.now()}`,
      name: `${name} ${layers.length}`,
      type,
      visible: true,
      locked: false,
      fabricObject: obj,
    };

    setLayers(prev => [...prev, newLayer]);
    setSelectedLayer(newLayer);
    toast.success(`Added ${name}`);
  }, [fabricCanvas, layers]);

  const deleteLayer = useCallback((layerId: string) => {
    if (!fabricCanvas) return;

    const layer = layers.find(l => l.id === layerId);
    if (layer && !layer.locked) {
      fabricCanvas.remove(layer.fabricObject);
      fabricCanvas.renderAll();
      setLayers(prev => prev.filter(l => l.id !== layerId));
      setSelectedLayer(null);
      toast.success("Layer deleted");
    }
  }, [fabricCanvas, layers]);

  const toggleLayerVisibility = useCallback((layerId: string) => {
    const layer = layers.find(l => l.id === layerId);
    if (layer) {
      layer.visible = !layer.visible;
      layer.fabricObject.visible = layer.visible;
      fabricCanvas?.renderAll();
      setLayers([...layers]);
    }
  }, [fabricCanvas, layers]);

  const toggleLayerLock = useCallback((layerId: string) => {
    const layer = layers.find(l => l.id === layerId);
    if (layer) {
      layer.locked = !layer.locked;
      layer.fabricObject.selectable = !layer.locked;
      layer.fabricObject.evented = !layer.locked;
      setLayers([...layers]);
    }
  }, [layers]);

  const moveLayerOrder = useCallback((layerId: string, direction: 'up' | 'down') => {
    if (!fabricCanvas) return;
    
    const layer = layers.find(l => l.id === layerId);
    if (!layer) return;

    if (direction === 'up') {
      fabricCanvas.bringObjectForward(layer.fabricObject);
    } else {
      fabricCanvas.sendObjectBackwards(layer.fabricObject);
    }
    fabricCanvas.renderAll();
  }, [fabricCanvas, layers]);

  const updateProperty = useCallback((key: string, value: any) => {
    if (!selectedLayer || !fabricCanvas) return;

    const obj = selectedLayer.fabricObject;
    
    switch (key) {
      case 'x':
        obj.set('left', value);
        break;
      case 'y':
        obj.set('top', value);
        break;
      case 'rotation':
        obj.set('angle', value);
        break;
      case 'opacity':
        obj.set('opacity', value / 100);
        break;
      case 'fill':
        obj.set('fill', value);
        break;
      case 'text':
        if (obj instanceof IText) obj.set('text', value);
        break;
      case 'fontSize':
        if (obj instanceof IText) obj.set('fontSize', value);
        break;
    }

    fabricCanvas.renderAll();
    setProperties(prev => ({ ...prev, [key]: value }));
  }, [selectedLayer, fabricCanvas]);

  const handleExport = useCallback(() => {
    toast.info("Export would call Supabase Edge Function to render server-side image");
  }, []);

  const handleSave = useCallback(() => {
    if (!fabricCanvas) return;
    const json = fabricCanvas.toJSON();
    console.log("Design JSON:", json);
    toast.success("Design saved (would persist to Supabase custom_cards table)");
  }, [fabricCanvas]);

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-3.5rem)] flex">
        {/* Left Toolbar */}
        <div className="w-16 bg-card border-r border-border flex flex-col items-center py-4 gap-2">
          <Button
            variant={activeTool === "select" ? "default" : "ghost"}
            size="icon-sm"
            onClick={() => setActiveTool("select")}
          >
            <Move className="h-4 w-4" />
          </Button>
          <Separator className="w-8 my-2" />
          <Button variant="ghost" size="icon-sm" onClick={() => addLayer("rect")}>
            <Square className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon-sm" onClick={() => addLayer("circle")}>
            <CircleIcon className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon-sm" onClick={() => addLayer("text")}>
            <Type className="h-4 w-4" />
          </Button>
          <Separator className="w-8 my-2" />
          <Button variant="ghost" size="icon-sm" onClick={() => addLayer("avatar")}>
            <User className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon-sm" onClick={() => addLayer("xpbar")}>
            <BarChart3 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon-sm">
            <Image className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon-sm">
            <Sparkles className="h-4 w-4" />
          </Button>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 bg-editor-canvas flex flex-col">
          {/* Canvas Header */}
          <div className="h-12 bg-card/50 border-b border-border flex items-center justify-between px-4">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon-sm">
                <Undo className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon-sm">
                <Redo className="h-4 w-4" />
              </Button>
              <Separator orientation="vertical" className="h-6 mx-2" />
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon-sm" onClick={() => setZoom(z => Math.max(25, z - 25))}>
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <span className="text-sm text-muted-foreground w-12 text-center">{zoom}%</span>
                <Button variant="ghost" size="icon-sm" onClick={() => setZoom(z => Math.min(200, z + 25))}>
                  <ZoomIn className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="info">Rank Card</Badge>
              <Badge variant="glass">934 × 282</Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
              <Button variant="discord" size="sm" onClick={handleExport}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Canvas Container */}
          <div className="flex-1 flex items-center justify-center overflow-auto p-8">
            <div 
              className="shadow-2xl rounded-xl overflow-hidden border border-border"
              style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'center' }}
            >
              <canvas ref={canvasRef} className="block" />
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-80 bg-card border-l border-border flex flex-col">
          <Tabs defaultValue="layers" className="flex-1 flex flex-col">
            <TabsList className="w-full rounded-none border-b border-border bg-transparent">
              <TabsTrigger value="layers" className="flex-1">
                <Layers className="h-4 w-4 mr-2" />
                Layers
              </TabsTrigger>
              <TabsTrigger value="properties" className="flex-1">Properties</TabsTrigger>
            </TabsList>

            <TabsContent value="layers" className="flex-1 m-0">
              <ScrollArea className="h-full">
                <div className="p-4 space-y-2">
                  {[...layers].reverse().map((layer) => (
                    <div
                      key={layer.id}
                      className={cn(
                        "flex items-center gap-2 p-3 rounded-lg cursor-pointer transition-colors",
                        selectedLayer?.id === layer.id ? "bg-primary/20 border border-primary/30" : "bg-secondary/50 hover:bg-secondary"
                      )}
                      onClick={() => {
                        if (!layer.locked) {
                          fabricCanvas?.setActiveObject(layer.fabricObject);
                          fabricCanvas?.renderAll();
                          setSelectedLayer(layer);
                        }
                      }}
                    >
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={(e) => { e.stopPropagation(); toggleLayerVisibility(layer.id); }}
                      >
                        {layer.visible ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3 text-muted-foreground" />}
                      </Button>
                      <span className="flex-1 text-sm truncate">{layer.name}</span>
                      <Badge variant="secondary" className="text-[10px]">{layer.type}</Badge>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={(e) => { e.stopPropagation(); toggleLayerLock(layer.id); }}
                      >
                        {layer.locked ? <Lock className="h-3 w-3 text-muted-foreground" /> : <Unlock className="h-3 w-3" />}
                      </Button>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="properties" className="flex-1 m-0">
              <ScrollArea className="h-full">
                <div className="p-4 space-y-6">
                  {selectedLayer ? (
                    <>
                      {/* Transform */}
                      <div className="space-y-4">
                        <h4 className="text-sm font-medium text-muted-foreground">Transform</h4>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-2">
                            <Label className="text-xs">X</Label>
                            <Input
                              type="number"
                              value={properties.x}
                              onChange={(e) => updateProperty('x', parseInt(e.target.value) || 0)}
                              className="h-8"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-xs">Y</Label>
                            <Input
                              type="number"
                              value={properties.y}
                              onChange={(e) => updateProperty('y', parseInt(e.target.value) || 0)}
                              className="h-8"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-xs">Width</Label>
                            <Input
                              type="number"
                              value={properties.width}
                              className="h-8"
                              disabled
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-xs">Height</Label>
                            <Input
                              type="number"
                              value={properties.height}
                              className="h-8"
                              disabled
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs">Rotation: {properties.rotation}°</Label>
                          <Slider
                            value={[properties.rotation]}
                            onValueChange={([v]) => updateProperty('rotation', v)}
                            max={360}
                            step={1}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs">Opacity: {properties.opacity}%</Label>
                          <Slider
                            value={[properties.opacity]}
                            onValueChange={([v]) => updateProperty('opacity', v)}
                            max={100}
                            step={1}
                          />
                        </div>
                      </div>

                      <Separator />

                      {/* Fill */}
                      <div className="space-y-4">
                        <h4 className="text-sm font-medium text-muted-foreground">Fill</h4>
                        <div className="flex items-center gap-3">
                          <input
                            type="color"
                            value={properties.fill}
                            onChange={(e) => updateProperty('fill', e.target.value)}
                            className="w-10 h-10 rounded-lg border border-border cursor-pointer"
                          />
                          <Input
                            value={properties.fill}
                            onChange={(e) => updateProperty('fill', e.target.value)}
                            className="flex-1 h-8 font-mono text-xs"
                          />
                        </div>
                      </div>

                      {/* Text Properties */}
                      {selectedLayer.type === 'text' && (
                        <>
                          <Separator />
                          <div className="space-y-4">
                            <h4 className="text-sm font-medium text-muted-foreground">Text</h4>
                            <div className="space-y-2">
                              <Label className="text-xs">Content</Label>
                              <Input
                                value={properties.text}
                                onChange={(e) => updateProperty('text', e.target.value)}
                                className="h-8"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-xs">Font Size</Label>
                              <Slider
                                value={[properties.fontSize]}
                                onValueChange={([v]) => updateProperty('fontSize', v)}
                                min={8}
                                max={72}
                                step={1}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-xs">Variables</Label>
                              <div className="flex flex-wrap gap-1">
                                {TEMPLATE_VARIABLES.slice(0, 4).map((v) => (
                                  <Badge
                                    key={v.key}
                                    variant="outline"
                                    className="text-[10px] cursor-pointer hover:bg-primary/20"
                                    onClick={() => updateProperty('text', properties.text + v.key)}
                                  >
                                    {v.key}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </>
                      )}

                      <Separator />

                      {/* Actions */}
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium text-muted-foreground">Actions</h4>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => moveLayerOrder(selectedLayer.id, 'up')}>
                            <ChevronUp className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => moveLayerOrder(selectedLayer.id, 'down')}>
                            <ChevronDown className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => deleteLayer(selectedLayer.id)}
                            disabled={selectedLayer.locked}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center text-muted-foreground py-8">
                      <Layers className="h-8 w-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Select a layer to edit properties</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </DashboardLayout>
  );
}
