import { Phone } from "@phosphor-icons/react/dist/ssr";
import { ActionButton } from "@/components/ui/action-button";
import { business } from "@/lib/business";

export default function PhoneLink({ className, label, showNumber = true, size = "lg" }) {
  return (
    <ActionButton
      href={business.phoneHref}
      icon={Phone}
      size={size}
      className={className}
    >
      {label ?? (showNumber ? business.phoneDisplay : "Call now")}
    </ActionButton>
  );
}
