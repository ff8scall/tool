import React from 'react';
import QuizBook from '../components/QuizBook';
import SEO from '../components/SEO';
import ToolGuide from '../components/ToolGuide';
import { idiomCategories } from '../data/idiomQuizData';

const total = idiomCategories.reduce((sum, c) => sum + c.items.length, 0);

const faqs = [
    { q: '사자성어 퀴즈는 몇 문제인가요?', a: `${idiomCategories.map((c) => `${c.label} ${c.items.length}개`).join(', ')}로 모두 ${total}문제입니다.` },
    { q: '어떤 방식으로 푸나요?', a: '뜻풀이를 읽고 보기 네 개 가운데 알맞은 사자성어를 고릅니다. 고르면 바로 정답과 한자가 나옵니다.' },
    { q: '사자성어와 고사성어는 다른가요?', a: '사자성어는 한자 네 글자로 된 말이고, 고사성어는 옛이야기에서 나온 말입니다. 새옹지마처럼 두 가지에 모두 해당하는 말도 많습니다.' },
];
const steps = ['난이도와 문제 수를 고르고 시작합니다.', '뜻을 읽고 맞는 사자성어를 고릅니다.', '정답의 한자를 확인하고 다음 문제로 넘어갑니다.', '끝난 뒤 틀린 문제만 다시 풀 수 있습니다.'];
const tips = ['뜻풀이에 나온 동물이나 숫자가 사자성어에 그대로 들어 있을 때가 많습니다.', '한자를 함께 보면 처음 보는 사자성어의 뜻도 짐작하기 쉽습니다.', "수업에서는 '크게 보기'로 문제만 띄워 보세요."];

const IdiomQuiz = () => (
    <>
        <SEO title="사자성어 퀴즈" description="사자성어 퀴즈" faqs={faqs} />
        <QuizBook
            id="idiom-quiz"
            name="사자성어 퀴즈"
            intro={`뜻을 보고 알맞은 사자성어를 고르는 ${total}문제입니다. 정답과 한자를 바로 볼 수 있습니다.`}
            categories={idiomCategories}
            mode="choice"
            questionLabel="이 뜻을 가진 사자성어는?"
        />
        <div className="mx-auto max-w-3xl px-4">
            <ToolGuide title="사자성어 퀴즈 푸는 법" intro="자주 쓰는 사자성어부터 풀고, 익숙해지면 어려운 사자성어로 넘어가 보세요." steps={steps} tips={tips} faqs={faqs} />
        </div>
    </>
);

export default IdiomQuiz;
