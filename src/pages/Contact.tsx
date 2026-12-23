import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import ContactForm from "../components/ContactForm";
import { company, links, mapEmbedUrl } from "../data/siteConfig";

export default function Contact() {
  const rows = [
    { Icon: Phone, text: company.phoneDisplay, href: links.call },
    { Icon: MessageCircle, text: "WhatsApp par message karein", href: links.whatsapp() },
    { Icon: Mail, text: company.email, href: links.mail("Booking enquiry") },
    { Icon: MapPin, text: company.address },
    { Icon: Clock, text: `Open ${company.hours}` },
  ];
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-2">
      <div>
        <h1 className="text-4xl font-extrabold">Contact us</h1>
        <address className="mt-6 space-y-4 not-italic">
          {rows.map(({ Icon, text, href }) => (
            <div key={text} className="flex gap-3">
              <Icon className="shrink-0 text-saffron" aria-hidden />
              {href ? <a className="hover:underline" href={href}>{text}</a> : <span>{text}</span>}
            </div>
          ))}
        </address>
        <div className="mt-8"><ContactForm /></div>
      </div>
      <div className="glass min-h-72 overflow-hidden">
        {mapEmbedUrl
          ? <iframe title={`${company.name} location`} src={mapEmbedUrl} loading="lazy" className="h-full min-h-72 w-full border-0" />
          : <p className="p-8 text-center text-white/60">Map yahan aayega</p>}
      </div>
    </section>
  );
}
