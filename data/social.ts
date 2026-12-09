/**
 * Contact details shown across the site.
 * Values that still start with "YOUR_" are treated as unset and hidden.
 */
export const social = {
  email: "rakeshn2204@gmail.com",
  phone: "YOUR_PHONE",
  github: "rakesh-nv",
  linkedin: "YOUR_LINKEDIN",
};

export const isSet = (value: string) => Boolean(value) && !value.startsWith("YOUR_");

export const links = {
  email: isSet(social.email) ? `mailto:${social.email}` : null,
  github: isSet(social.github) ? `https://github.com/${social.github}` : null,
  linkedin: isSet(social.linkedin) ? `https://www.linkedin.com/in/${social.linkedin}` : null,
};
