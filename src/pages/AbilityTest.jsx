import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw } from 'lucide-react';
import SEO from '../components/SEO';
import ToolGuide from '../components/ToolGuide';
import AbilityRadar from '../components/AbilityRadar';
import ShareResult from '../components/ShareResult';
import { useLanguage } from '../context/LanguageContext';
import { abilities, abilityPath, HUB_ID, toGrade, toPoints, valueForPoints } from '../data/abilities';
import { tools } from '../data/tools';
import { averagePoints, clearScores, getScores } from '../utils/abilityScores';
import { drawScoreCard, hubUrl } from '../utils/shareResult';
import { track } from '../utils/track';

const icons = Object.fromEntries(tools.map((tool) => [tool.id, tool.icon]));

const AbilityTest = () => {
    const { lang, t, getLocalizedPath } = useLanguage();
    const isEn = lang === 'en';
    const key = isEn ? 'en' : 'ko';
    const [scores, setScores] = useState(getScores);

    const done = abilities.filter((a) => scores[a.id] !== undefined);
    const next = abilities.find((a) => scores[a.id] === undefined);
    const average = averagePoints(scores);
    const strongest = [...done].sort((a, b) => toPoints(b, scores[b.id]) - toPoints(a, scores[a.id]))[0];

    const reset = () => {
        if (!window.confirm(isEn ? 'Delete all ten results from this browser?' : '이 브라우저에 저장된 능력치를 모두 지울까요?')) return;
        clearScores();
        setScores({});
    };

    const faqs = isEn ? [
        { q: 'How are the points calculated?', a: 'Each test has its own 0-100 scale set by this site. It is not a ranking against other people, so use it to compare your own attempts or to compete with a friend.' },
        { q: 'Where are my results stored?', a: 'Only in this browser. There is no sign-up and the scores are not uploaded as a profile. Clearing your browser data removes them.' },
        { q: 'Are these medical tests?', a: 'No. They are games. Speakers, screens and surroundings change the result, so see a specialist if you are worried about your hearing or eyesight.' },
    ] : [
        { q: '점수는 어떻게 계산하나요?', a: '테스트마다 이 사이트가 정한 기준으로 0~100점을 매깁니다. 다른 사람들과 비교한 순위가 아니므로, 내 기록을 다시 재 보거나 친구와 겨루는 용도로 보시면 됩니다.' },
        { q: '기록은 어디에 저장되나요?', a: '지금 쓰는 브라우저에만 저장됩니다. 가입이 필요 없고, 브라우저 데이터를 지우면 기록도 사라집니다.' },
        { q: '의학적인 검사인가요?', a: '아닙니다. 재미로 하는 테스트입니다. 이어폰, 화면, 주변 환경에 따라 결과가 달라지니 청력이나 시력이 걱정되면 전문의 검사를 받으세요.' },
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-10">
            <SEO title={t(`tools.${HUB_ID}.title`)} description={t(`tools.${HUB_ID}.description`)} faqs={faqs} />

            <header className="text-center space-y-3">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground break-keep">
                    {isEn ? 'Ten ability tests, one score card' : '10가지 테스트로 보는 내 능력치'}
                </h1>
                <p className="text-muted-foreground break-keep">
                    {isEn
                        ? 'Hearing, memory, reaction, pitch and six more. Each takes a minute or two.'
                        : '청력, 기억력, 반응속도, 음감 등 10가지를 하나씩 재 보세요. 하나에 1~2분이면 끝나요.'}
                </p>
            </header>

            <section className="rounded-2xl border border-border bg-card p-5 sm:p-8 grid md:grid-cols-2 gap-6 items-center shadow-lg">
                <AbilityRadar scores={scores} isEn={isEn} />
                <div className="space-y-5">
                    <div>
                        <p className="text-sm text-muted-foreground">
                            {isEn ? `${done.length} of ${abilities.length} tests done` : `${abilities.length}개 중 ${done.length}개 완료`}
                        </p>
                        {done.length > 0 ? (
                            <>
                                <p className="text-3xl font-extrabold">
                                    {isEn ? `Average ${average} · Grade ${toGrade(average)}` : `평균 ${average}점 · ${toGrade(average)}등급`}
                                </p>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    {isEn ? `Strongest: ${strongest.axis.en}` : `가장 높은 능력: ${strongest.axis.ko}`}
                                </p>
                            </>
                        ) : (
                            <p className="text-xl font-extrabold break-keep">
                                {isEn ? 'Take your first test to start the card.' : '첫 테스트를 하면 능력치가 채워져요.'}
                            </p>
                        )}
                    </div>
                    {next && (
                        <Link
                            to={getLocalizedPath(abilityPath(next.id))}
                            onClick={() => track('next_test', { test_id: HUB_ID, next_id: next.id })}
                            className="flex items-center justify-between gap-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-4 font-extrabold transition-colors"
                        >
                            {isEn ? `Start: ${next.name.en}` : `${next.name.ko} 하기`}
                            <ArrowRight className="w-5 h-5 shrink-0" />
                        </Link>
                    )}
                    {done.length > 0 && (
                        <ShareResult
                            key={`${done.length}-${average}`}
                            testId={HUB_ID}
                            title={isEn ? 'My ability card' : '내 능력치'}
                            text={isEn
                                ? `My ability card: average ${average}/100 over ${done.length} tests. What is yours?`
                                : `내 능력치는 ${done.length}개 테스트 평균 ${average}점, ${toGrade(average)}등급! 당신은 몇 점인가요?`}
                            url={hubUrl(lang)}
                            draw={() => drawScoreCard(scores, isEn)}
                            isEn={isEn}
                        />
                    )}
                </div>
            </section>

            <section className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                    <h2 className="text-xl font-extrabold">{isEn ? 'All ten tests' : '테스트 10가지'}</h2>
                    {done.length > 0 && (
                        <button type="button" onClick={reset} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
                            <RotateCcw className="w-4 h-4" />
                            {isEn ? 'Reset' : '기록 지우기'}
                        </button>
                    )}
                </div>
                <ul className="grid sm:grid-cols-2 gap-3">
                    {abilities.map((ability) => {
                        const Icon = icons[ability.id];
                        const value = scores[ability.id];
                        return (
                            <li key={ability.id}>
                                <Link
                                    to={getLocalizedPath(abilityPath(ability.id))}
                                    className="flex items-center gap-4 rounded-xl border border-border bg-card hover:bg-accent px-4 py-4 transition-colors"
                                >
                                    {Icon && <Icon className="w-6 h-6 shrink-0 text-indigo-600 dark:text-indigo-400" />}
                                    <span className="flex-1 min-w-0">
                                        <span className="block font-bold">{ability.name[key]}</span>
                                        <span className="block text-sm text-muted-foreground">
                                            {value === undefined
                                                ? (isEn ? `Measures: ${ability.axis.en}` : `측정 능력: ${ability.axis.ko}`)
                                                : ability.format(value, isEn)}
                                        </span>
                                    </span>
                                    <span className="shrink-0 font-extrabold text-indigo-600 dark:text-indigo-400">
                                        {value === undefined ? (isEn ? 'Start' : '시작') : `${toPoints(ability, value)}${isEn ? '' : '점'}`}
                                    </span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </section>

            <section className="space-y-4">
                <h2 className="text-xl font-extrabold">{isEn ? 'What each grade takes' : '등급별 기준 기록'}</h2>
                <div className="overflow-x-auto rounded-xl border border-border">
                    <table className="w-full text-sm">
                        <thead className="bg-muted text-left">
                            <tr>
                                <th className="px-4 py-3">{isEn ? 'Test' : '테스트'}</th>
                                {[[55, 'B'], [75, 'A'], [90, 'S']].map(([points, grade]) => (
                                    <th key={grade} className="px-4 py-3 whitespace-nowrap">{isEn ? `${grade} (${points}+)` : `${grade}등급 (${points}점~)`}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {abilities.map((ability) => (
                                <tr key={ability.id} className="border-t border-border">
                                    <td className="px-4 py-3 font-semibold whitespace-nowrap">{ability.axis[key]}</td>
                                    {[55, 75, 90].map((points) => (
                                        <td key={points} className="px-4 py-3 whitespace-nowrap">{ability.format(valueForPoints(ability, points), isEn)}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <ToolGuide
                title={isEn ? 'How the ability card works' : '내 능력치 사용 방법'}
                intro={isEn
                    ? 'Finish a test and its best result is added to the chart above. Retake any test whenever you like: only a better result replaces the old one.'
                    : '테스트를 마치면 가장 좋은 기록이 위 그래프에 자동으로 채워집니다. 언제든 다시 도전할 수 있고, 더 좋은 기록이 나왔을 때만 바뀝니다.'}
                steps={isEn ? [
                    'Pick a test above, or press the purple button to go in order.',
                    'When it ends, follow "Next test" to continue without coming back here.',
                    'Return to this page to see your average and strongest ability.',
                    'Send a challenge link to a friend or save the card as an image.',
                ] : [
                    '위 목록에서 테스트를 고르거나 보라색 버튼을 눌러 순서대로 시작합니다.',
                    '테스트가 끝나면 "다음 테스트"를 눌러 바로 이어서 할 수 있습니다.',
                    '이 페이지로 돌아오면 평균 점수와 가장 높은 능력을 볼 수 있습니다.',
                    '친구에게 도전장을 보내거나 능력치를 이미지로 저장해 보세요.',
                ]}
                tips={isEn ? [
                    'Use earphones for the hearing and pitch tests.',
                    'Aim and click tests are easier with a mouse; compare results taken on the same device.',
                    'Tired eyes lower the color and moving-sight results. Take a short break between tests.',
                ] : [
                    '청력과 절대음감 테스트는 이어폰을 끼고 조용한 곳에서 하세요.',
                    '에임과 클릭 속도는 마우스와 터치의 차이가 큽니다. 같은 기기로 잰 기록끼리 비교하세요.',
                    '눈이 피로하면 색감과 동체시력 기록이 떨어집니다. 테스트 사이에 잠깐 쉬어 주세요.',
                ]}
                faqs={faqs}
            />
        </div>
    );
};

export default AbilityTest;
