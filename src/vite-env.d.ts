/// <reference types="vite/client" />
declare module '*.css';
declare module 'lucide-react' {
  import type { ComponentType, SVGProps } from 'react';
  type IconProps = SVGProps<SVGSVGElement> & { size?: number | string };
  export const AlertTriangle: ComponentType<IconProps>;
  export const ArrowLeft: ComponentType<IconProps>;
  export const CheckCircle2: ComponentType<IconProps>;
  export const LockKeyhole: ComponentType<IconProps>;
  export const Medal: ComponentType<IconProps>;
  export const Radio: ComponentType<IconProps>;
  export const Trophy: ComponentType<IconProps>;
}
