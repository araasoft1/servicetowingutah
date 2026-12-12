import UnderConstruction from "@/components/ui/under-construction";
import { pageMeta } from "@/lib/business";

export const metadata = pageMeta({
  title: "Services",
  description:
    "Accident recovery, flatbed and EV transport, 24/7 roadside assistance, and commercial fleet towing across northern Utah.",
  path: "/services",
});

export default function ServicesPage() {
  return <UnderConstruction />;
}
