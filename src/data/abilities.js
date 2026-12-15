// The ten ability tests that share one result card, one score card and one
// "next test" chain. Listed in the order visitors are sent through them.
//
// `scale` turns a raw result into 0-100 points by straight lines between the
// given pairs. It is this site's own scale, not a ranking against other people.
const comma = (n) => Number(n).toLocaleString('en-US');

const EAR_AGES = [
    [19000, '초인급', 'Superhuman'],
    [18000, '10대', 'Teens'],
    [17000, '20대 초반', 'Early 20s'],
    [16000, '20대 중반', 'Mid 20s'],
    [15000, '30대', '30s'],
    [14000, '40대', '40s'],
    [12000, '50대', '50s'],
    [10000, '60대', '60s'],
    [0, '70대 이상', '70s or older'],
];
export const earAge = (hz, isEn) => EAR_AGES.find(([min]) => hz >= min)[isEn ? 2 : 1];

export const abilities = [
    {
        id: 'hearing-test',
        name: { ko: '청력 나이 테스트', en: 'Hearing Age Test' },
        axis: { ko: '청력', en: 'Hearing' },
        scale: [[8000, 20], [10000, 35], [12000, 50], [14000, 65], [15000, 75], [16000, 85], [17000, 92], [18000, 97], [19000, 100]],
        format: (v, isEn) => (isEn ? `Ear age: ${earAge(v, true)}` : `귀 나이 ${earAge(v, false)}`),
        detail: (v, isEn) => (isEn ? `Heard up to ${comma(v)}Hz` : `${comma(v)}Hz까지 들음`),
    },
    {
        id: 'number-memory',
        name: { ko: '숫자 암기 테스트', en: 'Number Memory Test' },
        axis: { ko: '기억력', en: 'Memory' },
        scale: [[0, 0], [3, 20], [5, 40], [7, 60], [9, 80], [12, 95], [15, 100]],
        format: (v, isEn) => (isEn ? `${v} digits` : `${v}자리`),
        detail: (v, isEn) => (isEn ? `Remembered ${v} digits in a row` : `숫자 ${v}자리까지 기억함`),
    },
    {
        id: 'reaction-test',
        name: { ko: '반응 속도 테스트', en: 'Reaction Time Test' },
        axis: { ko: '반응속도', en: 'Reaction' },
        lowerIsBetter: true,
        scale: [[170, 100], [200, 88], [220, 78], [250, 65], [280, 55], [350, 35], [500, 10], [1000, 0]],
        format: (v) => `${v}ms`,
        detail: (v, isEn) => (isEn ? `Tapped ${(v / 1000).toFixed(3)}s after the signal` : `신호 후 ${(v / 1000).toFixed(3)}초 만에 반응`),
    },
    {
        id: 'pitch-test',
        name: { ko: '절대음감 테스트', en: 'Absolute Pitch Test' },
        axis: { ko: '음감', en: 'Pitch' },
        scale: [[0, 0], [10, 100]],
        format: (v, isEn) => (isEn ? `${v} / 10` : `10문제 중 ${v}개`),
        detail: (v, isEn) => (isEn ? `Named ${v} of 10 notes by ear` : `소리만 듣고 ${v}개 음을 맞힘`),
    },
    {
        id: 'color-test',
        name: { ko: '색채 감각 테스트', en: 'Color Sensitivity Test' },
        axis: { ko: '색감', en: 'Color' },
        scale: [[0, 0], [5, 20], [10, 40], [15, 55], [20, 70], [30, 90], [40, 100]],
        format: (v, isEn) => (isEn ? `${v} tiles` : `${v}개 찾음`),
        detail: (v, isEn) => (isEn ? `Found the odd tile ${v} times` : `다른 색 타일을 ${v}번 찾아냄`),
    },
    {
        id: '1to50',
        name: { ko: '1 to 50', en: '1 to 50' },
        axis: { ko: '집중력', en: 'Focus' },
        lowerIsBetter: true,
        scale: [[15, 100], [20, 92], [30, 75], [45, 50], [60, 35], [90, 10], [150, 0]],
        format: (v, isEn) => (isEn ? `${Number(v).toFixed(2)}s` : `${Number(v).toFixed(2)}초`),
        detail: (v, isEn) => (isEn ? 'Time to tap 1 through 50 in order' : '1부터 50까지 순서대로 누른 시간'),
    },
    {
        id: 'cps-test',
        name: { ko: '클릭 속도 테스트', en: 'Click Speed Test' },
        axis: { ko: '손 빠르기', en: 'Click speed' },
        scale: [[0, 0], [2, 10], [4, 35], [6, 60], [8, 80], [10, 92], [12, 100]],
        format: (v, isEn) => (isEn ? `${v} CPS` : `1초에 ${v}번`),
        detail: (v, isEn) => (isEn ? `${v} clicks per second` : `초당 클릭 ${v}회 (CPS)`),
    },
    {
        id: 'dynamic-acuity',
        name: { ko: '동체 시력 테스트', en: 'Dynamic Vision Test' },
        axis: { ko: '동체시력', en: 'Moving sight' },
        scale: [[0, 0], [3, 30], [5, 50], [7, 65], [10, 85], [15, 100]],
        format: (v, isEn) => (isEn ? `Level ${v}` : `${v}단계`),
        detail: (v, isEn) => (isEn ? `Read moving numbers through level ${v}` : `움직이는 숫자를 ${v}단계까지 읽음`),
    },
    {
        id: 'aim-trainer',
        name: { ko: '에임 트레이너', en: 'Aim Trainer' },
        axis: { ko: '조준력', en: 'Aim' },
        scale: [[0, 0], [5, 15], [10, 35], [15, 50], [20, 65], [25, 80], [30, 92], [35, 100]],
        format: (v, isEn) => (isEn ? `${v} points` : `${v}점`),
        detail: (v, isEn) => (isEn ? `${v} points per 20 seconds` : `20초 기준 ${v}점`),
    },
    {
        id: 'typing-test',
        name: { ko: '타자 속도 테스트', en: 'Typing Speed Test' },
        axis: { ko: '타자', en: 'Typing' },
        scale: [[0, 0], [50, 10], [150, 35], [250, 50], [350, 65], [500, 85], [700, 100]],
        format: (v, isEn) => (isEn ? `${v} keys/min` : `분당 ${v}타`),
        detail: (v, isEn) => (isEn ? `${v} keystrokes per minute` : `1분에 ${v}타 입력`),
    },
];

