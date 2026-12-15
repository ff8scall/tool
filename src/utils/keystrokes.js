// Korean typing speed is counted in keystrokes ("타"), not syllables:
// "값" is ㄱ + ㅏ + ㅂ + ㅅ = 4 keys.
const DOUBLE_VOWELS = new Set([9, 10, 11, 14, 15, 16, 19]); // ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ
const DOUBLE_FINALS = new Set([3, 5, 6, 9, 10, 11, 12, 13, 14, 15, 18]); // ㄳ ㄵ ㄶ ㄺ ㄻ ㄼ ㄽ ㄾ ㄿ ㅀ ㅄ

export const countKeystrokes = (text) => [...text].reduce((total, char) => {
    const code = char.charCodeAt(0) - 0xac00;
    if (code < 0 || code > 11171) return total + 1;
    const vowel = Math.floor((code % 588) / 28);
    const final = code % 28;
    return total + 1 + (DOUBLE_VOWELS.has(vowel) ? 2 : 1) + (final === 0 ? 0 : DOUBLE_FINALS.has(final) ? 2 : 1);
}, 0);
