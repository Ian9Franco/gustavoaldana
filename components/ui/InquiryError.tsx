"use client";

import { Button } from "@/components/ui/Button";

interface InquiryErrorProps {
  message: string;
  whatsappUrl: string;
}

export function InquiryError({ message, whatsappUrl }: InquiryErrorProps) {
  return (
    <div className="space-y-3" role="alert">
      <p className="text-xs leading-relaxed text-danger">{message}</p>
      <Button variant="whatsapp" href={whatsappUrl} external>
        Continuar por WhatsApp
      </Button>
    </div>
  );
}
