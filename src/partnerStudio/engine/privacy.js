/* Minimum-people rule (off since Nov 29, 2026: COHORT_MIN is 0 in api/_partnerStudio/cohorts.js). Pure helpers for the pages. */
export const MIN_PEOPLE_DEFAULT = 100;

/** True when the page is the brand view and the brand has too few people behind its activity. */
export const activityHidden = (data) => Boolean(data?.privacy?.view === 'brand' && data.privacy.activityHidden);

/** True when a brand account would see activity hidden (used to warn the ayna team). */
export const brandWouldBeHidden = (data) => Boolean(data?.privacy?.view === 'team' && data.privacy.activityHidden);

export const minPeople = (data) => data?.privacy?.min ?? MIN_PEOPLE_DEFAULT;
