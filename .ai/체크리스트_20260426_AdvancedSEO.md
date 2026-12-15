# 📋 체크리스트: Advanced SEO & 성능 최적화 (2026-04-26)

## 1. 🧬 구조화된 데이터 (Schema Markup)
- [x] **JSON-LD 적용**: `SEO.jsx`를 통해 모든 페이지에 `WebSite`, `BreadcrumbList` 적용 완료.
- [x] **SoftwareApplication**: 각 도구 페이지에 맞춤형 소프트웨어 스키마 주입 완료.
- [x] **FAQPage**: `SEO.jsx`에서 `faqs` 프롭을 통해 자동 생성 로직 구현 완료.
- [x] **HowTo**: `SEO.jsx`에서 `steps` 프롭을 통해 사용 방법 스키마 주입 완료.

## 2. 🏛️ URL 및 사이트 구조 (Architecture)
- [x] **Silo 구조 (계층화)**: 카테고리별 도구 분류 및 상호 연결(RelatedTools) 구현 완료.
- [x] **SEO Friendly URL**: 키워드 중심의 슬러그(`/bmi`, `/loan`, `/saju`) 사용 중.
- [ ] **Breadcrumbs (UI)**: 현재 데이터상으로는 존재하나 UI상 시각적 Breadcrumb 컴포넌트 부재 -> 추가 예정.

## 3. 🖱️ 메타데이터 및 CTR 전략
- [x] **OG(Open Graph) 태그**: SNS 공유 시 제목/설명/이미지 최적화 노출 확인.
- [ ] **Title & Description 차별화**: 단순 나열이 아닌 '클릭 유도형(CTA)' 문구로 보완 필요.
- [x] **Hreflang 태그**: 영어/한국어 버전 간 상호 참조 설정 완료.

## 4. ⚡ 미디어 및 성능 최적화
- [ ] **차세대 이미지 포맷**: `public/` 내 이미지를 WebP로 전환 검토.
- [x] **HTTPS 보안**: Vercel SSL 인증서 적용 확인.
- [ ] **Lazy Loading**: `img` 태그에 `loading="lazy"` 속성 전수 점검.

## 5. 🗺️ 국제화 및 캐노니컬
- [x] **Canonical 태그**: 파라미터 중복 방지를 위한 원본 URL 명시 로직 작동 확인.
- [x] **Hreflang x-default**: 전 세계 사용자 대응을 위한 기본 언어 설정 완료.

---
## 🛠️ 기술적 수정 계획 (Technical Action Plan)
1. **Breadcrumb UI 컴포넌트 추가**: `src/components/Breadcrumbs.jsx` 생성 및 레이아웃 적용.
2. **이미지 로딩 최적화**: `loading="lazy"` 적용 및 WebP 포맷 우선 사용.
3. **CTA 강화**: `tools.js` 내 제목과 설명을 더 매력적인 문구로 다듬기.

---
## 💡 MASC 의견
- **PM**: "단순히 검색 결과에 나오는 것을 넘어, 실제 클릭률(CTR)을 높이기 위한 카피라이팅이 필요합니다."
- **Architect**: "Breadcrumb UI는 사용자의 체류 시간과 탐색 깊이를 늘리는 데 큰 도움이 됩니다. 즉시 도입합시다."
- **Security**: "사용자 경험 저해 없이 성능을 높이기 위해 이미지 최적화 시 품질 손실을 최소화하겠습니다."
