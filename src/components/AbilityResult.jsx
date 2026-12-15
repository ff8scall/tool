import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { abilities, abilityPath, findAbility, HUB_PATH, isBetter, toGrade, toPoints } from '../data/abilities';
import { getScores, nextAbility, saveScore } from '../utils/abilityScores';
import { drawResult, resultUrl } from '../utils/shareResult';
import { challengeValue } from '../utils/challenge';
import { track } from '../utils/track';
import { useLanguage } from '../context/LanguageContext';
import ShareResult from './ShareResult';

/**
 * Shown under a finished test: points, sharing, and one next test to take.
 * Mount it when a result exists and unmount it while playing.
 * `counts={false}` shows the result without saving it (e.g. an easy mode);
 * `settleMs` waits for a result that can still change before reporting it.
 */
const AbilityResult = ({ id, value, counts = true, note, settleMs = 0 }) => {
    const { lang, getLocalizedPath } = useLanguage();
    const { search } = useLocation();
    const isEn = lang === 'en';
    const ability = findAbility(id);
    const [previous] = useState(() => getScores()[id]);
    const [scores, setScores] = useState(getScores);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (counts) setScores(saveScore(id, value));
            track('test_complete', { test_id: id, points: toPoints(ability, value) });
        }, settleMs);
        return () => clearTimeout(timer);
    }, [ability, counts, id, settleMs, value]);

    const points = toPoints(ability, value);
    const name = ability.name[isEn ? 'en' : 'ko'];
    const headline = ability.format(value, isEn);
    const next = nextAbility(id, scores);
    const doneCount = abilities.filter((a) => a.id === id ? counts || previous !== undefined : scores[a.id] !== undefined).length;

    const rival = challengeValue(search, ability);
    const compared = rival !== null
        ? (value === rival
            ? (isEn ? 'A tie with your friend!' : '친구와 동점이에요!')
            : isBetter(ability, value, rival)
                ? (isEn ? `You beat your friend (${ability.format(rival, true)})!` : `친구 기록(${ability.format(rival, false)})을 이겼어요!`)
                : (isEn ? `Your friend is ahead with ${ability.format(rival, true)}.` : `친구 기록(${ability.format(rival, false)})이 아직 앞서요.`))
        : counts && previous !== undefined
            ? (isBetter(ability, value, previous)
                ? (isEn ? `New best! Before: ${ability.format(previous, true)}` : `최고 기록 경신! 이전 기록 ${ability.format(previous, false)}`)
                : (isEn ? `Your best: ${ability.format(previous, true)}` : `내 최고 기록 ${ability.format(previous, false)}`))
            : '';

    const shareText = isEn
        ? `${name}: ${headline} (${points}/100, grade ${toGrade(points)}). Can you beat me?`
        : `${name} 결과: ${headline} (${points}점, ${toGrade(points)}등급). 나보다 잘할 수 있어요?`;

    return (
        <section
            data-testid="ability-result"
            aria-label={isEn ? 'Your result' : '내 결과'}
            className="not-italic normal-case tracking-normal text-left max-w-2xl mx-auto w-full rounded-2xl border border-border bg-card text-foreground shadow-lg p-5 sm:p-6 space-y-5"
        >
            <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                    <p className="text-sm text-muted-foreground">{ability.detail(value, isEn)}</p>
                    <p className="text-2xl sm:text-3xl font-extrabold break-keep">{headline}</p>
                    {compared && <p className="mt-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400 break-keep">{compared}</p>}
                </div>
                <div className="shrink-0 text-center rounded-xl bg-indigo-600 text-white px-5 py-3">
                    <p className="text-2xl font-extrabold leading-tight">{points}{isEn ? '' : '점'}</p>
                    <p className="text-sm font-semibold">{isEn ? `Grade ${toGrade(points)}` : `${toGrade(points)}등급`}</p>
                </div>
            </div>
            {note && <p className="text-sm text-muted-foreground break-keep">{note}</p>}

            <ShareResult
                key={shareText}
                testId={id}
                title={name}
                text={shareText}
                url={resultUrl(ability, value, lang)}
                draw={() => drawResult(ability, value, isEn)}
                isEn={isEn}
            />

            {next ? (
                <Link
                    to={getLocalizedPath(abilityPath(next.id))}
                    onClick={() => track('next_test', { test_id: id, next_id: next.id })}
                    className="group flex items-center justify-between gap-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-4 transition-colors"
                >
                    <span>
                        <span className="block text-sm text-indigo-100">{isEn ? 'Next test' : '다음 테스트'}</span>
                        <span className="block text-lg font-extrabold break-keep">{next.name[isEn ? 'en' : 'ko']}</span>
                    </span>
                    <ArrowRight className="w-6 h-6 shrink-0 group-hover:translate-x-1 transition-transform" />
                </Link>
            ) : null}
            <Link
                to={getLocalizedPath(HUB_PATH)}
                className="block text-center text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline underline-offset-4"
            >
                {isEn ? `See my ability card (${doneCount} of ${abilities.length} done)` : `내 능력치 보기 (${abilities.length}개 중 ${doneCount}개 완료)`}
            </Link>
        </section>
    );
};

export default AbilityResult;
