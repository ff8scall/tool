import React from 'react';
import SEO from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';

const content = {
    ko: {
        title: '개인정보처리방침',
        description: 'Tool Hive가 어떤 정보를 브라우저에 저장하고, 어떤 외부 서비스를 이용하는지 안내합니다.',
        sections: [
            ['입력한 내용', 'Tool Hive는 회원가입이 없고, 자체 서버에 입력 내용을 저장하지 않습니다. 계산기, 변환기, 테스트에 입력한 값은 사용 중인 브라우저 안에서 처리됩니다.'],
            ['브라우저에 저장되는 정보', '즐겨찾기, 최근 사용한 도구, 도구별 사용 횟수, 화면 테마와 일부 도구의 기록은 브라우저 저장소(localStorage)에 보관됩니다. 브라우저의 사이트 데이터를 지우면 함께 삭제됩니다.'],
            ['방문 통계', '어떤 페이지가 이용되는지 파악하기 위해 Google Analytics를 사용합니다. 이 과정에서 쿠키, 접속 기기와 브라우저 정보, 방문한 페이지가 Google에 전달될 수 있습니다. 브라우저 설정에서 쿠키를 차단할 수 있습니다.'],
            ['외부 서비스', '환율 계산기는 open.er-api.com에서 환율을, IP 주소 확인은 ipify.org와 ipapi.co에서 IP 정보를 가져옵니다. 유튜브 썸네일 도구는 YouTube 이미지 서버에 접속합니다. 일부 도구는 효과음과 배경 무늬도 외부 서버에서 불러옵니다. 해당 도구를 쓰면 이 서비스들에 접속 IP가 전달됩니다.'],
        ],
    },
    en: {
        title: 'Privacy Policy',
        description: 'What Tool Hive stores in your browser and which external services it uses.',
        sections: [
            ['What you enter', 'Tool Hive has no accounts and does not store your input on a server of its own. Values entered into calculators, converters and tests are processed inside your browser.'],
            ['Stored in your browser', 'Favorites, recently used tools, per-tool usage counts, the color theme and the history of some tools are kept in your browser (localStorage). Clearing site data in your browser removes them.'],
            ['Visit statistics', 'We use Google Analytics to see which pages are used. Cookies, device and browser details and the pages you visit may be sent to Google. You can block cookies in your browser settings.'],
            ['External services', 'The currency converter loads rates from open.er-api.com, and the IP address tool queries ipify.org and ipapi.co. The YouTube thumbnail tool connects to YouTube image servers. A few tools also load sound effects or background textures from external servers. Using those tools sends your IP address to these services.'],
        ],
    },
};

const Privacy = () => {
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

export default Privacy;
