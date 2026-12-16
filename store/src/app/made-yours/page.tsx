import MadeYoursCollection from "@/components/made-yours/MadeYoursCollection";
import { SHARE_IMAGE } from "@/lib/site";

export const metadata = {
  title: "Personalized Diamond Jewelry",
  description:
    "Personalized lab-grown diamond jewelry: start with a piece you love, then choose the metal, stone and size to make it yours.",
  alternates: { canonical: "/made-yours" },
  openGraph: { title: "Personalized Diamond Jewelry | Wells Diamonds", description: "Personalized lab-grown diamond jewelry: start with a piece you love, then choose the metal, stone and size to make it yours.", url: "/made-yours", images: [SHARE_IMAGE] },
};

export default function MadeYoursPage() {
  return <MadeYoursCollection />;
}
