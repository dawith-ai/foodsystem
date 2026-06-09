// server/db/seed.js - 초기 데이터 생성
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

function save(name, data) {
  fs.writeFileSync(path.join(dataDir, `${name}.json`), JSON.stringify(data, null, 2), 'utf-8');
  console.log(`✅ ${name}.json 생성 완료 (${data.length}건)`);
}

// 사용자
save('users', [
  { id: 1, user_id: 'admin', password: bcrypt.hashSync('1234', 10), user_name: '관리자', role: 'C001', business_code: '' },
  { id: 2, user_id: 'user01', password: bcrypt.hashSync('1234', 10), user_name: '이미한', role: 'C002', business_code: 'B20190716003' }
]);

// 고객사(발주처)
save('business', [
  { business_code: 'B20190716003', business_name: '미래푸드시스템', category: 'C001' },
  { business_code: 'B20190410065', business_name: '가락종합사회복지관', category: 'C002' },
  { business_code: 'B20190410008', business_name: '고등동다목적복지회관', category: 'C002' },
  { business_code: 'B20190410009', business_name: '고려정형외과의원', category: 'C002' },
  { business_code: 'B20190410013', business_name: '구리시종합사회복지관', category: 'C002' },
  { business_code: 'B20190410020', business_name: '구립용산노인전문요양원', category: 'C002' },
  { business_code: 'B20190410021', business_name: '구립용산장애인복지관', category: 'C002' },
  { business_code: 'B20190410027', business_name: '남산실버복지센터', category: 'C002' },
  { business_code: 'B20190410028', business_name: '노블케어스', category: 'C002' },
  { business_code: 'B20190410029', business_name: '노원1종합사회복지관', category: 'C002' },
  { business_code: 'B20190410034', business_name: '동대문노인종합복지관', category: 'C002' },
  { business_code: 'B20190410039', business_name: '두엄자리요양원', category: 'C002' },
  { business_code: 'B20190410041', business_name: '미사튼튼병원', category: 'C002' },
  { business_code: 'B20190410043', business_name: '바로선병원', category: 'C002' },
  { business_code: 'B20190410044', business_name: '방병원', category: 'C002' },
]);

// 공급업체(1상회)
save('stores', [
  { business_code: 'B20190406003', business_name: '(본)-명산농산' },
  { business_code: 'B20190406004', business_name: '(본)-명진후루츠' },
  { business_code: 'B20190406005', business_name: '(본)-배추상회(대연1136)' },
  { business_code: 'B20190406008', business_name: '(본)-선덕상사(주)' },
  { business_code: 'B20190406009', business_name: '(본)-아우홈동서울영업소' },
  { business_code: 'B20190406010', business_name: '(본)-원앤원유통(무)' },
  { business_code: 'B20190406014', business_name: '(본)-직구매' },
  { business_code: 'B20190406016', business_name: '(본)-창고-홍이상사' },
  { business_code: 'B20190406020', business_name: '(본)-창고포장-대흥푸드' },
  { business_code: 'B20190406021', business_name: '(본)-창고냉동-보아스유통' },
  { business_code: 'B20190406022', business_name: '(본)-창고포장-오뚝기' },
  { business_code: 'B20190406026', business_name: '(본)-창고냉장-보아스유통' },
  { business_code: 'B20190406027', business_name: '(본)-사무실포장 복지유니온(주)' },
  { business_code: 'B20190406028', business_name: '(본)-푸드머스' },
  { business_code: 'B20190406030', business_name: '(본)-현대그린푸드 경인물류센터' },
]);

// 카테고리
save('categories', [
  { sort_id: '1', sort_name: '공산품' },
  { sort_id: '2', sort_name: '농산물' },
  { sort_id: '3', sort_name: '수산물' },
  { sort_id: '4', sort_name: '축산물' },
  { sort_id: '5', sort_name: '유제품' },
  { sort_id: '6', sort_name: '냉동식품' },
]);

// 인증
save('certifications', [
  { certification_code: 'C001', certification_name: '유기농' },
  { certification_code: 'C002', certification_name: 'HACCP' },
  { certification_code: 'C003', certification_name: 'GAP' },
  { certification_code: 'C004', certification_name: '친환경' },
  { certification_code: 'C005', certification_name: '무항생제' },
]);

