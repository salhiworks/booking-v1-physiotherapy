/**
 * Every photo on the site, in one place. Replace a file in public/images (or point
 * a value at another URL) to change it everywhere. One photo per section.
 *
 * All photos: Unsplash License (free for commercial use, no permission needed).
 * Credits are listed in README.md → "Photography".
 */
export const images = {
  /** Hero: tall crop for wide screens, a wider crop for phones. */
  hero: {
    src: '/images/hero-guided-stretch-1200.webp',
    srcSet: '/images/hero-guided-stretch-760.webp 760w, /images/hero-guided-stretch-1200.webp 1200w',
    phone: '/images/hero-guided-stretch-wide-900.webp',
    alt: 'A physiotherapist steadies a client’s leg as she stretches at a wooden barre in a bright, airy practice',
  },
  /** Services: the room where an initial assessment happens. */
  assessment: {
    src: '/images/assessment-room-1200.webp',
    srcSet: '/images/assessment-room-700.webp 700w, /images/assessment-room-1200.webp 1200w',
    alt: 'A calm treatment room with a padded table, fresh pillows and a large window letting in daylight',
  },
  /** How your care starts: a guided exercise with a resistance band. */
  care: {
    src: '/images/guided-band-exercise-1200.webp',
    srcSet: '/images/guided-band-exercise-700.webp 700w, /images/guided-band-exercise-1200.webp 1200w',
    alt: 'A physiotherapist guides a client’s arm as she pulls a green resistance band',
  },
}
