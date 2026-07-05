const whatsappBaseUrl = "https://wa.me/237696504287";

export const defaultRegistrationMessage =
  "Bonjour NEWS AFRICA, je souhaite m'inscrire à une formation. Merci de me donner les informations.";

export const examBankAccessMessage =
  "Bonjour NEWS AFRICA, je souhaite obtenir un code d'accès à la banque d'épreuves.";

export function whatsappUrl(message = defaultRegistrationMessage) {
  return `${whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function formationRegistrationUrl(formationName) {
  return whatsappUrl(
    `Bonjour NEWS AFRICA, je souhaite m'inscrire à la formation : ${formationName}. Merci de me donner les informations.`,
  );
}
