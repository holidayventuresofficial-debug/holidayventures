import logoAsset from "@/assets/holiday-ventures-logo-gold.png.asset.json";

export function Logo({ className = "" }: { light?: boolean; className?: string }) {
  return (
    <img
      src={logoAsset.url}
      alt="Holiday Ventures"
      width={1774}
      height={887}
      className={`h-12 w-auto max-w-44 rounded-md object-contain ${className}`}
    />
  );
}
