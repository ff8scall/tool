import { abilities, findAbility, isBetter, toPoints } from '../data/abilities';

// Best result per test, kept only in this browser.
const KEY = 'ability-scores';

export const getScores = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(KEY)) || {};
        return Object.fromEntries(Object.entries(saved)
            .filter(([id, value]) => findAbility(id) && Number.isFinite(value)));
    } catch {
        return {};
    }
};

/** Keeps the better of the stored and the new result. */
export const saveScore = (id, value) => {
    const scores = getScores();
    if (scores[id] !== undefined && !isBetter(findAbility(id), value, scores[id])) return scores;
    const next = { ...scores, [id]: value };
    try {
        localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
        // Private mode or full storage: the result is still shown, just not kept.
    }
    return next;
};

export const clearScores = () => {
    try {
        localStorage.removeItem(KEY);
    } catch {
        // Nothing to clear.
    }
};

/** The first test after `id` (wrapping around) without a result; null when all are done. */
export const nextAbility = (id, scores) => {
    const start = abilities.findIndex((a) => a.id === id);
    const ordered = [...abilities.slice(start + 1), ...abilities.slice(0, start + 1)];
    return ordered.find((a) => a.id !== id && scores[a.id] === undefined) || null;
};

/** Average points over the tests taken so far. */
export const averagePoints = (scores) => {
    const taken = abilities.filter((a) => scores[a.id] !== undefined);
    if (!taken.length) return 0;
    return Math.round(taken.reduce((sum, a) => sum + toPoints(a, scores[a.id]), 0) / taken.length);
};
