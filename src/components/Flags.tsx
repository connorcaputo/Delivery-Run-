import { SVGProps } from "react";

export const USFlag = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 60 40" {...props}>
    {/* Red Background */}
    <rect width="60" height="40" fill="#B22234" />
    {/* White Stripes */}
    <rect y="3.08" width="60" height="3.08" fill="white" />
    <rect y="9.23" width="60" height="3.08" fill="white" />
    <rect y="15.38" width="60" height="3.08" fill="white" />
    <rect y="21.53" width="60" height="3.08" fill="white" />
    <rect y="27.69" width="60" height="3.08" fill="white" />
    <rect y="33.84" width="60" height="3.08" fill="white" />
    {/* Blue Canton */}
    <rect width="24" height="21.54" fill="#3C3B6E" />
    {/* Stars (Simplified 3x3 grid for visual clarity at small size) */}
    <circle cx="6" cy="5" r="1.2" fill="white" />
    <circle cx="12" cy="5" r="1.2" fill="white" />
    <circle cx="18" cy="5" r="1.2" fill="white" />
    <circle cx="6" cy="10" r="1.2" fill="white" />
    <circle cx="12" cy="10" r="1.2" fill="white" />
    <circle cx="18" cy="10" r="1.2" fill="white" />
    <circle cx="6" cy="15" r="1.2" fill="white" />
    <circle cx="12" cy="15" r="1.2" fill="white" />
    <circle cx="18" cy="15" r="1.2" fill="white" />
  </svg>
);

export const CanadaFlag = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 60 30" {...props}>
    {/* Red Bars */}
    <rect width="15" height="30" fill="#D52B1E" />
    <rect x="45" width="15" height="30" fill="#D52B1E" />
    {/* White Center */}
    <rect x="15" width="30" height="30" fill="white" />
    {/* Maple Leaf (Simplified) */}
    <path 
      d="M30 4 L34 14 L44 14 L36 20 L39 28 L30 22 L21 28 L24 20 L16 14 L26 14 Z" 
      fill="#D52B1E" 
      transform="translate(0, 1)"
    />
  </svg>
);