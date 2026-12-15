/** The result a friend sent in "?vs=", or null when it is missing or not a plausible number. */
export const challengeValue = (search, ability) => {
    const raw = new URLSearchParams(search).get('vs');
    if (!raw || !ability) return null;
    const value = Number(raw);
    const limit = ability.scale[ability.scale.length - 1][0] * 3;
    return Number.isFinite(value) && value >= 0 && value <= limit ? value : null;
};
