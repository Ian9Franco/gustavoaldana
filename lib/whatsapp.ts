import { brandInfo } from "@/lib/tokens";

const DEFAULT_WHATSAPP_PHONE =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? brandInfo.whatsappNumber;

export interface WhatsAppInquiryPayload {
  propertyTitle?: string;
  crmCode?: string;
  intent?: string;
  customMessage?: string;
}

export function buildWhatsAppUrl(payload: WhatsAppInquiryPayload = {}): string {
  const { propertyTitle, crmCode, intent, customMessage } = payload;

  let text = "Hola Gustavo Aldana Propiedades, ";

  if (customMessage) {
    text += customMessage;
  } else if (propertyTitle) {
    const codePart = crmCode ? ` (Ref. ${crmCode})` : "";
    text += `quiero consultar y coordinar una visita para "${propertyTitle}"${codePart}.`;
  } else if (intent) {
    text += `me gustaría recibir asesoramiento sobre: ${intent}.`;
  } else {
    text += "quiero consultar por propiedades disponibles y agendar una visita.";
  }

  return `https://wa.me/${DEFAULT_WHATSAPP_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}
