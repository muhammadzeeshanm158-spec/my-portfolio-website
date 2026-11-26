import React from "react";
import { FaWhatsapp } from "react-icons/fa";

const WhatsAppButton = () => {
  const phoneNumber = "923232105875";
  const message = "Hello Zeeshan! I want to build a website.";
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <>
      <style>{`
        @keyframes whatsapp-pulse {
          0% {
            transform: scale(1);
            opacity: 0.75;
          }
          70% {
            transform: scale(1.75);
            opacity: 0;
          }
          100% {
            transform: scale(1.75);
            opacity: 0;
          }
        }

        @keyframes whatsapp-float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-6px);
          }
        }

        @keyframes whatsapp-wiggle {
          0%, 60%, 100% {
            transform: rotate(0deg) scale(1);
          }
          65% {
            transform: rotate(-14deg) scale(1.1);
          }
          75% {
            transform: rotate(14deg) scale(1.1);
          }
          85% {
            transform: rotate(-8deg) scale(1.05);
          }
          92% {
            transform: rotate(8deg) scale(1.05);
          }
        }

        .whatsapp-ring-1 {
          animation: whatsapp-pulse 2.2s cubic-bezier(0.24, 0, 0.38, 1) infinite;
        }

        .whatsapp-ring-2 {
          animation: whatsapp-pulse 2.2s cubic-bezier(0.24, 0, 0.38, 1) 1.1s infinite;
        }

        .whatsapp-float-btn {
          animation: whatsapp-float 3s ease-in-out infinite;
        }

        .group:hover .whatsapp-float-btn {
          animation-play-state: paused;
        }

        .whatsapp-icon {
          animation: whatsapp-wiggle 3s ease-in-out infinite;
        }
      `}</style>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="group fixed bottom-5 right-5 z-50 flex items-center gap-2"
        title="Chat on WhatsApp"
      >
        {/* Tooltip */}
        <span className="max-w-0 overflow-hidden whitespace-nowrap bg-gray-900 text-white text-sm font-medium px-0 py-2.5 rounded-full opacity-0 group-hover:max-w-xs group-hover:px-4 group-hover:opacity-100 transition-all duration-500 shadow-lg">
          Chat on WhatsApp
        </span>

        {/* Button */}
        <span className="whatsapp-float-btn relative w-14 h-14 shrink-0 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg shadow-green-500/40 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#20bd5a] group-hover:shadow-xl group-hover:shadow-green-500/50 active:scale-95">
          {/* Double Ripple Rings */}
          <span className="whatsapp-ring-1 absolute inset-0 rounded-full border-2 border-[#25D366] pointer-events-none"></span>
          <span className="whatsapp-ring-2 absolute inset-0 rounded-full border-2 border-[#25D366] pointer-events-none"></span>

          {/* Icon */}
          <FaWhatsapp size={30} className="whatsapp-icon relative z-10" />

          {/* Online Dot */}
          <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-white rounded-full flex items-center justify-center z-10">
            <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping absolute"></span>
            <span className="w-2.5 h-2.5 bg-green-500 rounded-full relative"></span>
          </span>
        </span>
      </a>
    </>
  );
};

export default WhatsAppButton;



