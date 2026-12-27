import { MessageCircle } from "lucide-react";
import { company } from "../data/siteData.js";

export default function WhatsAppButton() {
  return (
    <a
      href={company.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Milz Logistics on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#1FAF62] text-white shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:bg-[#15944f] focus-visible:outline-white sm:bottom-7 sm:right-7"
    >
      <MessageCircle size={25} fill="currentColor" strokeWidth={1.5} />
    </a>
  );
}
