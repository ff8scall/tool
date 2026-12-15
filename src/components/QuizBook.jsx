import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, Maximize2, Minimize2, RefreshCw, Share2, X } from 'lucide-react';
import { track } from '../utils/track';

const INITIALS = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';

/** "무지개" -> "ㅁㅈㄱ". Anything that is not a Korean syllable stays as it is. */
const initialsOf = (text) => [...text].map((ch) => {
    const code = ch.charCodeAt(0) - 0xac00;
    return code >= 0 && code <= 11171 ? INITIALS[Math.floor(code / 588)] : ch;
}).join('');

const shuffle = (list) => list.map((item) => [Math.random(), item]).sort((a, b) => a[0] - b[0]).map(([, item]) => item);

/** Questions with one set mistake show both spellings, in an order that does not give the answer away. */
const listText = (item) => (item.wrong
    ? `${item.question} (${[item.answer, item.wrong].sort().join(' / ')})`
    : item.question);

const OTHER_QUIZZES = [
    ['nonsense-quiz', '넌센스 퀴즈'],
    ['idiom-quiz', '사자성어 퀴즈'],
    ['proverb-quiz', '속담 퀴즈'],
    ['association-quiz', '연상 퀴즈'],
    ['initial-sound-quiz', '초성 퀴즈'],
    ['spelling-quiz', '맞춤법 퀴즈'],
];

const primaryButton = 'rounded-xl bg-primary px-5 py-4 text-lg font-bold text-primary-foreground hover:opacity-90 active:scale-[0.99]';
const plainButton = 'rounded-xl border border-border bg-card px-5 py-4 text-lg font-bold text-foreground hover:bg-muted active:scale-[0.99]';

/**
 * A quiz to play plus the full list of questions and answers below it.
 * mode "reveal": think, open the answer, mark yourself. mode "choice": pick one of four,
 * or one of two when the item carries its own wrong answer.
 */
