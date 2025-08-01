"use client";

import {
  openWhatsApp,
  whatsappMessages,
  WhatsAppMessageType,
} from "@/lib/whatsapp";
import { ReactNode } from "react";

interface WhatsAppButtonProps {
  children: ReactNode;
  messageType?: WhatsAppMessageType;
  customMessage?: string;
  variant?: "primary" | "outline" | "gold";
  className?: string;
}

export default function WhatsAppButton({
  children,
  messageType = "consultation",
  customMessage,
  variant = "primary",
  className = "",
}: WhatsAppButtonProps) {
  const handleClick = () => {
    const message = customMessage || whatsappMessages[messageType];
    openWhatsApp(message);
  };

  const baseClasses =
    "inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 shadow-elegant hover:shadow-soft";

  const variantClasses = {
    primary: "bg-primary hover:bg-primary-600 text-white px-6 py-3",
    outline:
      "border-2 border-primary text-primary hover:bg-primary hover:text-white px-6 py-3",
    gold: "bg-gold hover:bg-gold-500 text-white px-6 py-3",
  };

  return (
    <button
      onClick={handleClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
