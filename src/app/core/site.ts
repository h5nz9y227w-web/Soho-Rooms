/**
 * Business details in one place. Change a link or number here and it updates
 * everywhere (header, menu, contact section, footer, structured data).
 */
export const SITE = {
  name: 'Soho Rooms Tbilisi',
  /** Full https:// address once you have a domain, e.g. 'https://sohorooms.ge'. Enables canonical + hreflang URLs. */
  url: '',
  phoneDisplay: '+995 511 30 11 11',
  phoneHref: 'tel:+995511301111',
  links: {
    // Tracking parameters removed from all links.
    instagram: 'https://www.instagram.com/sohoroomstbilisi',
    facebook: 'https://www.facebook.com/share/1DqDxaqmRJ/',
    tiktok: 'https://www.tiktok.com/@sohoroomstbilisi_',
    // Built from the listing id in your old ad link. Check it opens your listing.
    airbnb: 'https://www.airbnb.com/rooms/976822095204760631',
    googleMaps: 'https://www.google.com/maps/search/?api=1&query=Soho%20Rooms%20Tbilisi-Kojori%20St%2C%200162%20Tbilisi',
    yandexMaps: 'https://yandex.com/maps/?text=Soho%20Rooms%20Tbilisi',
  },
} as const;
