import Link from "next/link";
import ShapeIcon from "./shop/ShapeIcon";

// "Shop by shape": each link opens the Rings page with the Diamond Shape filter on.
// Keep in step with the shapes the rings come in (SHAPE_ORDER in data/catalog.ts).
const SHAPES = ["Round", "Oval", "Emerald", "Marquise", "Pear", "Radiant", "Cushion", "Asscher", "Princess", "Heart"];

export default function ShapeMenu({ onPick, className }: { onPick: () => void; className: string }) {
  return (
    <ul className={className}>
      {SHAPES.map((shape) => (
        <li key={shape}>
          <Link
            href={`/rings?shape=${shape}`}
            onClick={onPick}
            className="flex flex-col items-center gap-1.5 text-[#1d1d1f]/70 transition-colors hover:text-[#1d1d1f]"
          >
            <ShapeIcon shape={shape} size={30} className="" />
            <span className="text-[11px] uppercase tracking-[0.02em] sm:text-[12px] sm:tracking-[0.12em]">{shape}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
