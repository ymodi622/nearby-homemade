import envs from "./envs";

const withCdn = (relativePath) => {
  const base = envs.CDN_URL ? envs.CDN_URL.replace(/\/+$/, "") : "";
  return `${base}${relativePath}`;
};

export const MEDIA = {
  HERO_THALI: withCdn("/assets/images/placeholders/thali-hero.svg"),
  MATCH_THALI: withCdn("/assets/images/placeholders/thali-north.svg"),
  THALI_NORTH: withCdn("/assets/images/placeholders/thali-north.svg"),
  THALI_GUJARATI: withCdn("/assets/images/placeholders/thali-gujarati.svg"),
  THALI_SOUTH: withCdn("/assets/images/placeholders/thali-south.svg"),
  THALI_JAIN: withCdn("/assets/images/placeholders/thali-jain.svg"),
  THALI_PROTEIN: withCdn("/assets/images/placeholders/thali-protein.svg"),
  KITCHEN_INTERIOR: withCdn("/assets/images/placeholders/kitchen-interior.svg"),
  AVATAR_USER: withCdn("/assets/images/placeholders/avatar-user.svg"),
  AVATAR_RAHUL: withCdn("/assets/images/placeholders/avatar-rahul.svg"),
  AVATAR_PRIYA: withCdn("/assets/images/placeholders/avatar-priya.svg"),
  AVATAR_ARJUN: withCdn("/assets/images/placeholders/avatar-arjun.svg"),
};

export default MEDIA;
