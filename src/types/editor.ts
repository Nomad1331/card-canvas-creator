export type LayerType = 'background' | 'image' | 'avatar' | 'text' | 'xpbar' | 'shape' | 'decoration';

export interface LayerProperties {
  id: string;
  type: LayerType;
  name: string;
  visible: boolean;
  locked: boolean;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  zIndex: number;
  
  // Type-specific properties
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  
  // Text properties
  text?: string;
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: string;
  textAlign?: 'left' | 'center' | 'right';
  
  // Image properties
  src?: string;
  
  // Shape properties
  shapeType?: 'rect' | 'circle' | 'ellipse' | 'polygon';
  cornerRadius?: number;
  
  // Avatar mask properties
  maskShape?: 'circle' | 'rounded' | 'hexagon';
  borderColor?: string;
  borderWidth?: number;
  
  // XP bar properties
  progress?: number;
  barColor?: string;
  backgroundColor?: string;
}

export interface CardDesign {
  id: string;
  name: string;
  type: 'rank' | 'welcome';
  width: number;
  height: number;
  layers: LayerProperties[];
  createdAt: string;
  updatedAt: string;
  userId?: string;
  guildId?: string;
}

export interface Template {
  id: string;
  name: string;
  type: 'rank' | 'welcome';
  description: string;
  thumbnail: string;
  design: CardDesign;
  isPublished: boolean;
  usageCount: number;
  createdAt: string;
  createdBy: string;
}

export const TEMPLATE_VARIABLES = [
  { key: '${username}', description: 'Discord username' },
  { key: '${level}', description: 'User level' },
  { key: '${xp}', description: 'Current XP' },
  { key: '${membercount}', description: 'Server member count' },
  { key: '${servername}', description: 'Discord server name' },
  { key: '${rank}', description: 'User rank position' },
  { key: '${nextlevelxp}', description: 'XP needed for next level' },
];
