import React from 'react';
import SEO from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';

const content = {
    ko: {
        title: '이용약관',
        description: 'Tool Hive의 무료 온라인 도구를 이용할 때 알아 두실 내용입니다.',
        sections: [
            ['서비스 이용', 'Tool Hive의 도구는 가입 없이 무료로 이용할 수 있습니다. 도구는 예고 없이 바뀌거나 중단될 수 있습니다.'],
            ['계산 결과', '금융, 급여, 건강 관련 계산 결과는 참고용 추정치입니다. 실제 금액이나 판단은 은행, 고용노동부, 국세청, 의료기관 등 해당 기관에서 확인해 주세요.'],
            ['운세와 심리 테스트', '운세, 사주, 성격 테스트는 재미를 위한 콘텐츠이며 전문적인 진단이나 조언이 아닙니다.'],
            ['이용자의 책임', '다른 사람의 저작물이나 개인정보를 다룰 때는 관련 법령을 지켜 주세요. 서비스 운영을 방해하는 자동화된 접속은 제한될 수 있습니다.'],
        ],
    },
    en: {
        title: 'Terms of Service',
        description: 'What to know when using the free online tools on Tool Hive.',
        sections: [
            ['Using the service', 'Tool Hive is free to use without an account. Tools may change or be discontinued without notice.'],
            ['Calculation results', 'Finance, salary and health results are estimates for reference. Please confirm actual amounts and decisions with your bank, the relevant authority or a medical professional.'],
            ['Fortunes and personality tests', 'Fortune and personality content is for entertainment and is not professional diagnosis or advice.'],
            ['Your responsibility', "Follow applicable law when handling other people's works or personal data. Automated access that disrupts the service may be restricted."],
        ],
    },
};

const Terms = () => {
    const { lang } = useLanguage();
    const page = content[lang];
    return (
        <article className="max-w-3xl mx-auto space-y-8">
            <SEO title={page.title} description={page.description} />
            <h1 className="text-3xl font-black">{page.title}</h1>
            {page.sections.map(([heading, body]) => (
                <section key={heading} className="space-y-2">
                    <h2 className="text-xl font-bold">{heading}</h2>
                    <p className="text-muted-foreground leading-relaxed">{body}</p>
                </section>
            ))}
        </article>
    );
};

export default Terms;
