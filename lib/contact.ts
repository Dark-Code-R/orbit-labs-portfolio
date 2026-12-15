export const contact = {
  whatsappNumber: "59162650861",
  phoneDisplay: "+591 62650861",
  whatsappMessage: "Hola, Orbit Labs. Tengo una idea y me gustaría saber por dónde empezar. ¿Podemos conversar?",
} as const;

export function whatsappLink(message: string = contact.whatsappMessage): string {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const whatsappUrl = whatsappLink();