const QuizBook = ({ id, name, intro, categories, mode, questionLabel }) => {
    const total = categories.reduce((sum, c) => sum + c.items.length, 0);
    const [category, setCategory] = useState('all');
    const [count, setCount] = useState(10);
    const [stage, setStage] = useState('menu'); // menu, playing, result
    const [questions, setQuestions] = useState([]);
    const [index, setIndex] = useState(0);
    const [opened, setOpened] = useState(false);
    const [hint, setHint] = useState(false);
    const [picked, setPicked] = useState(null);
    const [marks, setMarks] = useState([]);
    const [big, setBig] = useState(false);
    const [notice, setNotice] = useState('');
    const boxRef = useRef(null);

    useEffect(() => {
        if (!big) return undefined;
        const onKey = (e) => { if (e.key === 'Escape') setBig(false); };
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKey);
        };
    }, [big]);

    useEffect(() => {
        if (!notice) return undefined;
        const timer = setTimeout(() => setNotice(''), 2500);
        return () => clearTimeout(timer);
    }, [notice]);

    const clearQuestion = () => {
        setOpened(false);
        setHint(false);
        setPicked(null);
    };

    const start = (only) => {
        const pool = categories.filter((c) => category === 'all' || c.id === category).flatMap((c) => c.items);
        const chosen = only || shuffle(pool).slice(0, count || pool.length);
        setQuestions(chosen.map((q) => ({
            ...q,
            options: mode === 'choice'
                ? shuffle(q.wrong ? [q.answer, q.wrong] : [q.answer, ...shuffle(pool.filter((p) => p.answer !== q.answer)).slice(0, 3).map((p) => p.answer)])
                : null,
        })));
        setIndex(0);
        setMarks([]);
        clearQuestion();
        setStage('playing');
        track('quiz_start', { quiz: id, category });
        boxRef.current?.scrollIntoView({ block: 'start' });
    };

    const next = (right) => {
        const all = [...marks, right];
        setMarks(all);
        clearQuestion();
        if (index + 1 < questions.length) {
            setIndex(index + 1);
        } else {
            setStage('result');
            track('quiz_complete', { quiz: id, score: all.filter(Boolean).length, total: questions.length });
        }
    };

    const copy = async (text, message) => {
        try {
            await navigator.clipboard.writeText(text);
            setNotice(message);
        } catch {
            setNotice('복사하지 못했습니다. 브라우저의 복사 권한을 확인해 주세요.');
        }
    };

    const copyCategory = (c) => {
        const q = c.items.map((item, i) => `${i + 1}. ${listText(item)}`).join('\n');
        const a = c.items.map((item, i) => `${i + 1}. ${item.answer}`).join('\n');
        copy(`[${name}] ${c.label}\n\n${q}\n\n[정답]\n${a}`, `${c.label} ${c.items.length}문제를 복사했습니다.`);
        track('quiz_copy', { quiz: id, category: c.id });
    };

    const right = marks.filter(Boolean).length;
    const missed = questions.filter((q, i) => marks[i] === false);

    const shareScore = async () => {
        const text = `${name} ${questions.length}문제 중 ${right}문제를 맞혔어요. 몇 개나 맞힐 수 있나요?`;
        const url = window.location.href.split(/[?#]/)[0];
        track('share_result', { test: id });
        if (navigator.share) {
            try {
                await navigator.share({ title: name, text, url });
            } catch { /* closed without sharing */ }
        } else {
            copy(`${text}\n${url}`, '결과와 주소를 복사했습니다.');
        }
    };

    const current = questions[index];
    const answered = opened || picked !== null;

    return (
        <div className="mx-auto max-w-3xl px-4 py-8 break-keep">
            <header className="mb-6">
                <h1 className="text-3xl font-extrabold text-foreground sm:text-4xl">{name}</h1>
                <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{intro}</p>
            </header>

            <div
                ref={boxRef}
                className={big
                    ? 'fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-background p-5 sm:p-12'
                    : 'scroll-mt-24 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8'}
            >
                {stage === 'menu' && (
                    <div className="space-y-6">
                        <div role="group" aria-label="주제">
                            <p className="mb-3 font-bold text-foreground">주제</p>
                            <div className="flex flex-wrap gap-2">
                                {[{ id: 'all', label: '전체', items: { length: total } }, ...categories].map((c) => (
                                    <button
                                        key={c.id}
                                        type="button"
                                        onClick={() => setCategory(c.id)}
                                        aria-pressed={category === c.id}
                                        className={`rounded-full border px-4 py-2 font-semibold ${category === c.id
                                            ? 'border-primary bg-primary text-primary-foreground'
                                            : 'border-border bg-card text-foreground hover:bg-muted'}`}
                                    >
                                        {c.label} {c.items.length}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div role="group" aria-label="문제 수">
                            <p className="mb-3 font-bold text-foreground">문제 수</p>
                            <div className="grid grid-cols-3 gap-2">
                                {[[10, '10문제'], [20, '20문제'], [0, '모두']].map(([value, label]) => (
                                    <button
                                        key={value}
                                        type="button"
                                        onClick={() => setCount(value)}
                                        aria-pressed={count === value}
                                        className={`rounded-xl border py-3 font-semibold ${count === value
                                            ? 'border-primary bg-primary text-primary-foreground'
                                            : 'border-border bg-card text-foreground hover:bg-muted'}`}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <button type="button" onClick={() => start()} className={`w-full ${primaryButton}`}>퀴즈 시작</button>
                    </div>
                )}

                {stage === 'playing' && current && (
                    <div className={big ? 'mx-auto flex w-full max-w-5xl flex-1 flex-col' : ''}>
                        <div className="flex items-center justify-between gap-3">
                            <p className="font-semibold text-muted-foreground">
                                {index + 1} / {questions.length}
                                <span className="ml-3 whitespace-nowrap text-foreground">정답 {right}</span>
                            </p>
                            <button
                                type="button"
                                onClick={() => setBig(!big)}
                                className="flex shrink-0 items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-semibold text-foreground hover:bg-muted"
                            >
                                {big ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                                {big ? '원래 크기' : '크게 보기'}
                            </button>
                        </div>

                        <div className={big ? 'flex flex-1 flex-col justify-center py-8' : 'py-8'}>
                            {questionLabel && <p className="mb-2 font-semibold text-muted-foreground">{questionLabel}</p>}
                            <p className={`font-bold leading-snug text-foreground ${big ? 'text-4xl sm:text-6xl' : 'text-2xl sm:text-3xl'}`}>
                                {current.question}
                            </p>

                            {hint && !answered && (
                                <p className={`mt-5 font-bold tracking-widest text-muted-foreground ${big ? 'text-3xl sm:text-5xl' : 'text-xl'}`}>
                                    {initialsOf(current.answer)}
                                </p>
                            )}

                            {mode === 'choice' && (
                                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                                    {current.options.map((option) => {
                                        const isAnswer = option === current.answer;
                                        let look = 'border-border bg-card text-foreground hover:bg-muted';
                                        if (answered && isAnswer) look = 'border-green-600 bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-200';
                                        else if (answered && option === picked) look = 'border-red-600 bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200';
                                        else if (answered) look = 'border-border bg-card text-muted-foreground';
                                        return (
                                            <button
                                                key={option}
                                                type="button"
                                                disabled={answered}
                                                onClick={() => setPicked(option)}
                                                className={`flex items-center justify-between gap-2 rounded-xl border-2 px-4 py-4 text-left font-bold ${big ? 'text-2xl sm:text-4xl' : 'text-lg'} ${look}`}
                                            >
                                                {option}
                                                {answered && isAnswer && <Check aria-label="정답" className="shrink-0" />}
                                                {answered && !isAnswer && option === picked && <X aria-label="내가 고른 답" className="shrink-0" />}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}

                            <div aria-live="polite">
                                {answered && (
                                    <div className="mt-6 rounded-xl bg-muted p-5">
                                        {mode === 'reveal' && (
                                            <p className={`font-extrabold text-primary ${big ? 'text-4xl sm:text-6xl' : 'text-2xl sm:text-3xl'}`}>{current.answer}</p>
                                        )}
                                        <p className={`${mode === 'reveal' ? 'mt-2' : ''} text-foreground ${big ? 'text-2xl sm:text-3xl' : 'text-lg'}`}>{current.note}</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {!answered && !current.wrong && (
                            <div className={`grid gap-3 ${mode === 'reveal' ? 'grid-cols-2' : 'grid-cols-1'}`}>
                                <button type="button" onClick={() => setHint(true)} disabled={hint} className={`${plainButton} disabled:opacity-50`}>초성 힌트</button>
                                {mode === 'reveal' && <button type="button" onClick={() => setOpened(true)} className={primaryButton}>정답 보기</button>}
                            </div>
                        )}
                        {answered && mode === 'reveal' && (
                            <div className="grid grid-cols-2 gap-3">
                                <button type="button" onClick={() => next(false)} className={plainButton}>틀렸어요</button>
                                <button type="button" onClick={() => next(true)} className={primaryButton}>맞혔어요</button>
                            </div>
                        )}
                        {answered && mode === 'choice' && (
                            <button type="button" onClick={() => next(picked === current.answer)} className={`w-full ${primaryButton}`}>
                                {index + 1 < questions.length ? '다음 문제' : '결과 보기'}
                            </button>
                        )}
                    </div>
                )}

                {stage === 'result' && (
                    <div className={big ? 'mx-auto w-full max-w-3xl' : ''}>
                        <p className="text-lg font-semibold text-muted-foreground">{questions.length}문제 중</p>
                        <p className="mt-1 text-4xl font-extrabold text-foreground sm:text-5xl">{right}문제 정답</p>
                        <div className="mt-6 grid gap-3 sm:grid-cols-2">
                            <button type="button" onClick={shareScore} className={`flex items-center justify-center gap-2 ${primaryButton}`}><Share2 size={20} />친구에게 내기</button>
                            <button type="button" onClick={() => start()} className={`flex items-center justify-center gap-2 ${plainButton}`}><RefreshCw size={20} />새 문제 풀기</button>
                            {missed.length > 0 && <button type="button" onClick={() => start(missed)} className={plainButton}>틀린 {missed.length}문제 다시</button>}
                            <button type="button" onClick={() => { setStage('menu'); setBig(false); }} className={plainButton}>주제 바꾸기</button>
                        </div>
                        {missed.length > 0 && (
                            <div className="mt-8">
                                <h2 className="text-xl font-bold text-foreground">틀린 문제</h2>
                                <ul className="mt-3 divide-y divide-border">
                                    {missed.map((q) => (
                                        <li key={q.question} className="py-3">
                                            <p className="text-foreground">{q.question}</p>
                                            <p className="mt-1 font-bold text-primary">{q.answer}</p>
                                            <p className="text-sm text-muted-foreground">{q.note}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <nav aria-label="다른 퀴즈" className="mt-6 flex flex-wrap gap-2">
                {OTHER_QUIZZES.filter(([path]) => path !== id).map(([path, label]) => (
                    <Link key={path} to={`/${path}`} className="rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted">{label}</Link>
                ))}
            </nav>

            <section className="mt-12" aria-labelledby="all-questions">
                <h2 id="all-questions" className="text-2xl font-extrabold text-foreground">{name} {total}문제와 정답</h2>
                <p className="mt-2 text-muted-foreground">문제를 누르면 정답이 열립니다. 복사하면 문제가 먼저, 정답은 맨 아래에 모여 나옵니다.</p>
                {categories.map((c) => (
                    <div key={c.id} className="mt-8">
                        <div className="flex items-center justify-between gap-3">
                            <h3 className="text-xl font-bold text-foreground">{c.label} {c.items.length}문제</h3>
                            <button
                                type="button"
                                onClick={() => copyCategory(c)}
                                aria-label={`${c.label} 문제 복사`}
                                className="flex shrink-0 items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-semibold text-foreground hover:bg-muted"
                            >
                                <Copy size={16} />복사
                            </button>
                        </div>
                        <ol className="mt-3 divide-y divide-border rounded-xl border border-border bg-card">
                            {c.items.map((item, i) => (
                                <li key={item.question}>
                                    <details>
                                        <summary className="cursor-pointer px-4 py-3 font-medium text-foreground hover:bg-muted">{i + 1}. {listText(item)}</summary>
                                        <div className="px-4 pb-4">
                                            <p className="text-lg font-bold text-primary">{item.answer}</p>
                                            <p className="text-sm text-muted-foreground">{item.note}</p>
                                        </div>
                                    </details>
                                </li>
                            ))}
                        </ol>
                    </div>
                ))}
            </section>

            <p role="status" className={notice ? 'fixed inset-x-4 bottom-6 z-[110] mx-auto max-w-md rounded-xl bg-foreground px-4 py-3 text-center font-semibold text-background' : 'sr-only'}>{notice}</p>
        </div>
    );
};

export default QuizBook;
