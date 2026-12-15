import { Suspense } from "react";
import InColorCollection from "@/components/in-color/InColorCollection";
import { SHARE_IMAGE } from "@/lib/site";

export const metadata = {
  title: "Colored Diamond & Gemstone Jewelry",
  description:
    "Pink, yellow and blue lab-grown diamond jewelry and gemstones by color. Necklaces, rings, earrings and bracelets, made to order.",
  alternates: { canonical: "/in-color" },
  openGraph: { title: "Colored Diamond & Gemstone Jewelry | Wells Diamonds", description: "Pink, yellow and blue lab-grown diamond jewelry and gemstones by color. Necklaces, rings, earrings and bracelets, made to order.", url: "/in-color", images: [SHARE_IMAGE] },
};

export default function InColorPage() {
  return (
    <Suspense>
      <InColorCollection />
    </Suspense>
  );
}
