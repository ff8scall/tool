import React, { useState } from 'react';
import { Check, Copy, Share2, RefreshCw, Sparkles } from 'lucide-react';
import SEO from '../components/SEO';
import ToolGuide from '../components/ToolGuide';
import { useLanguage } from '../context/LanguageContext';
import { allFortunes, fortuneThemes } from '../data/fortunePhrases';
import { track } from '../utils/track';

const FortuneCookie = () => {
    const { lang, t } = useLanguage();
    const isEn = lang === 'en';
    const [isCracked, setIsCracked] = useState(false);
    const [fortune, setFortune] = useState(null);
    const [animationState, setAnimationState] = useState('idle'); // idle, cracking, revealed

    const [copied, setCopied] = useState('');

    const copy = async (key, text) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(key);
            track('copy_fortune_phrase', { theme: key.split(':')[0] });
        } catch {
            setCopied('failed');
        }
    };

    const handleCrack = () => {
        if (isCracked) return;

        setAnimationState('cracking');

        setTimeout(() => {
            const randomFortune = allFortunes[Math.floor(Math.random() * allFortunes.length)];
            setFortune(randomFortune);
            setIsCracked(true);
            setAnimationState('revealed');
        }, 1000);
    };

    const resetCookie = () => {
        setIsCracked(false);
        setFortune(null);
        setAnimationState('idle');
    };

    const shareResult = () => {
        if (navigator.share) {
            navigator.share({
                title: '오늘의 포춘 쿠키',
                text: `[오늘의 운세] ${fortune}`,
                url: window.location.href,
            });
        } else {
            alert('메시지가 복사되었습니다!');
            navigator.clipboard.writeText(`[오늘의 포춘 쿠키]\n${fortune}\n${window.location.href}`);
        }
    };

    const toolFaqs = [
        {
            "q": "포춘 쿠키 메시지는 매일 바뀌나요?",
            "a": `쿠키를 열 때마다 ${allFortunes.length}개의 문구 중 하나를 무작위로 보여드립니다.`
        },
        {
            "q": "원하는 내용이 안 나오면 다시 뽑아도 되나요?",
            "a": "물론입니다! 기분이 좋아질 때까지 행운의 쿠키를 마음껏 열어보세요."
        },
        {
            "q": "문구 모음을 직접 만드는 포춘쿠키에 써도 되나요?",
            "a": "네. 문구 모음에서 마음에 드는 문구를 복사해 선물용 쿠키, 카드, 학급 행사, 이벤트 뽑기 종이에 자유롭게 쓰세요."
        },
        {
            "q": "포춘쿠키 종이는 어떤 크기로 만드나요?",
            "a": "가로 6~7cm, 세로 1.5cm 정도의 띠 모양이면 한 줄 문구가 들어가고 쿠키 안에 접어 넣기 좋습니다. 문구는 20자 안팎이 읽기 편합니다."
        }
    ];
    const toolSteps = [
        "화면 중앙에 있는 바삭한 포춘 쿠키 일러스트를 터치합니다.",
        "쿠키가 갈라지는 귀여운 애니메이션을 감상합니다.",
        "쿠키 속에서 나온 오늘의 행운 메시지나 조언을 읽으며 활기찬 하루를 시작합니다."
    ];
    const toolTips = [
        "아침에 눈을 떠서 하루 일과를 시작하기 전, 가벼운 마음으로 하나씩 뽑아보며 소소한 힐링을 느껴보세요.",
        "좋은 문구가 나왔다면 친구들에게 공유하여 행운을 나눠보세요."
    ];

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <SEO
                title={t('tools.fortune-cookie.title')}
                description={t('tools.fortune-cookie.description')}
                keywords={isEn ? "fortune cookie, daily luck, positive quotes, funny fortune, fortune teller" : "포춘쿠키, 운세, 행운, 명언, 좋은글, 오늘의메시지"}
                category="운세/재미"
                faqs={toolFaqs}
                steps={toolSteps}
            />

            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4 animate-fade-in">
                    🥠 포춘 쿠키
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300">
                    오늘 당신에게 찾아온 행운의 메시지를 확인하세요.
                </p>
            </div>

            <div className="max-w-xl mx-auto bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden p-8 transition-all duration-300 min-h-[500px] flex flex-col justify-center items-center relative">

                {/* Background Sparkles */}
                {animationState === 'revealed' && (
                    <div className="absolute inset-0 pointer-events-none overflow-hidden">
                        {[...Array(6)].map((_, i) => (
                            <Sparkles
                                key={i}
                                className={`absolute text-yellow-400 opacity-0 animate-ping absolute top-1/2 left-1/2`}
                                style={{
                                    animationDelay: `${i * 0.2}s`,
                                    transform: `translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px)`
                                }}
                            />
                        ))}
                    </div>
                )}

                {!isCracked ? (
                    <button type="button" className="text-center animate-fade-in flex flex-col items-center cursor-pointer group" onClick={handleCrack}>
                        <div className={`relative transition-all duration-500 transform ${animationState === 'cracking' ? 'scale-110 shake' : 'group-hover:scale-105'}`}>
                            {/* SVG Cookie Representation */}
                            <svg width="240" height="240" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="120" cy="120" r="100" fill="#FCD34D" className={`${animationState === 'cracking' ? 'animate-pulse' : ''}`} />
                                <path d="M120 20C64.7715 20 20 64.7715 20 120C20 175.228 64.7715 220 120 220C175.228 220 220 175.228 220 120C220 64.7715 175.228 20 120 20ZM120 200C75.8172 200 40 164.183 40 120C40 75.8172 75.8172 40 120 40C164.183 40 200 75.8172 200 120C200 164.183 164.183 200 120 200Z" fill="#F59E0B" fillOpacity="0.5" />
                                <path d="M160 100L120 140L80 100" stroke="#B45309" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M70 140C70 140 90 170 120 170C150 170 170 140 170 140" stroke="#B45309" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                                <text x="120" y="80" textAnchor="middle" fill="#B45309" fontSize="24" fontFamily="sans-serif" fontWeight="bold">TOUCH ME</text>
                            </svg>
                        </div>
                        <p className="mt-8 text-xl font-bold text-gray-500 animate-bounce">
                            쿠키를 터치해서 열어보세요!
                        </p>
                    </button>
                ) : (
                    <div className="text-center w-full animate-scale-in z-10">
                        <div className="mb-8">
                            <span className="inline-block px-4 py-1.5 bg-yellow-100 dark:bg-yellow-900/40 text-yellow-600 dark:text-yellow-300 rounded-full text-sm font-bold mb-4">
                                오늘의 행운 메시지
                            </span>
                            <div className="relative p-8 bg-yellow-50 dark:bg-yellow-900/10 border-2 border-yellow-200 dark:border-yellow-700/50 rounded-2xl shadow-sm">
                                <span className="absolute top-4 left-4 text-4xl text-yellow-300 transform -rotate-12">"</span>
                                <p className="text-2xl md:text-3xl font-medium text-gray-800 dark:text-gray-100 leading-relaxed break-keep font-serif">
                                    {fortune}
                                </p>
                                <span className="absolute bottom-4 right-4 text-4xl text-yellow-300 transform rotate-12">"</span>
                            </div>
                        </div>

                        <div className="flex gap-4 justify-center">
                            <button
                                onClick={resetCookie}
                                className="flex items-center px-6 py-3 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white rounded-xl font-bold transition-all"
                            >
                                <RefreshCw className="w-5 h-5 mr-2" />
                                다른 쿠키 열기
                            </button>
                            <button
                                onClick={shareResult}
                                className="flex items-center px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-xl font-bold shadow-lg shadow-yellow-500/30 transition-all transform hover:-translate-y-1"
                            >
                                <Share2 className="w-5 h-5 mr-2" />
                                메시지 공유
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <style>{`
                @keyframes shake {
                    0%, 100% { transform: scale(1.1) rotate(0deg); }
                    25% { transform: scale(1.1) rotate(-5deg); }
                    75% { transform: scale(1.1) rotate(5deg); }
                }
                .shake {
                    animation: shake 0.5s ease-in-out infinite;
                }
            `}</style>

            <section className="mt-16" aria-labelledby="phrases">
                <h2 id="phrases" className="text-3xl font-extrabold text-foreground break-keep">포춘쿠키 문구 모음 {allFortunes.length}개</h2>
                <p className="mt-3 text-muted-foreground break-keep">
                    문구를 누르면 복사됩니다. 직접 만드는 포춘쿠키, 선물 카드, 이벤트 뽑기 종이에 써 보세요.
                </p>
                <p role="status" className="sr-only">{copied === 'failed' ? '복사하지 못했어요.' : copied ? '복사했어요.' : ''}</p>
                {copied === 'failed' && <p className="mt-2 font-bold text-rose-600 dark:text-rose-400">복사하지 못했어요. 문구를 길게 눌러 복사해 주세요.</p>}

                <nav aria-label="문구 주제" className="mt-6 flex flex-wrap gap-2">
                    {fortuneThemes.map((theme) => (
                        <a key={theme.id} href={`#phrases-${theme.id}`} className="px-4 py-2 rounded-full border border-border bg-card text-foreground font-semibold hover:bg-accent">
                            {theme.name}
                        </a>
                    ))}
                </nav>

                {fortuneThemes.map((theme) => (
                    <div key={theme.id} id={`phrases-${theme.id}`} className="mt-10 scroll-mt-24">
                        <div className="flex items-center justify-between gap-3">
                            <h3 className="text-xl font-bold text-foreground">{theme.name} 문구</h3>
                            <button
                                type="button"
                                onClick={() => copy(`${theme.id}:all`, theme.phrases.join('\n'))}
                                className="shrink-0 inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm font-semibold hover:bg-secondary/80"
                            >
                                {copied === `${theme.id}:all` ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                {copied === `${theme.id}:all` ? '복사했어요' : `${theme.phrases.length}개 모두 복사`}
                            </button>
                        </div>
                        <ul className="mt-4 grid sm:grid-cols-2 gap-2">
                            {theme.phrases.map((phrase, i) => {
                                const key = `${theme.id}:${i}`;
                                return (
                                    <li key={key}>
                                        <button
                                            type="button"
                                            onClick={() => copy(key, phrase)}
                                            className="w-full h-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-border bg-card text-left text-foreground break-keep hover:bg-accent"
                                        >
                                            {phrase}
                                            {copied === key
                                                ? <Check className="w-4 h-4 shrink-0 text-green-600 dark:text-green-400" />
                                                : <Copy className="w-4 h-4 shrink-0 text-muted-foreground" />}
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </section>

            <div className="mt-12">
                <ToolGuide
                    title="포춘 쿠키 안내"
                    intro="매일매일 확인하는 오늘의 행운 메시지! 포춘 쿠키를 깨서 당신을 위한 긍정적인 조언과 행운의 문구를 확인해보세요."
                    steps={toolSteps}
                    tips={toolTips}
                    faqs={toolFaqs}
                />
            </div>
        </div>
    );
};

export default FortuneCookie;
