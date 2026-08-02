import { MessageCircle } from "lucide-react";
import { SANSTHA } from "../data/site";
import { useScrollY } from "../hooks/useMotion";

export default function WhatsAppFab() {
  const show = useScrollY() > 450;

  return (
    <a
      href={`https://wa.me/${SANSTHA.whatsapp}?text=${encodeURIComponent(
        "नमस्कार, मला २०२६-२७ च्या बॅचेसची माहिती हवी आहे."
      )}`}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp वर चौकशी करा"
      className={`no-print group fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-leaf px-5 py-3.5 shadow-2xl transition-all duration-500 hover:bg-leaf-dark ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-16 opacity-0"
      }`}
    >
      <MessageCircle size={20} className="text-white" />
      <span className="hidden text-[14.5px] font-semibold text-white sm:block">WhatsApp वर विचारा</span>
    </a>
  );
}