export const HUB_ID = 'ability-test';
export const HUB_PATH = `/${HUB_ID}`;

const byId = new Map(abilities.map((a) => [a.id, a]));
export const findAbility = (id) => byId.get(id);
export const abilityPath = (id) => `/${id}`;

export const toPoints = (ability, value) => {
    const { scale } = ability;
    if (value <= scale[0][0]) return scale[0][1];
    for (let i = 1; i < scale.length; i++) {
        const [x1, y1] = scale[i];
        if (value <= x1) {
            const [x0, y0] = scale[i - 1];
            return Math.round(y0 + ((value - x0) / (x1 - x0)) * (y1 - y0));
        }
    }
    return scale[scale.length - 1][1];
};

export const isBetter = (ability, a, b) => (ability.lowerIsBetter ? a < b : a > b);

const GRADES = [[90, 'S'], [75, 'A'], [55, 'B'], [35, 'C'], [0, 'D']];
export const toGrade = (points) => GRADES.find(([min]) => points >= min)[1];

/** The raw result that earns `points` on a test's scale (inverse of toPoints). */
export const valueForPoints = (ability, points) => {
    const pairs = [...ability.scale].sort((a, b) => a[1] - b[1]);
    for (let i = 1; i < pairs.length; i++) {
        const [x1, y1] = pairs[i];
        if (points <= y1) {
            const [x0, y0] = pairs[i - 1];
            const value = x0 + ((points - y0) / (y1 - y0)) * (x1 - x0);
            return ability.lowerIsBetter ? Math.floor(value) : Math.ceil(value);
        }
    }
    return pairs[pairs.length - 1][0];
};
