export interface WhatsAppConfig {
  phoneNumber: string;
  defaultMessage: string;
}

export const whatsappConfig: WhatsAppConfig = {
  phoneNumber: "55000000000", // Replace with Dr. Mariana's actual WhatsApp number
  defaultMessage:
    "Olá, Dra. Mariana! Será um prazer em ser atendido(a) pela senhora. Gostaria de agendar uma consulta.",
};

export function createWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || whatsappConfig.defaultMessage;
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${whatsappConfig.phoneNumber}?text=${encodedMessage}`;
}

export function openWhatsApp(customMessage?: string): void {
  const url = createWhatsAppUrl(customMessage);
  window.open(url, "_blank");
}

// Predefined messages with Dr. Mariana's welcoming and educational tone
export const whatsappMessages = {
  consultation:
    "Olá, Dra. Mariana! Será um prazer em ser atendido(a) pela senhora. Gostaria de agendar uma consulta dermatológica.",
  info: "Olá, Dra. Mariana! Gostaria de receber mais informações sobre os tratamentos dermatológicos oferecidos.",
  emergency:
    "Olá, Dra. Mariana! Preciso de orientação dermatológica urgente. Poderia me ajudar?",
  followup:
    "Olá, Dra. Mariana! Gostaria de agendar um retorno para acompanhamento do meu tratamento.",
  service:
    "Olá, Dra. Mariana! Vi informações sobre este tratamento e gostaria de saber mais detalhes.",
  location:
    "Olá, Dra. Mariana! Gostaria de saber sobre a localização do consultório e horários de atendimento.",
  firstTime:
    "Olá, Dra. Mariana! Sou paciente novo(a) e gostaria de agendar minha primeira consulta dermatológica.",
};

export type WhatsAppMessageType = keyof typeof whatsappMessages;
