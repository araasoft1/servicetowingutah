import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { business } from "@/lib/business";

const photo =
  business.gallery.find((image) => image.src.includes("pickup-roadside")) || business.gallery[0];

export default function WhyUs() {
  return (
    <Section id="why-us" tone="light" full>
      <Container>
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:order-2 md:col-span-6">
            <h2 className="max-w-[20ch] text-heading font-black uppercase">{business.whyUs.title}</h2>
            <p className="mt-8 text-body text-black/80">
            When your teenager, spouse, or family member is stranded on I-15 or anywhere in Salt Lake County or Utah County, you want more than a tow truck. You want peace of mind knowing your loved one is in good hands.<br></br><br></br>
            At Service Towing Utah, we make it easy to arrange towing for a family member, even when you cannot be there in person. We coordinate directly with our tow truck operators, provide an estimated arrival time, and keep you informed with your loved one's permission.
            <br></br><br></br>Our professional towing operators arrive presentable, communicate respectfully, explain what happens next, and handle each vehicle with care. From the first phone call to the final delivery, our goal is to make the entire experience safe, simple, and stress-free.
            <br></br><br></br>Because when someone you love needs help, they deserve the same care, respect, and attention we would want for our own family.
            
            </p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-panel bg-primary md:order-1 md:col-span-6">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
