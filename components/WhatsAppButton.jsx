import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_NUMBER = "923117577270";
const WHATSAPP_MESSAGE = "Hi Abu Bakar, I visited your portfolio and would like to discuss a project.";

const WhatsAppButton = () => (
  <a
    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
    title="Chat on WhatsApp"
    className="fixed right-4 bottom-[96px] xl:right-6 xl:bottom-6 z-[60] flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white text-3xl shadow-lg shadow-black/30 transition-transform duration-300 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
  >
    <FaWhatsapp aria-hidden="true" />
  </a>
);

export default WhatsAppButton;
