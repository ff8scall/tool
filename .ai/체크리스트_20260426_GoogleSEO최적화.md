# 📋 체크리스트: Google SEO 최적화 (2026-04-26)

## 1. 🛠️ 기술적 요구사항 (Technical SEO)
- [x] **Googlebot 접근 허용**: `robots.txt`에서 `User-agent: *` 및 `Allow: /` 확인 완료.
- [x] **색인 가능성 (Indexability)**: `scripts/generate-static-pages.js`를 통해 자바스크립트 실행 없이도 텍스트 콘텐츠(h1, p) 크롤링 가능하도록 구현 완료.
- [ ] **모바일 친화성 (Mobile-Friendly)**: 주요 페이지(Home, BMI, Saju 등) 모바일 뷰포트 레이아웃 최종 점검.
- [x] **HTTPS 적용**: Vercel 배포를 통해 자동 적용됨.

## 2. 💎 콘텐츠 품질 및 E-E-A-T
- [x] **Helpful Content**: 각 도구별로 `ToolGuide` 컴포넌트를 통해 상세 사용법, 팁, FAQ 제공 중.
- [ ] **Authoritativeness (권위성)**: '사주', 'BMI' 등 전문 지식이 필요한 도구의 경우 공식 출처 또는 기준(예: 대한비만학회) 명시 여부 재점검.
- [x] **신뢰성 (Trustworthiness)**: 개인정보를 서버에 저장하지 않는다는 문구(`ToolGuide` FAQ) 명시 완료.

## 3. 🛡️ 스팸 및 패널티 방지
- [x] **중복 콘텐츠 방지**: `SEO.jsx`를 통해 모든 페이지에 고유한 `Canonical` 태그 삽입 완료.
- [ ] **키워드 남용 방지**: `meta keywords`가 지나치게 나열되어 있지 않은지 검토.
- [x] **독자적 가치 제공**: 단순 계산기 기능을 넘어 상세 가이드와 FAQ를 결합하여 타 사이트와 차별화된 콘텐츠 제공.

## 4. ⚡ 사용자 경험 (Core Web Vitals)
- [ ] **LCP (Largest Contentful Paint)**: Hero 이미지 또는 주요 텍스트의 로딩 속도 최적화 (이미지 WebP 변환 등).
- [ ] **CLS (Cumulative Layout Shift)**: 광고나 이미지 로딩 시 레이아웃 흔들림 방지 (높이값 고정 등).
- [x] **FID (First Input Delay)**: React 19 및 Vite 최적화로 빠른 상호작용 보장.

---
## 🛠️ 향후 개선 과제
1. **모바일 사용성 테스트**: Google Mobile-Friendly Test (또는 Lighthouse) 실행.
2. **이미지 최적화**: 모든 `og:image` 및 아이콘의 크기와 포맷 최적화.
3. **구조화 데이터(Schema.org) 확장**: `SoftwareApplication` 스키마 추가 도입 검토.

---
## 💡 MASC 의견
- **PM**: "구글은 '사용자 의도'를 가장 중요하게 봅니다. 도구의 결과물뿐만 아니라 그 결과를 어떻게 해석해야 하는지에 대한 가이드를 강화합께요."
- **Architect**: "Core Web Vitals 점수를 높이기 위해 폰트 로딩 최적화(`font-display: swap`)와 CSS critical path 처리를 검토 중입니다."
- **Security**: "사용자 데이터 보호를 위해 클라이언트 사이드 계산 로직을 유지하고, 이를 SEO 메타데이터에 명확히 표기하겠습니다."
