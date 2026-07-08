export const WHATSAPP_NUMBER = '918800845716';

export const DEFAULT_INQUIRY_MESSAGE = 'Hello Royal Water Project, I am interested in your products. Please contact me.';

/**
 * Generates a standard or prefilled inquiry WhatsApp link.
 * @param message Custom text parameters. Defaults to DEFAULT_INQUIRY_MESSAGE if true.
 */
export const getWhatsAppLink = (message?: string | boolean) => {
  if (message === true) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_INQUIRY_MESSAGE)}`;
  }
  if (typeof message === 'string' && message.trim() !== '') {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }
  return `https://wa.me/${WHATSAPP_NUMBER}`;
};
