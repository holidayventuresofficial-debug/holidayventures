import logoAsset from "@/assets/holiday-ventures-logo.png.asset.json";

export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <img
      src={logoAsset.url}
      alt="Holiday Ventures"
      width={1104}
      height={650}
      className={`h-11 w-auto max-w-40 object-contain ${light ? "drop-shadow-[0_2px_8px_rgba(255,255,255,0.18)]" : ""} ${className}`}
    />
  );
}
