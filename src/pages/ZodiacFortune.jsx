import React, { useState } from 'react';
import { Calendar, Heart, DollarSign, Activity, Briefcase, Sparkles } from 'lucide-react';
import SEO from '../components/SEO';
import ToolGuide from '../components/ToolGuide';
import ShareButtons from '../components/ShareButtons';
import { LUNAR_NEW_YEAR, YEAR, YEAR_NAME, zodiacs } from '../data/zodiac2027';

const toolFaqs = [
    { q: '1월이나 2월 초에 태어났는데 무슨 띠인가요?', a: `흔히 음력 설날을 기준으로 봅니다. ${YEAR}년은 설날인 ${LUNAR_NEW_YEAR}부터 양띠이고, 그 전에 태어나면 말띠입니다. 사주에서는 2월 4일 무렵인 입춘을 기준으로 나누기도 합니다.` },
    { q: `${YEAR}년 삼재는 무슨 띠인가요?`, a: '돼지띠, 토끼띠, 양띠입니다. 2025년에 들어온 삼재가 나가는 마지막 해라 날삼재라고 부릅니다.' },
    { q: '띠별 운세는 어떻게 쓴 것인가요?', a: `그해의 띠인 양과 나의 띠가 합, 충, 원진 같은 전통적인 관계 가운데 무엇에 해당하는지를 보고 풀어 썼습니다. 재미로 보는 읽을거리이며 과학적인 근거는 없습니다.` },
];

