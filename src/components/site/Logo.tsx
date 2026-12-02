import logo from "@/assets/holiday-ventures-logo.png.asset.json";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <img
      src={logo.url}
      alt="Holiday Ventures"
      width={1015}
      height={695}
      className={`h-14 w-[84px] object-contain md:w-[96px] ${light ? "drop-shadow-md" : ""}`}
    />
  );
}