// 알레르기
save('allergens', [
  { code: 'A001', code_name: '난류' },
  { code: 'A002', code_name: '우유' },
  { code: 'A003', code_name: '메밀' },
  { code: 'A004', code_name: '땅콩' },
  { code: 'A005', code_name: '대두' },
  { code: 'A006', code_name: '밀' },
  { code: 'A007', code_name: '고등어' },
  { code: 'A008', code_name: '게' },
  { code: 'A009', code_name: '새우' },
  { code: 'A010', code_name: '돼지고기' },
  { code: 'A011', code_name: '복숭아' },
  { code: 'A012', code_name: '토마토' },
  { code: 'A013', code_name: '아황산류' },
  { code: 'A014', code_name: '호두' },
  { code: 'A015', code_name: '닭고기' },
  { code: 'A016', code_name: '쇠고기' },
  { code: 'A017', code_name: '오징어' },
  { code: 'A018', code_name: '조개류' },
]);

// 상품
save('products', [
  {
    seq: 1, product_code: 'P20201100139', product_name: '로지처럼박미정제', standard_name: '210g',
    unit_id_name: '개', sort_id: '1', origin: '국내산', maker: '(주)미래푸드시스템',
    unit_price: 1644, taxation_yn: 'N', lead_date: 1, full_lead_time: '06-09 16:00',
    full_lead_time2: '20260609', store_code: 'B20190406003',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 999,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: [], allergy_codes: ['A006']
  },
  {
    seq: 2, product_code: 'P20240800006', product_name: '[빅기]1파드밀비', standard_name: '평점50-80g이상',
    unit_id_name: '봉', sort_id: '2', origin: '국내산', maker: '(본)-명산농산',
    unit_price: 19774, taxation_yn: 'N', lead_date: 1, full_lead_time: '06-09 15:00',
    full_lead_time2: '20260609', store_code: 'B20190406003',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 999,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: [], allergy_codes: []
  },
  {
    seq: 3, product_code: 'P20241100170', product_name: '레생생리드도태씸(식비기한)', standard_name: '2kg',
    unit_id_name: '봉', sort_id: '2', origin: '국내산', maker: '(본)-명산농산',
    unit_price: 8944, taxation_yn: 'N', lead_date: 1, full_lead_time: '06-09 15:00',
    full_lead_time2: '20260609', store_code: 'B20190406003',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 999,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: [], allergy_codes: []
  },
  {
    seq: 4, product_code: 'P20190406001', product_name: '뚝배기(물복진)', standard_name: '1개',
    unit_id_name: '개', sort_id: '1', origin: '국내산', maker: '(본)-선덕상사(주)',
    unit_price: 22230, taxation_yn: 'Y', lead_date: 2, full_lead_time: '06-09 15:00',
    full_lead_time2: '20260609', store_code: 'B20190406008',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 999,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: ['C002'], allergy_codes: []
  },
  {
    seq: 5, product_code: 'P20250700041', product_name: '살충방비씹기한(26.06.25)', standard_name: '320g',
    unit_id_name: '캔', sort_id: '1', origin: '국내산', maker: '(주)성경식품',
    unit_price: 13690, taxation_yn: 'N', lead_date: 1, full_lead_time: '06-09 15:00',
    full_lead_time2: '20260609', store_code: 'B20190406009',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 999,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: [], allergy_codes: []
  },
  {
    seq: 6, product_code: 'P20250700042', product_name: '고추장비밀방식비기한(26.07.28)', standard_name: '320g',
    unit_id_name: '캔', sort_id: '1', origin: '국내산', maker: '(주)성경식품',
    unit_price: 414, taxation_yn: 'N', lead_date: 1, full_lead_time: '06-09 15:00',
    full_lead_time2: '20260609', store_code: 'B20190406009',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 999,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: [], allergy_codes: ['A005']
  },
  {
    seq: 7, product_code: 'P20251200119', product_name: '성년기름', standard_name: '350ml',
    unit_id_name: '병', sort_id: '1', origin: '국내산', maker: '(주)CJ제일제당',
    unit_price: 12580, taxation_yn: 'Y', lead_date: 1, full_lead_time: '06-09 15:00',
    full_lead_time2: '20260609', store_code: 'B20190406014',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 999,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: [], allergy_codes: []
  },
  {
    seq: 8, product_code: 'P20260200026', product_name: '구구바시스토마스', standard_name: '2kg(200g*10)',
    unit_id_name: '박스', sort_id: '1', origin: '국내산', maker: '(주)풀무원',
    unit_price: 8543, taxation_yn: 'N', lead_date: 1, full_lead_time: '06-09 16:00',
    full_lead_time2: '20260609', store_code: 'B20190406016',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 999,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: ['C001', 'C002'], allergy_codes: ['A001', 'A006']
  },
  {
    seq: 9, product_code: 'P20260200033', product_name: '데미글라스소스(26.09.1.)', standard_name: '3kg',
    unit_id_name: '박스', sort_id: '1', origin: '수입산', maker: '(주)오뚝기',
    unit_price: 2966, taxation_yn: 'N', lead_date: 2, full_lead_time: '06-09 15:00',
    full_lead_time2: '20260609', store_code: 'B20190406022',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 999,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: [], allergy_codes: ['A001', 'A002', 'A006']
  },
  {
    seq: 10, product_code: 'P20260200034', product_name: '조짓지흥속', standard_name: '1kg',
    unit_id_name: '봉', sort_id: '4', origin: '국내산', maker: '(주)대두',
    unit_price: 8255, taxation_yn: 'N', lead_date: 1, full_lead_time: '06-09 16:00',
    full_lead_time2: '20260609', store_code: 'B20190406028',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 999,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: [], allergy_codes: []
  },
  {
    seq: 11, product_code: 'P20260200035', product_name: '로기김치담금(봉초)', standard_name: '1kg',
    unit_id_name: '봉', sort_id: '2', origin: '국내산', maker: '(본)-명산농산',
    unit_price: 8214, taxation_yn: 'N', lead_date: 1, full_lead_time: '06-09 15:00',
    full_lead_time2: '20260609', store_code: 'B20190406003',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 999,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: [], allergy_codes: []
  },
  {
    seq: 12, product_code: 'P20190406010', product_name: '삼겹살(냉장)', standard_name: '1kg',
    unit_id_name: 'kg', sort_id: '4', origin: '국내산', maker: '(주)선진',
    unit_price: 22000, taxation_yn: 'N', lead_date: 1, full_lead_time: '06-09 15:00',
    full_lead_time2: '20260609', store_code: 'B20190406021',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 99,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: ['C005'], allergy_codes: ['A010']
  },
  {
    seq: 13, product_code: 'P20190406011', product_name: '닭가슴살(냉동)', standard_name: '1kg',
    unit_id_name: 'kg', sort_id: '4', origin: '국내산', maker: '(주)하림',
    unit_price: 8500, taxation_yn: 'N', lead_date: 1, full_lead_time: '06-09 15:00',
    full_lead_time2: '20260609', store_code: 'B20190406021',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 99,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: [], allergy_codes: ['A015']
  },
  {
    seq: 14, product_code: 'P20190406012', product_name: '고등어(손질)', standard_name: '1마리',
    unit_id_name: '마리', sort_id: '3', origin: '국내산', maker: '(주)동원',
    unit_price: 3800, taxation_yn: 'N', lead_date: 1, full_lead_time: '06-09 16:00',
    full_lead_time2: '20260609', store_code: 'B20190406030',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 99,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: [], allergy_codes: ['A007']
  },
  {
    seq: 15, product_code: 'P20190406013', product_name: '달걀(특란)', standard_name: '30구',
    unit_id_name: '판', sort_id: '5', origin: '국내산', maker: '(주)풀무원',
    unit_price: 9000, taxation_yn: 'N', lead_date: 1, full_lead_time: '06-09 14:00',
    full_lead_time2: '20260609', store_code: 'B20190406021',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 99,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: ['C004'], allergy_codes: ['A001']
  },
  {
    seq: 16, product_code: 'P20190406014', product_name: '우유(흰우유)', standard_name: '1L',
    unit_id_name: '개', sort_id: '5', origin: '국내산', maker: '(주)서울우유',
    unit_price: 2800, taxation_yn: 'N', lead_date: 1, full_lead_time: '06-09 14:00',
    full_lead_time2: '20260609', store_code: 'B20190406028',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 999,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: [], allergy_codes: ['A002']
  },
  {
    seq: 17, product_code: 'P20190406015', product_name: '두부(부침용)', standard_name: '300g',
    unit_id_name: '모', sort_id: '1', origin: '국내산', maker: '(주)풀무원',
    unit_price: 1900, taxation_yn: 'N', lead_date: 1, full_lead_time: '06-09 15:00',
    full_lead_time2: '20260609', store_code: 'B20190406009',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 999,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: ['C001'], allergy_codes: ['A005']
  },
  {
    seq: 18, product_code: 'P20190406016', product_name: '시금치(국내산)', standard_name: '500g',
    unit_id_name: '봉', sort_id: '2', origin: '국내산', maker: '(본)-명산농산',
    unit_price: 3500, taxation_yn: 'N', lead_date: 1, full_lead_time: '06-09 15:00',
    full_lead_time2: '20260609', store_code: 'B20190406003',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 999,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: ['C004'], allergy_codes: []
  },
  {
    seq: 19, product_code: 'P20190406017', product_name: '당근(세척)', standard_name: '1kg',
    unit_id_name: '봉', sort_id: '2', origin: '국내산', maker: '(본)-명산농산',
    unit_price: 2800, taxation_yn: 'N', lead_date: 1, full_lead_time: '06-09 15:00',
    full_lead_time2: '20260609', store_code: 'B20190406003',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 999,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: [], allergy_codes: []
  },
  {
    seq: 20, product_code: 'P20190406018', product_name: '양파(일반)', standard_name: '1kg',
    unit_id_name: '봉', sort_id: '2', origin: '국내산', maker: '(본)-명산농산',
    unit_price: 2500, taxation_yn: 'N', lead_date: 1, full_lead_time: '06-09 15:00',
    full_lead_time2: '20260609', store_code: 'B20190406003',
    show_yn: 'Y', forbid_order_yn: 'N', minimum_order_amount: 1, maximum_order_amount: 999,
    special_unit_price_yn: 'N', bargain_no: null, specialize_code: null,
    image_url: null, certification_codes: [], allergy_codes: []
  },
]);

