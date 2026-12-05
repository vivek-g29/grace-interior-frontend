/**
 * Frontend-only data layer.
 * These functions used to call the Spring Boot backend. They now return local data instantly,
 * keeping the same names/shape so no component needed to change.
 *   - site settings : src/config.js
 *   - reviews       : src/data/fallback.js  (FALLBACK_REVIEWS)
 *   - gallery items : src/data/fallback.js  (FALLBACK_WORK)
 */
import { DEFAULT_SITE } from './config.js';
import { FALLBACK_REVIEWS, FALLBACK_WORK } from './data/fallback.js';

const resolve = (value) => Promise.resolve(value);

export const fetchSiteConfig = () => resolve(DEFAULT_SITE);
export const fetchReviews = () => resolve(FALLBACK_REVIEWS);
export const fetchWorkItems = () => resolve(FALLBACK_WORK);

// Bookings are completed on WhatsApp (see BookPage.jsx); there is no server to save them to.
export const createBooking = () => resolve(null);
