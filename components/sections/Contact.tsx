import { SectionHeader } from "@/components/ui/SectionHeader";
import { ConnectPanel } from "./ConnectPanel";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-h" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader id="contact" file="connect.sh" title="Let's connect" />
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5"><ConnectPanel /></div>
          <div className="lg:col-span-6 lg:col-start-7 lg:mt-12"><ContactForm /></div>
        </div>
      </div>
    </section>
  );
}
