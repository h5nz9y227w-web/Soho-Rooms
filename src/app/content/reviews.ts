/**
 * Guest reviews shown on the home page.
 *
 * Copy real reviews from your Airbnb or Google listing (with the guest's first name only).
 * Keep the quote in the language it was written in; `lang` marks it for screen readers.
 * The section stays hidden while this list is empty, so an unfinished list never goes live.
 *
 * Example entry:
 *   { name: 'Nino', source: 'Airbnb', date: '2026-08', rating: 5, lang: 'ka', text: '...' },
 */
export interface Review {
  name: string;
  source: 'Airbnb' | 'Google' | 'Booking.com' | 'Facebook';
  /** YYYY-MM */
  date: string;
  rating: 1 | 2 | 3 | 4 | 5;
  lang: 'en' | 'ka' | 'ru';
  text: string;
}

export const REVIEWS: readonly Review[] = [];