const ZodiacFortune = () => {
    const [selectedZodiac, setSelectedZodiac] = useState('');
    const selected = zodiacs.find(z => z.id === selectedZodiac);

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <SEO
                title={`${YEAR}년 띠별 운세`}
                description={`${YEAR}년 ${YEAR_NAME} 12띠 신년운세`}
                faqs={toolFaqs}
            />

            {/* Header */}
            <header className="text-center space-y-4 py-8">
                <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-2xl mb-2">
                    <Sparkles className="w-10 h-10 text-primary" />
                </div>
                <h1 className="text-4xl font-bold">{YEAR}년 {YEAR_NAME} 띠별 운세</h1>
                <p className="text-lg text-muted-foreground">
                    양의 해 신년운세입니다. 나의 띠를 누르면 애정운, 재물운, 건강운, 직장운까지 볼 수 있습니다.
                </p>
            </header>

            {/* Zodiac Selection */}
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {zodiacs.map((zodiac) => (
                    <button
                        key={zodiac.id}
                        onClick={() => setSelectedZodiac(zodiac.id)}
                        className={`p-4 rounded-xl border-2 transition-all hover:scale-105 ${selectedZodiac === zodiac.id
                                ? 'border-primary bg-primary/10 shadow-lg'
                                : 'border-border hover:border-primary/50'
                            }`}
                    >
                        <div className="text-4xl mb-2">{zodiac.emoji}</div>
                        <div className="font-bold text-sm">{zodiac.name}</div>
                        <div className="text-xs text-muted-foreground mt-1">
                            {zodiac.years.split(', ').slice(2, 5).map(y => y.slice(2)).join(', ')}년생
                        </div>
                    </button>
                ))}
            </div>

            {/* Fortune Display */}
            {selected && (
                <div className="space-y-6 animate-in fade-in duration-500">
                    {/* Title */}
                    <div className="bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-2xl p-8 text-center">
                        <div className="text-6xl mb-4">{selected.emoji}</div>
                        <h2 className="text-3xl font-bold mb-2">{YEAR}년 {selected.name} 운세</h2>
                        <p className="font-bold mb-2">{selected.summary}</p>
                        <p className="text-muted-foreground">출생연도: {selected.years}</p>
                        <p className="text-sm text-muted-foreground">올해의 관계: {selected.relation}</p>
                        <div className="flex justify-center gap-4 mt-4">
                            <div className="px-4 py-2 bg-background rounded-lg">
                                <span className="text-sm text-muted-foreground">행운의 색</span>
                                <p className="font-bold">{selected.luckyColor}</p>
                            </div>
                            <div className="px-4 py-2 bg-background rounded-lg">
                                <span className="text-sm text-muted-foreground">행운의 숫자</span>
                                <p className="font-bold">{selected.luckyNumber}</p>
                            </div>
                        </div>
                    </div>

                    {/* Overall Fortune */}
                    <div className="bg-card border border-border rounded-xl p-6">
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <Calendar className="w-6 h-6 text-primary" />
                            종합운
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">{selected.overall}</p>
                    </div>

                    {/* Detailed Fortunes */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-card border border-border rounded-xl p-6">
                            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                                <Heart className="w-5 h-5 text-pink-500" />
                                애정운
                            </h3>
                            <p className="text-sm text-muted-foreground">{selected.love}</p>
                        </div>

                        <div className="bg-card border border-border rounded-xl p-6">
                            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                                <DollarSign className="w-5 h-5 text-green-500" />
                                재물운
                            </h3>
                            <p className="text-sm text-muted-foreground">{selected.wealth}</p>
                        </div>

                        <div className="bg-card border border-border rounded-xl p-6">
                            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                                <Activity className="w-5 h-5 text-red-500" />
                                건강운
                            </h3>
                            <p className="text-sm text-muted-foreground">{selected.health}</p>
                        </div>

                        <div className="bg-card border border-border rounded-xl p-6">
                            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                                <Briefcase className="w-5 h-5 text-blue-500" />
                                직장운
                            </h3>
                            <p className="text-sm text-muted-foreground">{selected.career}</p>
                        </div>
                    </div>

                    {/* Advice */}
                    <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/50 rounded-xl p-6">
                        <h3 className="text-lg font-bold mb-3 text-yellow-600 dark:text-yellow-400">
                            💡 한 마디 조언
                        </h3>
                        <p className="text-muted-foreground">{selected.advice}</p>
                    </div>

                    {/* Share Buttons */}
                    <div className="bg-card border border-border rounded-xl p-6">
                        <ShareButtons
                            title={`${YEAR}년 ${selected.name} 운세`}
                            description={selected.summary}
                        />
                    </div>
                </div>
            )}

            {/* All signs at a glance */}
            <section className="space-y-4">
                <h2 className="text-2xl font-bold">12띠 한눈에 보기</h2>
                <ul className="space-y-3">
                    {zodiacs.map((zodiac) => (
                        <li key={zodiac.id} className="bg-card border border-border rounded-xl p-5">
                            <h3 className="font-bold">{zodiac.emoji} {zodiac.name}: {zodiac.summary}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed mt-2">{zodiac.overall}</p>
                        </li>
                    ))}
                </ul>
            </section>

            <ToolGuide
                title={`${YEAR}년 띠별 운세 보는 법`}
                intro={`${YEAR}년은 ${YEAR_NAME}, 붉은 양의 해입니다. 나의 띠가 양과 어떤 관계인지에 따라 한 해를 풀어 봅니다.`}
                steps={[
                    '태어난 해를 보고 나의 띠를 찾습니다.',
                    '띠를 누르면 종합운과 네 가지 운세가 나옵니다.',
                    '가족이나 친구의 띠도 눌러 보고 공유 버튼으로 보내 주세요.'
                ]}
                tips={[
                    `1월과 2월 초에 태어났다면 그해 설날이 언제였는지 확인하세요. ${YEAR}년 설날은 2월 7일입니다.`,
                    '합은 잘 어울리는 관계, 충은 변화가 많은 관계, 원진은 서먹해지기 쉬운 관계를 뜻합니다.',
                    '운세는 재미로 보고, 중요한 결정은 실제 상황을 살펴보고 내리세요.'
                ]}
                faqs={toolFaqs}
            />
        </div>
    );
};

export default ZodiacFortune;
