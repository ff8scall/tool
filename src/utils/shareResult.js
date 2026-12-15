import { abilities, abilityPath, HUB_PATH, toGrade, toPoints } from '../data/abilities';
import { absoluteUrl, SITE_URL } from './localized';
import { averagePoints } from './abilityScores';

const SOURCE = 'utm_source=result_share&utm_medium=share';
const FONT = "'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', sans-serif";
const SIZE = 1080;

/** Link that opens the same test with "beat this result" shown at the top. */
export const resultUrl = (ability, value, lang) => `${absoluteUrl(abilityPath(ability.id), lang)}?vs=${value}&${SOURCE}`;
export const hubUrl = (lang) => `${absoluteUrl(HUB_PATH, lang)}?${SOURCE}`;

const copyText = async (text) => {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        // In-app browsers often block the clipboard API.
        const area = document.createElement('textarea');
        area.value = text;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        const done = document.execCommand('copy');
        area.remove();
        return done;
    }
};

/** Returns 'shared', 'copied', 'cancelled' or 'failed'. */
export const shareLink = async ({ title, text, url }) => {
    if (navigator.share) {
        try {
            await navigator.share({ title, text, url });
            return 'shared';
        } catch (error) {
            if (error.name === 'AbortError') return 'cancelled';
        }
    }
    return (await copyText(`${text}\n${url}`)) ? 'copied' : 'failed';
};

// ---------- image ----------
const startCanvas = () => {
    const canvas = document.createElement('canvas');
    canvas.width = SIZE;
    canvas.height = SIZE;
    const ctx = canvas.getContext('2d');
    const background = ctx.createLinearGradient(0, 0, SIZE, SIZE);
    background.addColorStop(0, '#312e81');
    background.addColorStop(1, '#4f46e5');
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, SIZE, SIZE);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    return { canvas, ctx };
};

/** One centred line, shrunk until it fits. */
const line = (ctx, text, y, size, color, weight = 800) => {
    let fontSize = size;
    do {
        ctx.font = `${weight} ${fontSize}px ${FONT}`;
        fontSize -= 4;
    } while (ctx.measureText(text).width > SIZE - 140 && fontSize > 20);
    ctx.fillStyle = color;
    ctx.fillText(text, SIZE / 2, y);
};

const footer = (ctx, path) => line(ctx, `${SITE_URL.replace('https://', '')}${path}`, SIZE - 80, 36, '#c7d2fe', 600);
const toBlob = (canvas) => new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));

export const drawResult = (ability, value, isEn) => {
    const { canvas, ctx } = startCanvas();
    const points = toPoints(ability, value);
    line(ctx, ability.name[isEn ? 'en' : 'ko'], 150, 60, '#e0e7ff', 700);
    line(ctx, ability.format(value, isEn), 360, 150, '#ffffff', 900);
    line(ctx, ability.detail(value, isEn), 490, 44, '#c7d2fe', 500);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.beginPath();
    ctx.roundRect(190, 570, 700, 220, 40);
    ctx.fill();
    line(ctx, isEn ? `${points} / 100 · Grade ${toGrade(points)}` : `${points}점 · ${toGrade(points)}등급`, 680, 88, '#fde68a', 900);
    line(ctx, isEn ? 'Can you beat this?' : '나보다 잘할 수 있어요?', 880, 52, '#ffffff', 700);
    footer(ctx, abilityPath(ability.id));
    return toBlob(canvas);
};

export const drawScoreCard = (scores, isEn) => {
    const { canvas, ctx } = startCanvas();
    const average = averagePoints(scores);
    line(ctx, isEn ? 'My ability card' : '내 능력치', 100, 60, '#e0e7ff', 700);
    line(ctx, isEn ? `${average} / 100 · Grade ${toGrade(average)}` : `평균 ${average}점 · ${toGrade(average)}등급`, 200, 92, '#fde68a', 900);
    abilities.forEach((ability, i) => {
        const y = 310 + i * 66;
        const value = scores[ability.id];
        const points = value === undefined ? 0 : toPoints(ability, value);
        ctx.font = `700 34px ${FONT}`;
        ctx.textAlign = 'left';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(ability.axis[isEn ? 'en' : 'ko'], 90, y);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.beginPath();
        ctx.roundRect(320, y - 14, 520, 28, 14);
        ctx.fill();
        if (points > 0) {
            ctx.fillStyle = '#fde68a';
            ctx.beginPath();
            ctx.roundRect(320, y - 14, Math.max(28, 5.2 * points), 28, 14);
            ctx.fill();
        }
        ctx.textAlign = 'right';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(value === undefined ? '-' : String(points), 980, y);
        ctx.textAlign = 'center';
    });
    footer(ctx, HUB_PATH);
    return toBlob(canvas);
};

/** Phones get the share sheet (which can save to photos), everything else a download. */
export const saveImage = async (blob, fileName) => {
    const file = new File([blob], fileName, { type: 'image/png' });
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch && navigator.canShare?.({ files: [file] })) {
        try {
            await navigator.share({ files: [file] });
        } catch {
            // Cancelled: the preview stays on the page.
        }
        return;
    }
    if (isTouch) return; // In-app browsers cannot download blobs; the preview can be long-pressed.
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
};
