import React from 'react';
import {
  Compass,
  Cpu,
  Layers,
  Monitor,
  Palette,
  Server,
  Smartphone,
} from 'lucide-react';

interface CategoryIconProps {
  maDanhMuc: string;
  size?: number;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ maDanhMuc, size = 20 }) => {
  switch (maDanhMuc) {
    case 'BackEnd':
      return <Server size={size} aria-hidden="true" />;
    case 'Design':
      return <Palette size={size} aria-hidden="true" />;
    case 'DiDong':
      return <Smartphone size={size} aria-hidden="true" />;
    case 'FrontEnd':
      return <Monitor size={size} aria-hidden="true" />;
    case 'FullStack':
      return <Layers size={size} aria-hidden="true" />;
    case 'TuDuy':
      return <Cpu size={size} aria-hidden="true" />;
    default:
      return <Compass size={size} aria-hidden="true" />;
  }
};
