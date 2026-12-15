import React from 'react';
import QuizBook from '../components/QuizBook';
import SEO from '../components/SEO';
import ToolGuide from '../components/ToolGuide';
import { proverbCategories } from '../data/proverbQuizData';

const total = proverbCategories.reduce((sum, c) => sum + c.items.length, 0);

const faqs = [
    { q: '속담 퀴즈는 몇 문제인가요?', a: `${proverbCategories.map((c) => `${c.label} ${c.items.length}개`).join(', ')}로 모두 ${total}문제입니다.` },
    { q: '어떤 방식으로 푸나요?', a: '속담의 앞부분을 보고 이어질 말을 보기 네 개 가운데 고릅니다. 고르면 정답과 속담의 뜻이 나옵니다.' },
    { q: '부모님이나 아이와 함께 풀 수 있나요?', a: "한 사람이 앞부분을 읽어 주고 뒷부분을 이어 말하게 해 보세요. '크게 보기'를 누르면 글자가 커집니다." },
];
const steps = ['주제와 문제 수를 고르고 시작합니다.', '속담의 앞부분을 읽고 이어질 말을 고릅니다.', '정답과 뜻을 확인하고 다음 문제로 넘어갑니다.', '끝난 뒤 틀린 문제만 다시 풀 수 있습니다.'];
const tips = ['보기를 보기 전에 먼저 뒷부분을 말해 보면 더 재미있습니다.', '속담은 지역과 책에 따라 표현이 조금씩 다를 수 있습니다.', '뜻까지 맞히면 1점을 더 주는 규칙도 좋습니다.'];

const ProverbQuiz = () => (
    <>
        <SEO title="속담 퀴즈" description="속담 퀴즈" faqs={faqs} />
        <QuizBook
            id="proverb-quiz"
            name="속담 퀴즈"
            intro={`속담의 뒷부분을 맞히는 ${total}문제입니다. 정답과 뜻을 바로 볼 수 있습니다.`}
            categories={proverbCategories}
            mode="choice"
            questionLabel="이어질 말은?"
        />
        <div className="mx-auto max-w-3xl px-4">
            <ToolGuide title="속담 퀴즈 푸는 법" intro="앞부분을 보고 뒷부분을 떠올리는 퀴즈입니다. 뜻까지 함께 확인해 보세요." steps={steps} tips={tips} faqs={faqs} />
        </div>
    </>
);

export default ProverbQuiz;
