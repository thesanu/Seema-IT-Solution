// EmailJS configuration
// Public Key + Service ID are safe to expose client-side by design (EmailJS docs).
// Template IDs are created in the EmailJS dashboard using the HTML in /emailjs-templates.
export const EMAILJS_CONFIG = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "",
  contactTemplateId: process.env.NEXT_PUBLIC_EMAILJS_CONTACT_TEMPLATE_ID ?? "",
  careerTemplateId: process.env.NEXT_PUBLIC_EMAILJS_CAREER_TEMPLATE_ID ?? "",
};

export const isEmailJsConfigured = () =>
  Boolean(EMAILJS_CONFIG.serviceId && EMAILJS_CONFIG.publicKey);
