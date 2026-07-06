"use client";

import { motion } from "motion/react";

const WHATSAPP_NUMBER = "27665270857";
const PREFILLED_MESSAGE = "Hello Kupuma, I would like to speak to someone about funeral or repatriation support.";

export default function WhatsAppButton() {
  return (
    <motion.a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(PREFILLED_MESSAGE)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Kupuma on WhatsApp"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-5 left-5 z-50 flex items-center gap-3 group"
    >
      <span className="hidden sm:inline-block bg-white text-[#111b21] text-sm font-semibold px-4 py-2.5 rounded-full shadow-lg opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
        Chat on WhatsApp
      </span>
      <span className="relative flex items-center justify-center w-16 h-16 rounded-full bg-[#25D366] shadow-2xl animate-pulse-ring-whatsapp">
        <svg viewBox="0 0 32 32" fill="white" className="w-8 h-8">
          <path d="M16.001 3.2c-7.045 0-12.8 5.755-12.8 12.8 0 2.259.594 4.472 1.72 6.416l-1.828 6.684 6.847-1.796a12.756 12.756 0 0 0 6.061 1.542h.006c7.045 0 12.8-5.755 12.8-12.8S23.052 3.2 16.001 3.2zm0 23.147h-.005a10.31 10.31 0 0 1-5.253-1.44l-.377-.224-3.911 1.025 1.045-3.814-.246-.392a10.278 10.278 0 0 1-1.578-5.502c0-5.686 4.634-10.319 10.331-10.319 2.758 0 5.35 1.075 7.298 3.028a10.243 10.243 0 0 1 3.021 7.296c-.001 5.686-4.634 10.319-10.325 10.322zm5.661-7.733c-.31-.155-1.834-.905-2.118-1.009-.284-.104-.491-.155-.698.155-.207.31-.802 1.009-.984 1.216-.181.207-.362.233-.672.078-.31-.155-1.309-.482-2.492-1.537-.921-.822-1.543-1.837-1.724-2.147-.181-.31-.019-.478.136-.632.14-.139.31-.362.465-.543.155-.181.207-.31.31-.517.104-.207.052-.388-.026-.543-.078-.155-.698-1.681-.957-2.303-.252-.605-.508-.523-.698-.533-.181-.009-.388-.011-.595-.011-.207 0-.543.078-.828.388-.284.31-1.086 1.061-1.086 2.588 0 1.527 1.112 3.003 1.267 3.21.155.207 2.19 3.344 5.307 4.69.741.32 1.319.512 1.77.654.744.236 1.421.203 1.956.123.597-.089 1.834-.75 2.093-1.474.259-.724.259-1.345.181-1.474-.078-.129-.284-.207-.594-.362z" />
        </svg>
      </span>
    </motion.a>
  );
}
