/** Sends one Google Analytics event. No personal data: only which test and which button. */
export const track = (name, params = {}) => {
    if (typeof window !== 'undefined' && window.gtag) window.gtag('event', name, params);
};
