import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { business } from "@/lib/business";

const embedSrc =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3034.4043126202637!2d-111.91151578868073!3d40.48844165115323!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87528128bda028c9%3A0xf3cecab9322cfc17!2sService%20Towing%20Utah!5e0!3m2!1sen!2s!4v1796917993448!5m2!1sen!2s";

export default function MapSnapshot() {
  return (
    <Section tone="light" padded={false} className="py-16 sm:py-20 lg:h-screen lg:pb-8 lg:pt-24">
      <Container>
        <h2 className="sr-only">Find us</h2>

        <div className="overflow-hidden rounded-panel border border-black/15 shadow-pill">
          <iframe
            src={embedSrc}
            title={`Map to ${business.name}, ${business.address.street}, ${business.address.city}, ${business.address.region}`}
            className="block h-[300px] w-full border-0 sm:h-[400px] lg:h-[min(62vh,640px)]"
            loading="lazy"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </Container>
    </Section>
  );
}