// 주문 헤더
save('orders', [
  {
    order_id: 'ORD20260609001', order_name: '2026-06-18 주문',
    business_code: 'B20190716003', housing_date: '2026-06-18',
    order_date: '2026-06-09', status: 'active', remark: ''
  }
]);

// 주문 상세
save('order_items', [
  {
    id: 1, order_id: 'ORD20260609001', product_code: 'P20201100139',
    product_name: '풋나물(일사)', standard_name: '/', unit_id_name: '박스',
    order_count: 7, unit_price: 1644, add_tax: 0, total_price: 11508,
    status: '주문완료', remark1: '', report_yn: 'N', bargain_no: null,
    lead_time: '06-09 16:00', store: '비사례'
  },
  {
    id: 2, order_id: 'ORD20260609001', product_code: 'P20240800006',
    product_name: '들깨가루(밀레)', standard_name: '국내산/1kg/들깨가루/한번화볶기/',
    unit_id_name: '봉', order_count: 3, unit_price: 19774, add_tax: 0, total_price: 59322,
    status: '주문완료', remark1: '', report_yn: 'N', bargain_no: null,
    lead_time: '06-09 15:00', store: '비사례'
  },
  {
    id: 3, order_id: 'ORD20260609001', product_code: 'P20241100170',
    product_name: '거친통밀가루(강원농)', standard_name: '국내산 / 1kg / 통밀 /',
    unit_id_name: '봉', order_count: 1, unit_price: 8944, add_tax: 0, total_price: 8944,
    status: '주문완료', remark1: '', report_yn: 'N', bargain_no: null,
    lead_time: '06-09 15:00', store: '비사례'
  },
  {
    id: 4, order_id: 'ORD20260609001', product_code: 'P20190406001',
    product_name: '뚝배기(물복진)', standard_name: '국내산 / 1개 / 한번화보기 / 한번화볶기',
    unit_id_name: '개', order_count: 1, unit_price: 22230, add_tax: 0, total_price: 22230,
    status: '마감', remark1: '', report_yn: 'N', bargain_no: null,
    lead_time: '06-09 15:00', store: '비사례'
  },
  {
    id: 5, order_id: 'ORD20260609001', product_code: 'P20250700041',
    product_name: '표고버섯(상)', standard_name: '/',
    unit_id_name: '봉', order_count: 3, unit_price: 13690, add_tax: 0, total_price: 41070,
    status: '주문완료', remark1: '', report_yn: 'N', bargain_no: null,
    lead_time: '06-09 15:00', store: '비사례'
  },
  {
    id: 6, order_id: 'ORD20260609001', product_code: 'P20250700042',
    product_name: '팽이버섯', standard_name: '/',
    unit_id_name: '봉', order_count: 40, unit_price: 414, add_tax: 0, total_price: 16560,
    status: '주문완료', remark1: '', report_yn: 'N', bargain_no: null,
    lead_time: '06-09 15:00', store: '비사례'
  },
  {
    id: 7, order_id: 'ORD20260609001', product_code: 'P20251200119',
    product_name: '스타버섯(수준.스타크림)', standard_name: '/',
    unit_id_name: '박스', order_count: 2, unit_price: 12580, add_tax: 0, total_price: 25160,
    status: '주문완료', remark1: '', report_yn: 'N', bargain_no: null,
    lead_time: '06-09 15:00', store: '비사례'
  },
  {
    id: 8, order_id: 'ORD20260609001', product_code: 'P20260200026',
    product_name: '결레소속', standard_name: '국내산/1kg/ 감자 / 전분NPR',
    unit_id_name: '봉', order_count: 1, unit_price: 8543, add_tax: 854, total_price: 18794,
    status: '주문완료', remark1: '', report_yn: 'N', bargain_no: null,
    lead_time: '06-09 16:00', store: '비사례'
  },
  {
    id: 9, order_id: 'ORD20260609001', product_code: 'P20260200033',
    product_name: '판자주제비', standard_name: '/',
    unit_id_name: '봉', order_count: 5, unit_price: 2966, add_tax: 296, total_price: 16310,
    status: '마감', remark1: '', report_yn: 'N', bargain_no: null,
    lead_time: '06-09 15:00', store: '비사례'
  },
  {
    id: 10, order_id: 'ORD20260609001', product_code: 'P20260200034',
    product_name: '조짓지흥속', standard_name: '/',
    unit_id_name: '봉', order_count: 10, unit_price: 8255, add_tax: 0, total_price: 82550,
    status: '마감', remark1: '', report_yn: 'N', bargain_no: null,
    lead_time: '06-09 16:00', store: '비사례'
  },
  {
    id: 11, order_id: 'ORD20260609001', product_code: 'P20260200035',
    product_name: '로기김치담금(봉초)', standard_name: '/',
    unit_id_name: '봉', order_count: 3, unit_price: 8214, add_tax: 0, total_price: 24642,
    status: '마감', remark1: '', report_yn: 'N', bargain_no: null,
    lead_time: '06-09 15:00', store: '비사례'
  },
]);

// 공지사항
save('notices', [
  { id: 1, title: '2026년 6월 식자재 공급 안내', content: '안녕하세요. 미래푸드시스템입니다.\n6월 식자재 공급 관련 안내드립니다.', author: '관리자', created_at: '2026-06-01', views: 45 },
  { id: 2, title: '리드타임 변경 안내 (6월 15일부터)', content: '일부 상품의 리드타임이 변경됩니다.', author: '관리자', created_at: '2026-06-05', views: 32 },
  { id: 3, title: '시스템 점검 안내 (6월 12일 새벽)', content: '시스템 점검이 있습니다.', author: '관리자', created_at: '2026-06-08', views: 18 },
]);

console.log('\n✅ 모든 시드 데이터 생성 완료!');
