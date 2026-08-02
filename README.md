# foodsystem — 급식 자재 주문 · 거래처 관리 (MFS 클론)

급식 사업장의 자재 주문과 거래처·상품을 관리하는 웹앱. Express API + 정적 프런트엔드.

## 주요 기능

- 로그인 / 인증 — JWT 발급과 bcrypt 비밀번호 해시 (`pages/login.js`)
- 자재 주문 — 주문 생성과 품목 관리 (`pages/materialOrder.js`, `orders.json`·`order_items.json`)
- 상품 관리 — 카테고리 · 알레르기 정보 · 인증 정보까지 (`products.js`, `allergens.json`·`certifications.json`)
- 거래처 · 사업장 관리 — `business.js`·`stores.js`
- 공지사항 — `notices.js`
- 보고서 — `reports.js`
- 식단 수집 — `fetch_menus.js`로 식단을 받아 `extracted_menus.json`에 저장
- 목업 생성·열람 — `generate_mockups.js`, `pages/mockups.js`
- 공통 UI 부품 — 그리드 · 모달 · 토스트 (`js/components/`)

## 스택

Express · JWT · bcryptjs · CORS · JSON 파일 저장소
