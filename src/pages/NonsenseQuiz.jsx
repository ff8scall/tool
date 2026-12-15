import React from 'react';
import QuizBook from '../components/QuizBook';
import SEO from '../components/SEO';
import ToolGuide from '../components/ToolGuide';
import { nonsenseCategories } from '../data/nonsenseQuizData';

const total = nonsenseCategories.reduce((sum, c) => sum + c.items.length, 0);

const faqs = [
    { q: '넌센스 퀴즈는 몇 문제인가요?', a: `${nonsenseCategories.map((c) => `${c.label} ${c.items.length}문제`).join(', ')}로 모두 ${total}문제입니다. 문제마다 정답과 짧은 풀이가 있습니다.` },
    { q: '모임이나 수업에서 화면에 띄워 쓸 수 있나요?', a: "퀴즈를 시작한 뒤 '크게 보기'를 누르면 문제만 화면 가득 나옵니다. 텔레비전이나 빔 프로젝터에 연결해 함께 풀 수 있습니다." },
    { q: '정답이 하나뿐인가요?', a: '넌센스 퀴즈는 말장난이라 더 재치 있는 답이 나올 수 있습니다. 그래서 정답을 본 뒤 맞혔는지를 직접 고르게 했습니다.' },
    { q: '단체 대화방에 문제를 보낼 수 있나요?', a: "아래 목록에서 주제 옆의 '복사'를 누르고 대화방에 붙여 넣으세요. 정답은 맨 아래에 모여 있습니다." },
];
const steps = ['주제와 문제 수를 고르고 퀴즈를 시작합니다.', "답이 떠오르지 않으면 '초성 힌트'를 누릅니다.", "'정답 보기'로 확인하고 맞혔는지 표시합니다.", '마지막에 점수와 틀린 문제를 봅니다.'];
const tips = ['문제를 소리 내어 읽어 보세요. 발음이 비슷한 낱말이 답인 문제가 많습니다.', '영어 낱말을 우리말처럼 읽으면 풀리는 문제도 있습니다.', '팀으로 나눌 때는 초성 힌트 없이 맞히면 2점, 힌트를 보면 1점으로 정해 보세요.'];

const NonsenseQuiz = () => (
    <>
        <SEO title="넌센스 퀴즈 모음" description="넌센스 퀴즈 모음" faqs={faqs} />
        <QuizBook
            id="nonsense-quiz"
            name="넌센스 퀴즈"
            intro={`아재개그부터 말장난까지 ${total}문제입니다. 정답을 떠올린 뒤 눌러서 확인하세요.`}
            categories={nonsenseCategories}
            mode="reveal"
        />
        <div className="mx-auto max-w-3xl px-4">
            <ToolGuide title="넌센스 퀴즈 즐기는 법" intro="혼자 풀어도 되고, 한 사람이 문제를 읽고 나머지가 맞혀도 됩니다." steps={steps} tips={tips} faqs={faqs} />
        </div>
    </>
);

export default NonsenseQuiz;
