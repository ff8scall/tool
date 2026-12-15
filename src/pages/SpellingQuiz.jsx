import React from 'react';
import QuizBook from '../components/QuizBook';
import SEO from '../components/SEO';
import ToolGuide from '../components/ToolGuide';
import { spellingCategories } from '../data/spellingQuizData';

const total = spellingCategories.reduce((sum, c) => sum + c.items.length, 0);

const faqs = [
    { q: '맞춤법 퀴즈는 몇 문제인가요?', a: `${spellingCategories.map((c) => `${c.label} ${c.items.length}개`).join(', ')}로 모두 ${total}문제입니다.` },
    { q: "'되'와 '돼'는 어떻게 구별하나요?", a: "'되어'로 바꾸어 말이 되면 '돼'로 적습니다. '안 되어요'는 말이 되므로 '안 돼요', '되어고'는 말이 안 되므로 '되고'입니다." },
    { q: "'안'과 '않'은 어떻게 다른가요?", a: "'안'은 '아니'가 줄어든 말이고 '않'은 '아니하'가 줄어든 말입니다. '안 간다'처럼 뒷말을 꾸미면 '안', '가지 않는다'처럼 '-지' 뒤에 오면 '않'을 씁니다." },
    { q: '정답은 무엇을 기준으로 했나요?', a: '한글 맞춤법과 표준어 규정을 기준으로 했습니다. 문제마다 왜 그렇게 적는지 짧은 풀이가 나옵니다.' },
];
const steps = ['주제와 문제 수를 고르고 시작합니다.', '빈칸에 들어갈 바른 표기를 고릅니다.', '정답과 풀이를 읽고 다음 문제로 넘어갑니다.', '끝난 뒤 틀린 문제만 다시 풀 수 있습니다.'];
const tips = ["'되·돼'가 헷갈리면 그 자리에 '하·해'를 넣어 보세요. '해'가 어울리면 '돼'입니다.", "소리만 된소리로 나는 '할게', '눈곱'은 예사소리로 적습니다.", '틀린 문제만 두세 번 다시 풀면 자주 틀리는 표기가 금세 눈에 익습니다.'];

const SpellingQuiz = () => (
    <>
        <SEO title="맞춤법 퀴즈" description="맞춤법 퀴즈" faqs={faqs} />
        <QuizBook
            id="spelling-quiz"
            name="맞춤법 퀴즈"
            intro={`자주 틀리는 맞춤법과 띄어쓰기 ${total}문제입니다. 바른 표기를 고르면 풀이가 바로 나옵니다.`}
            categories={spellingCategories}
            mode="choice"
            questionLabel="빈칸에 알맞은 표기는?"
        />
        <div className="mx-auto max-w-3xl px-4">
            <ToolGuide title="맞춤법 퀴즈 푸는 법" intro="메시지나 메일을 쓸 때 자주 헷갈리는 표기를 모았습니다." steps={steps} tips={tips} faqs={faqs} />
        </div>
    </>
);

export default SpellingQuiz;
