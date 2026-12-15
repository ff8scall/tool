import React, { useState, useEffect, useRef } from 'react';
import { RefreshCw, Volume2, Ear, Play, Square, AlertTriangle } from 'lucide-react';
import SEO from '../components/SEO';
import ToolGuide from '../components/ToolGuide';
import { useLanguage } from '../context/LanguageContext';
import AbilityResult from '../components/AbilityResult';

const HearingTest = () => {
    const { lang } = useLanguage();
    const isEn = lang === 'en';
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentFreq, setCurrentFreq] = useState(null);
    const [maxFreqHeard, setMaxFreqHeard] = useState(0);
    const [volume, setVolume] = useState(50);
    const audioContextRef = useRef(null);
    const oscillatorRef = useRef(null);
    const gainNodeRef = useRef(null);

    const frequencies = [
        { hz: 8000, age: isEn ? "Everyone" : "모두", desc: isEn ? "Audible for almost everyone" : "누구나 들을 수 있는 소리" },
        { hz: 10000, age: isEn ? "Under 60s" : "60대 이하", desc: isEn ? "Typical hearing for age 60" : "60대 정도의 청력" },
        { hz: 12000, age: isEn ? "Under 50s" : "50대 이하", desc: isEn ? "Typical hearing for age 50" : "50대 정도의 청력" },
        { hz: 14000, age: isEn ? "Under 40s" : "40대 이하", desc: isEn ? "Typical hearing for age 40" : "40대 정도의 청력" },
        { hz: 15000, age: isEn ? "Under 30s" : "30대 이하", desc: isEn ? "Typical hearing for age 30" : "30대 정도의 청력" },
        { hz: 16000, age: isEn ? "Under 25s" : "20대 중반 이하", desc: isEn ? "Typical hearing for age 24" : "20대 중반 정도의 청력" },
        { hz: 17000, age: isEn ? "Under 20s" : "20대 이하", desc: isEn ? "Typical hearing for teenagers/young adults" : "갓 성인이 된 청력" },
        { hz: 18000, age: isEn ? "Teenagers" : "10대 이하", desc: isEn ? "High-pitched sounds only young ears catch" : "모기 소리도 듣는 틴에이저 청력" },
        { hz: 19000, age: isEn ? "Alien?" : "초인급", desc: isEn ? "Superhuman hearing (or you're a bat)" : "초인적인 청력 (혹은 박쥐)" }
    ];

    const stopSound = () => {
        const ctx = audioContextRef.current;
        const gain = gainNodeRef.current;
        if (ctx && gain) {
            // Fade out: cutting the tone makes a click that can be mistaken for hearing it.
            gain.gain.setTargetAtTime(0, ctx.currentTime, 0.015);
            oscillatorRef.current?.stop(ctx.currentTime + 0.1);
            setTimeout(() => ctx.close(), 200);
        }

        oscillatorRef.current = null;
        gainNodeRef.current = null;
        audioContextRef.current = null;
        setIsPlaying(false);
        setCurrentFreq(null);
    };

    useEffect(() => {
        return () => stopSound();
    }, []);

    const startSound = (hz) => {
        if (isPlaying) stopSound();

        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) {
            alert(isEn ? "Your browser does not support audio features." : "이 브라우저는 오디오 기능을 지원하지 않습니다.");
            return;
        }

        const ctx = new AudioContext();
        audioContextRef.current = ctx;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(hz, ctx.currentTime);

        // Volume control - limiting for safety
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(volume / 100 * 0.05, ctx.currentTime + 0.05);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        oscillatorRef.current = osc;
        gainNodeRef.current = gain;

        setIsPlaying(true);
        setCurrentFreq(hz);
    };

    const handleHear = (hz) => {
        if (hz > maxFreqHeard) {
            setMaxFreqHeard(hz);
        }
    };

    const toolFaqs = isEn ? [
        { q: "Is this hearing test accurate?", a: "This test measures your audible frequency range (Hz). While it provides a good estimate, hardware quality (speakers/headphones) can affect results." },
        { q: "I can't hear anything.", a: "Check your device volume. Also, as we age, the hair cells in our inner ear degrade, making high-pitched sounds impossible to hear." },
        { q: "What is the frequency of a mosquito?", a: "Mosquito buzz is typically around 17,000Hz to 18,000Hz, which is why teenagers are often more annoyed by them than adults." }
    ] : [
        { q: "청력 나이 테스트는 정확한가요?", a: "주파수(Hz)에 따른 가청 범위를 확인하는 원리입니다. 다만 스마트폰 기기나 이어폰의 성능에 따라 정확도가 달라질 수 있습니다." },
        { q: "아무 소리도 들리지 않아요.", a: "볼륨이 작거나 스피커 성능 한계일 수 있습니다. 혹은 실제 청력이 해당 고주파를 듣지 못하는 단계일 수 있습니다." },
        { q: "17000Hz 소리가 안 들리면 귀가 나쁜 건가요?", a: "꼭 그렇지는 않습니다. 높은 소리는 나이가 들수록 누구나 먼저 안 들리게 되고, 일상 대화는 이보다 훨씬 낮은 소리입니다. 다만 대화가 잘 안 들리거나 한쪽 귀만 갑자기 안 들리면 이비인후과 진료를 받으세요." },
        { q: "스피커로는 안 들리는데 이어폰으로는 들려요.", a: "휴대폰 스피커나 일부 블루투스 이어폰은 아주 높은 소리를 작게 내거나 내지 못합니다. 유선 이어폰으로 다시 들어 보면 더 정확합니다." }
    ];

    const toolSteps = isEn ? [
        "Move to a quiet environment and wear headphones or earphones.",
        "Set your device volume to a comfortable level (around 30-50%).",
        "Start playing from the lowest frequency (8,000Hz) and move up.",
        "Click 'I Hear It!' for each level you can audible perceive."
    ] : [
        "주변 소음이 적은 조용한 곳으로 이동하여 이어폰 혹은 헤드셋을 착용합니다.",
        "기기 볼륨을 30~50% 정도로 먼저 설정 후 테스트하세요.",
        "가장 낮은 주파수부터 재생 버튼을 눌러 소리가 들리는지 확인합니다.",
        "소리가 들린다면 '들림!' 버튼을 눌러 기록을 저장합니다."
    ];

    const toolTips = isEn ? [
        "Warning: Avoid using maximum volume as high-frequency sounds can be harsh.",
        "This is for entertainment purposes. See an ENT professional for a clinical audiogram.",
        "If you hear a 'pop' but no continuous tone, it might be speaker distortion rather than the actual frequency."
    ] : [
        "갑자기 큰 소리가 날 수 있으니 너무 높은 볼륨での 테스트는 권장하지 않습니다.",
        "정확한 청력 검사는 반드시 이비인후과 전문의를 통해 진행해야 합니다.",
        "귀 건강을 위해 무리하게 높은 볼륨을 올리지 마세요."
    ];

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <SEO
                title={isEn ? "Hearing Age Test | High Frequency Audit Quiz | Tool Hive" : "청력 나이 테스트 | 내 귀는 몇 살일까? | Tool Hive"}
                description={isEn ? "Measure your hearing age using high-frequency sounds. Find out if you have 'teenager ears' or 'bat hearing' in this fun sonic test." : "고주파 소리로 측정하는 나의 신체 나이! 10대만 들을 수 있는 소리가 있다? 재미로 보는 청력 테스트."}
                keywords={isEn ? "hearing test, ear age, frequency test, high pitch test, sonic age" : "청력테스트, 귀나이, 고주파테스트, 신체나이, 청력나이, hearing test"}
                category="Health/Body"
                faqs={toolFaqs}
                steps={toolSteps}
            />

            <div className="text-center mb-12">
                <div className="inline-block p-4 bg-indigo-100 dark:bg-indigo-900/30 rounded-full mb-6">
                    <Ear size={48} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4 tracking-tighter italic uppercase">
                    {isEn ? 'The Hearing Age' : '청력 나이 테스트'}
                </h1>
                <p className="text-xl text-muted-foreground font-medium italic">
                    {isEn ? 'How young are your ears? Test high-frequency perception.' : '당신의 귀는 얼마나 젊은가요? 고주파 소리를 들어보세요.'}
                </p>
                <div className="mt-8 flex items-center justify-center text-sm font-black text-rose-600 bg-rose-100 dark:bg-rose-900/30 px-6 py-3 rounded-2xl mx-auto max-w-md italic uppercase tracking-tight">
                    <AlertTriangle className="w-5 h-5 mr-3" />
                    <span>{isEn ? 'Warning: Use moderate volume for safety.' : '주의: 볼륨을 너무 크게 하지 마세요.'}</span>
                </div>
            </div>

            <section aria-labelledby="hz17000" className="max-w-2xl mx-auto mb-8 rounded-3xl bg-indigo-700 text-white p-6 sm:p-8">
                <h2 id="hz17000" className="text-2xl sm:text-3xl font-extrabold break-keep">
                    {isEn ? 'Can you hear 17,000Hz?' : '17000Hz 소리, 들리나요?'}
                </h2>
                <p className="mt-2 text-indigo-100 break-keep">
                    {isEn ? 'A very high tone that mostly people in their twenties or younger can hear.' : '주로 20대 이하가 들을 수 있다고 알려진 아주 높은 소리예요.'}
                </p>
                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                    <button
                        onClick={() => (currentFreq === 17000 ? stopSound() : startSound(17000))}
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-300 hover:bg-amber-200 text-slate-900 px-5 py-4 text-lg font-extrabold"
                    >
                        {currentFreq === 17000 ? <Square fill="currentColor" className="w-5 h-5" /> : <Play fill="currentColor" className="w-5 h-5" />}
                        {currentFreq === 17000 ? (isEn ? 'Stop' : '멈추기') : (isEn ? 'Play 17,000Hz' : '17000Hz 듣기')}
                    </button>
                    <button
                        onClick={() => handleHear(17000)}
                        className="flex-1 rounded-xl border-2 border-white/60 hover:bg-indigo-600 px-5 py-4 text-lg font-bold"
                    >
                        {isEn ? 'I hear it' : '들려요'}
                    </button>
                </div>
                <p className="mt-4 text-sm text-indigo-100 break-keep">
                    {isEn ? 'Not hearing it? Start from the lower sounds below.' : '안 들린다면 아래에서 낮은 소리부터 차례로 들어 보세요.'}
                </p>
            </section>

            <div className="max-w-2xl mx-auto bg-white dark:bg-slate-800 rounded-3xl sm:rounded-[3rem] shadow-2xl overflow-hidden p-4 sm:p-10 border-4 border-slate-100 dark:border-slate-700 transition-all">
                {/* Volume HUD */}
                <div className="mb-10 p-6 bg-slate-50 dark:bg-slate-900/50 rounded-3xl flex items-center gap-6">
                    <Volume2 className="text-slate-400" />
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={volume}
                        onChange={(e) => {
                            setVolume(e.target.value);
                            if (gainNodeRef.current) {
                                gainNodeRef.current.gain.setValueAtTime(e.target.value / 100 * 0.05, audioContextRef.current.currentTime);
                            }
                        }}
                        className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                    <span className="text-sm font-black text-slate-500 w-16 text-right font-mono italic">{volume}%</span>
                </div>

                <div className="space-y-4">
                    {frequencies.map((item) => (
                        <div key={item.hz} className={`flex items-center justify-between gap-3 p-4 sm:p-5 rounded-3xl sm:rounded-[2rem] transition-all group ${currentFreq === item.hz ? 'bg-indigo-50 dark:bg-indigo-900/20 ring-2 ring-indigo-500' : 'bg-slate-50 dark:bg-slate-900/50 hover:bg-white dark:hover:bg-slate-700 border-2 border-transparent hover:border-indigo-200'}`}>
                            <div className="flex-1 min-w-0 break-keep">
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                    <span className="font-black text-xl text-slate-800 dark:text-white italic uppercase tracking-tight">{item.age}</span>
                                    <span className="text-[10px] px-3 py-1 bg-indigo-500 text-white rounded-full font-black italic tracking-widest">{item.hz}HZ</span>
                                </div>
                                <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1 italic">{item.desc}</p>
                            </div>

                            <div className="shrink-0 flex items-center gap-2 sm:gap-4">
                                <button
                                    aria-label={`${item.hz}Hz ${currentFreq === item.hz ? (isEn ? 'stop' : '정지') : (isEn ? 'play' : '재생')}`}
                                    onClick={() => currentFreq === item.hz ? stopSound() : startSound(item.hz)}
                                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all active:scale-95 shadow-lg ${currentFreq === item.hz
                                            ? 'bg-rose-500 text-white animate-pulse'
                                            : 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-slate-600'
                                        }`}
                                >
                                    {currentFreq === item.hz ? <Square fill="currentColor" className="w-6 h-6" /> : <Play fill="currentColor" className="w-6 h-6 ml-1" />}
                                </button>

                                <button
                                    onClick={() => handleHear(item.hz)}
                                    className={`px-3 sm:px-6 py-3 sm:py-4 rounded-2xl text-sm sm:text-xs whitespace-nowrap font-black italic uppercase tracking-widest transition-all border-4 ${maxFreqHeard >= item.hz
                                            ? 'bg-green-500 border-green-500 text-white shadow-xl shadow-green-500/20'
                                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-green-500 hover:text-green-500 hover:bg-green-50'
                                        }`}
                                >
                                    {isEn ? "I Hear It!" : "들림!"}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

            </div>

            {maxFreqHeard > 0 && (
                <div className="mt-10 space-y-4">
                    <AbilityResult
                        id="hearing-test"
                        value={maxFreqHeard}
                        settleMs={2500}
                        note={isEn
                            ? 'If you can hear a higher sound, press its button and the result updates.'
                            : '더 높은 소리도 들리면 그 버튼을 눌러 보세요. 결과가 바로 바뀝니다.'}
                    />
                    <button
                        onClick={() => { stopSound(); setMaxFreqHeard(0); }}
                        className="mx-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-border text-foreground font-bold hover:bg-accent transition-colors"
                    >
                        <RefreshCw className="w-5 h-5" />
                        {isEn ? 'Start over' : '처음부터 다시'}
                    </button>
                </div>
            )}

            <section className="max-w-2xl mx-auto mt-16" aria-labelledby="hz-table">
                <h2 id="hz-table" className="text-2xl font-extrabold text-foreground break-keep">
                    {isEn ? 'Frequency and age chart' : '주파수별 청력 나이표'}
                </h2>
                <p className="mt-2 text-muted-foreground break-keep">
                    {isEn
                        ? 'The higher the tone, the earlier in life it tends to disappear. These are rough guides used by this test, not medical limits.'
                        : '높은 소리일수록 나이가 들면서 먼저 안 들리게 됩니다. 아래는 이 테스트가 쓰는 대략적인 기준이며 의학적 진단 기준은 아닙니다.'}
                </p>
                <table className="mt-5 w-full text-left text-foreground">
                    <thead>
                        <tr className="border-b-2 border-border">
                            <th className="py-3 pr-3">{isEn ? 'Frequency' : '주파수'}</th>
                            <th className="py-3 pr-3">{isEn ? 'Usually heard by' : '주로 들리는 나이'}</th>
                            <th className="py-3">{isEn ? 'Note' : '설명'}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {frequencies.map((item) => (
                            <tr key={item.hz} className={`border-b border-border ${item.hz === 17000 ? 'font-bold' : ''}`}>
                                <td className="py-3 pr-3 whitespace-nowrap">{item.hz}Hz</td>
                                <td className="py-3 pr-3 break-keep">{item.age}</td>
                                <td className="py-3 break-keep">{item.desc}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            <div className="mt-20">
                <ToolGuide
                    title={isEn ? "The Auditory Spectrum" : "청력 나이 테스트 안내"}
                    intro={isEn ? "Human hearing typically ranges from 20Hz to 20,000Hz. However, aging and noise exposure cause us to lose sensitivity starting from the high frequencies. This digital audiogram allows you to map your auditory threshold and determine if your 'Ear Age' matches your biological age." : "고주파 소리로 측정하는 나의 신체 나이! 10대만 들을 수 있는 소리가 있다? 재미로 보는 청력 테스트."}
                    steps={toolSteps}
                    tips={toolTips}
                    faqs={toolFaqs}
                />
            </div>
        </div>
    );
};

export default HearingTest;
