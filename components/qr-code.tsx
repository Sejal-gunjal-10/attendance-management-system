"use client";

interface QRCodeSVGProps {
  value: string;
  size?: number;
  level?: "L" | "M" | "Q" | "H";
  bgColor?: string;
  fgColor?: string;
}

export function QRCodeSVG({
  value,
  size = 200,
  level = "M",
  bgColor = "#FFFFFF",
  fgColor = "#000000",
}: QRCodeSVGProps) {
  // This is a simplified QR code for demonstration
  // In a real app, you would use a library like qrcode.react

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 29 29"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width={size} height={size} fill={bgColor} />

      {/* QR Code Pattern - Simplified for demo */}
      <rect x="2" y="2" width="7" height="7" fill={fgColor} />
      <rect x="4" y="4" width="3" height="3" fill={bgColor} />

      <rect x="20" y="2" width="7" height="7" fill={fgColor} />
      <rect x="22" y="4" width="3" height="3" fill={bgColor} />

      <rect x="2" y="20" width="7" height="7" fill={fgColor} />
      <rect x="4" y="22" width="3" height="3" fill={bgColor} />

      <rect x="11" y="2" width="2" height="2" fill={fgColor} />
      <rect x="15" y="2" width="3" height="1" fill={fgColor} />
      <rect x="11" y="6" width="1" height="3" fill={fgColor} />
      <rect x="14" y="5" width="2" height="2" fill={fgColor} />
      <rect x="17" y="6" width="1" height="3" fill={fgColor} />

      <rect x="2" y="11" width="3" height="1" fill={fgColor} />
      <rect x="7" y="11" width="2" height="2" fill={fgColor} />
      <rect x="11" y="11" width="3" height="3" fill={fgColor} />
      <rect x="16" y="11" width="2" height="1" fill={fgColor} />
      <rect x="20" y="11" width="3" height="1" fill={fgColor} />
      <rect x="25" y="11" width="2" height="2" fill={fgColor} />

      <rect x="2" y="15" width="1" height="3" fill={fgColor} />
      <rect x="5" y="16" width="2" height="1" fill={fgColor} />
      <rect x="11" y="16" width="1" height="2" fill={fgColor} />
      <rect x="14" y="15" width="3" height="3" fill={fgColor} />
      <rect x="19" y="16" width="2" height="1" fill={fgColor} />
      <rect x="23" y="15" width="1" height="3" fill={fgColor} />

      <rect x="11" y="20" width="2" height="2" fill={fgColor} />
      <rect x="15" y="20" width="1" height="3" fill={fgColor} />
      <rect x="18" y="20" width="2" height="2" fill={fgColor} />
      <rect x="22" y="20" width="3" height="1" fill={fgColor} />
      <rect x="20" y="23" width="2" height="2" fill={fgColor} />
      <rect x="25" y="23" width="2" height="2" fill={fgColor} />

      <rect x="11" y="25" width="3" height="1" fill={fgColor} />
      <rect x="16" y="25" width="2" height="2" fill={fgColor} />

      <text
        x="14.5"
        y="14.5"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="2"
        fill={fgColor}
      >
        QR
      </text>
    </svg>
  );
}
