const fs = require('fs');

const menus = JSON.parse(fs.readFileSync('extracted_menus.json', 'utf8'));

// Helper to calculate column widths
function getWidth(total) {
  return Math.floor(100 / total) + '%';
}

const mapCols = (cols) => {
  if (!cols || cols.length === 0) return '[]';
  const width = getWidth(Math.min(cols.length, 10)); // max 10 cols for display width
  const mapped = cols.map((c, i) => `{ key: 'col${i}', label: '${c}', width: '${width}' }`);
  // limit to 10 columns for aesthetic reasons in the mockup, unless small
  return '[\n    ' + mapped.slice(0, 12).join(',\n    ') + '\n  ]';
};

const getRand = (arr) => arr[Math.floor(Math.random() * arr.length)];
const rndRange = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Generate 15 rows
const genData = (menuKey) => {
  let rows = [];
  const suppliers = ['제일농산', '바다수산', '행복유통', '청과물센터', '한우마을'];
  const customers = ['미래중학교', '행복고등학교', '푸른병원', '스타기업 구내식당', 'A급식소'];
  const prods = ['친환경 감자 10kg', '냉동오징어 5kg', '한우 국거리 1등급', '국내산 양파 1망', '배추 10kg', '무농약 당근'];
  const statuses = ['주문완료', '발주대기', '발주완료', '승인', '마감'];

  for(let i=0; i<15; i++) {
    let r = {};
    for(let j=0; j<12; j++) {
      if(menuKey === 'printManagement') {
        if(j===0) r[`col${j}`] = i+1;
        else if(j===1) r[`col${j}`] = `2026-06-${String(rndRange(1,30)).padStart(2,'0')}`;
        else if(j===2) r[`col${j}`] = getRand(customers);
        else if(j===3) r[`col${j}`] = getRand(['중식발주', '오전발주', '오후추가', '특식']);
        else if(j===4) r[`col${j}`] = '식자재주문';
        else if(j===5) r[`col${j}`] = (rndRange(50, 300) * 10000).toLocaleString();
      } else {
        r[`col${j}`] = `데이터${i+1}-${j}`;
        if(j===0) r[`col${j}`] = i+1;
        if(Math.random() > 0.5) {
          if(j%2 === 0) r[`col${j}`] = getRand(customers);
          else r[`col${j}`] = getRand(prods);
        } else {
          if(j%2 === 0) r[`col${j}`] = getRand(suppliers);
          else r[`col${j}`] = (rndRange(1, 100) * 1000).toLocaleString();
        }
      }
    }
    rows.push(r);
  }
  return JSON.stringify(rows);
};

const templates = {
  program: `const renderProgram = createMockupPage(
  '기초등록 / 프로그램관리', 'fa-cogs', '시스템 메뉴 및 프로그램 권한을 관리합니다.',
  [ { label: '메뉴명', type: 'text' }, { label: '사용여부', type: 'select', options: ['전체', '사용', '미사용'] } ],
  [ { label: '프로그램 추가', icon: 'fa-plus', class: 'btn-primary' }, { label: '설정 저장', icon: 'fa-save', class: 'btn-success' } ],
  ${mapCols(menus.program)},
  ${genData('program')}
);`,

  productsCust: `const renderProductsCust = createMockupPage(
  '기초등록 / 상품조회', 'fa-search', '등록된 모든 상품의 단가 및 재고를 조회합니다.',
  [ { label: '카테고리', type: 'select', options: ['전체', '농산물', '수산물', '공산품'] }, { label: '상품명', type: 'text' } ],
  [ { label: '신규 상품 등록', icon: 'fa-plus', class: 'btn-primary' }, { label: '선택 삭제', icon: 'fa-trash', class: 'btn-danger' }, { label: '엑셀 다운로드', icon: 'fa-file-excel', class: 'btn-success' } ],
  ${mapCols(menus.productsCust)},
  ${genData('productsCust')}
);`,

  materialOrderMDS: `const renderMaterialOrderMDS = createMockupPage(
  '업무처리 / 미단식 자동발주', 'fa-magic', '주문 내역을 바탕으로 공급처별 자동 발주서를 생성합니다.',
  [ { label: '발주요청일', type: 'date' }, { label: '공급사', type: 'select', options: ['전체', '제일농산', '바다수산'] } ],
  [ { label: '발주서 자동생성', icon: 'fa-bolt', class: 'btn-warning' }, { label: '공급사 전송', icon: 'fa-paper-plane', class: 'btn-success' } ],
  ${mapCols(menus.materialOrderMDS)},
  ${genData('materialOrderMDS')}
);`,

  materialOrderAuto: `const renderMaterialOrderAuto = createMockupPage(
  '업무처리 / 식단식수 자동발주', 'fa-magic', '입력된 식단표 및 예상 식수 인원을 기준으로 소요량을 계산하여 자동 발주합니다.',
  [ { label: '식단일자', type: 'date' }, { label: '고객사', type: 'select', options: ['전체', '미래중학교', '행복푸드(구내식당)'] } ],
  [ { label: '자동발주 계산', icon: 'fa-calculator', class: 'btn-warning' }, { label: '발주 확정', icon: 'fa-check', class: 'btn-success' } ],
  ${mapCols(menus.materialOrderAuto)},
  ${genData('materialOrderAuto')}
);`,

  holidayDispatch: `const renderHolidayDispatch = createMockupPage(
  '업무처리 / 휴일 배송 신청', 'fa-calendar-alt', '공휴일 및 주말 배송 예외 건을 처리합니다.',
  [ { label: '배송요청일', type: 'date' }, { label: '승인상태', type: 'select', options: ['전체', '신청', '승인', '반려'] } ],
  [ { label: '승인 처리', icon: 'fa-check', class: 'btn-success' }, { label: '반려 처리', icon: 'fa-times', class: 'btn-danger' } ],
  ${mapCols(menus.holidayDispatch)},
  ${genData('holidayDispatch')}
);`,

  menus: `const renderMenus = createMockupPage(
  '업무처리 / 식단표메뉴관리', 'fa-list-alt', '식단표에 구성될 개별 요리(메뉴)의 레시피 및 소요량을 관리합니다.',
  [ { label: '메뉴분류', type: 'select', options: ['전체', '밥류', '국/탕류', '반찬류'] }, { label: '메뉴명', type: 'text' } ],
  [ { label: '메뉴 등록', icon: 'fa-plus', class: 'btn-primary' }, { label: '레시피 수정', icon: 'fa-edit', class: 'btn-info' } ],
  ${mapCols(menus.menus)},
  ${genData('menus')}
);`,

  carte: `const renderCarte = createMockupPage(
  '업무처리 / 식단표관리', 'fa-calendar-check', '일자별 식단표를 작성하고 배포합니다.',
  [ { label: '조회월', type: 'month' }, { label: '고객사', type: 'select', options: ['전체', '공통식단', 'A고객사'] } ],
  [ { label: '식단 등록', icon: 'fa-plus', class: 'btn-primary' }, { label: '주간 복사', icon: 'fa-copy', class: 'btn-info' } ],
  ${mapCols(menus.carte)},
  ${genData('carte')}
);`,

  productCert: `const renderProductCert = createMockupPage(
  '업무처리 / 증명서 및 이력조회', 'fa-certificate', '축산물 도축증명서, 등급판정서 등 상품 이력 서류를 조회합니다.',
  [ { label: '조회기간', type: 'date' }, { label: '상품명/이력번호', type: 'text' } ],
  [ { label: '증명서 다운로드(PDF)', icon: 'fa-download', class: 'btn-success' } ],
  ${mapCols(menus.productCert)},
  ${genData('productCert')}
);`,

  printManagement: `const renderPrintManagement = createMockupPage(
  '보고서/현황 / 출력관리', 'fa-print', '거래명세서, 발주서, 견적서 등을 대량으로 인쇄합니다.',
  [ { label: '출력구분', type: 'select', options: ['거래명세서', '발주서', '월마감장'] }, { label: '일자', type: 'date' } ],
  [ { label: '선택 항목 명세서 인쇄', icon: 'fa-print', class: 'btn-primary', action: 'print' }, { label: '선택 취소', icon: 'fa-ban', class: 'btn-outline' } ],
  ${mapCols(menus.printManagement)},
  ${genData('printManagement')}
);`,

  custOrderList: `const renderCustOrderList = createMockupPage(
  '보고서/현황 / 주문내역', 'fa-file-invoice', '고객사의 일자별 상세 주문 내역을 조회합니다.',
  [ { label: '주문일자', type: 'date' }, { label: '고객사', type: 'text' } ],
  [ { label: '엑셀 다운로드', icon: 'fa-file-excel', class: 'btn-success' } ],
  ${mapCols(menus.custOrderList)},
  ${genData('custOrderList')}
);`,

  custStatement: `const renderCustStatement = createMockupPage(
  '보고서/현황 / 마감내역', 'fa-clipboard-check', '고객사별 월간 청구액 및 마감 데이터를 확인합니다.',
  [ { label: '마감월', type: 'month' } ],
  [ { label: '월 마감 확정', icon: 'fa-check-circle', class: 'btn-danger' }, { label: '내역서 전송', icon: 'fa-paper-plane', class: 'btn-info' } ],
  ${mapCols(menus.custStatement)},
  ${genData('custStatement')}
);`,

  taxPrintHistory: `const renderTaxPrintHistory = createMockupPage(
  '보고서/현황 / 고객 결제 관리', 'fa-credit-card', '고객사의 결제 예정 금액 및 세금계산서 발행 내역을 관리합니다.',
  [ { label: '발행월', type: 'month' }, { label: '계산서상태', type: 'select', options: ['전체', '발행', '미발행'] } ],
  [ { label: '국세청 전송(전자세금계산서)', icon: 'fa-file-invoice-dollar', class: 'btn-primary' } ],
  ${mapCols(menus.taxPrintHistory)},
  ${genData('taxPrintHistory')}
);`,

  payment: `const renderPayment = createMockupPage(
  '보고서/현황 / 결제내역', 'fa-receipt', '시스템상 이루어진 온라인 결제 및 무통장 입금 내역입니다.',
  [ { label: '결제일', type: 'date' }, { label: '결제수단', type: 'select', options: ['전체', '신용카드', '무통장입금'] } ],
  [ { label: '엑셀 다운로드', icon: 'fa-file-excel', class: 'btn-success' } ],
  ${mapCols(menus.payment)},
  ${genData('payment')}
);`
};

let jsContent = `// public/js/pages/mockups.js

// 인쇄 미리보기 모달 템플릿
function showPrintPreviewModal(items) {
  if(!items || items.length === 0) {
    if(window.Toast) Toast.warning("인쇄할 항목을 하나 이상 선택해주세요.");
    else alert("인쇄할 항목을 하나 이상 선택해주세요.");
    return;
  }
  const rowsHtml = items.map((item, idx) => \`
    <tr style="border-bottom: 1px solid #ddd;">
      <td style="padding: 8px;">\${idx+1}</td>
      <td style="padding: 8px;">\${item.col1 || '-'}</td>
      <td style="padding: 8px;">\${item.col2 || '-'}</td>
      <td style="padding: 8px;">\${item.col3 || '-'}</td>
      <td style="padding: 8px; text-align:right;">\${item.col5 || '0'} 원</td>
    </tr>
  \`).join('');

  const modalHtml = \`
    <div id="printModal" style="position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(0,0,0,0.5); z-index:9999; display:flex; align-items:center; justify-content:center;">
      <div style="background:#fff; width: 600px; max-height:80vh; border-radius:8px; display:flex; flex-direction:column; box-shadow:0 4px 12px rgba(0,0,0,0.15);">
        <div style="padding:16px; border-bottom:1px solid #eee; display:flex; justify-content:space-between; align-items:center;">
          <h3 style="margin:0; font-size:18px;"><i class="fas fa-print"></i> 거래명세서 인쇄 미리보기</h3>
          <button onclick="document.getElementById('printModal').remove()" style="background:none; border:none; font-size:20px; cursor:pointer;">&times;</button>
        </div>
        <div style="padding:24px; overflow:auto; flex:1;">
          <h2 style="text-align:center; margin-bottom:20px;">거 래 명 세 서</h2>
          <table style="width:100%; border-collapse:collapse; text-align:left; font-size:13px;">
            <thead>
              <tr style="background:#f9f9f9; border-bottom:2px solid #ccc;">
                <th style="padding:8px;">No</th>
                <th style="padding:8px;">발행일</th>
                <th style="padding:8px;">고객사명</th>
                <th style="padding:8px;">주문명</th>
                <th style="padding:8px; text-align:right;">합계금액</th>
              </tr>
            </thead>
            <tbody>
              \${rowsHtml}
            </tbody>
          </table>
        </div>
        <div style="padding:16px; border-top:1px solid #eee; text-align:right;">
          <button onclick="document.getElementById('printModal').remove()" class="btn btn-outline">취소</button>
          <button onclick="alert('인쇄가 스풀러로 전송되었습니다.'); document.getElementById('printModal').remove();" class="btn btn-primary" style="margin-left:8px;"><i class="fas fa-print"></i> 실제 인쇄</button>
        </div>
      </div>
    </div>
  \`;
  document.body.insertAdjacentHTML('beforeend', modalHtml);
}


// 헬퍼: 일반적인 그리드 화면 템플릿 생성
function createMockupPage(title, icon, desc, filters, actions, columns, mockData) {
  return function(contentArea) {
    // 액션 버튼바 HTML 생성
    const actionButtons = actions && actions.length > 0 ? \`
      <div class="page-actions" style="margin-bottom: 1rem; display: flex; gap: 8px; justify-content: flex-end;">
        \${actions.map((a, i) => \`
          <button class="btn \${a.class}" id="mockup-btn-\${i}">
            \${a.icon ? \`<i class="fas \${a.icon}"></i> \` : ''}\${a.label}
          </button>
        \`).join('')}
      </div>
    \` : '';

    contentArea.innerHTML = \`
      <div class="page-title-bar">
        <div class="page-title-icon"><i class="fas \${icon}"></i></div>
        <div class="page-title-text">
          <h2>\${title}</h2>
          <p>\${desc}</p>
        </div>
      </div>
      <div class="generic-page" style="padding: 1rem; display: flex; flex-direction: column; gap: 1rem; height: calc(100vh - 140px);">
        
        \${actionButtons}

        <div class="card">
          <div class="card-body" style="display: flex; gap: 1rem; align-items: center; flex-wrap: wrap;">
            \${filters.map(f => \`
              <div class="form-group" style="margin-bottom:0;">
                <label style="font-weight: bold; margin-right: 0.5rem; font-size: 0.9rem;">\${f.label}</label>
                \${f.type === 'select' ? 
                  \`<select class="input-field" style="width: 150px;">
                    \${f.options.map(o => \`<option>\${o}</option>\`).join('')}
                  </select>\` : 
                  \`<input type="\${f.type}" class="input-field" placeholder="\${f.placeholder || ''}" style="width: 150px;">\`
                }
              </div>
            \`).join('')}
            <button class="btn btn-outline" style="margin-left: auto;"><i class="fas fa-search"></i> 조회</button>
          </div>
        </div>
        <div class="card" style="flex: 1; display: flex; flex-direction: column; overflow: hidden;">
          <div class="card-body" style="padding: 0; flex: 1; overflow: auto; display: flex;">
            <div id="mockupGrid" style="flex: 1;"></div>
          </div>
        </div>
      </div>
    \`;

    // 그리드 렌더링
    const gridContainer = contentArea.querySelector('#mockupGrid');
    const gridInstance = new DataGrid(gridContainer, { 
      columns: columns.map(c => ({ field: c.key, title: c.label, width: c.width })), 
      data: mockData, 
      selectable: true 
    });

    // 액션 버튼 이벤트 바인딩
    if (actions && actions.length > 0) {
      actions.forEach((a, i) => {
        const btn = contentArea.querySelector(\`#mockup-btn-\${i}\`);
        if(btn) {
          btn.addEventListener('click', () => {
            if(a.action === 'print') {
              const selected = gridInstance.getSelected();
              showPrintPreviewModal(selected);
            } else {
              if(window.Toast) Toast.success(\`[\${a.label}] 작업이 완료되었습니다. (목업)\`);
              else alert(\`[\${a.label}] 작업 완료\`);
            }
          });
        }
      });
    }
  }
}

`;

for (const key of Object.keys(templates)) {
  jsContent += templates[key] + '\n\n';
}

// Add board
jsContent += `
const renderBoardNotice = createMockupPage(
  '게시판 / 공지사항', 'fa-bullhorn', '본사에서 고객사로 전달하는 중요 공지사항입니다.',
  [ { label: '검색어', type: 'text', placeholder: '제목 또는 내용' } ],
  [ { label: '공지 등록', icon: 'fa-pen', class: 'btn-primary' } ],
  [
    { key: 'no', label: '번호', width: '10%' },
    { key: 'title', label: '제목', width: '50%' },
    { key: 'writer', label: '작성자', width: '15%' },
    { key: 'date', label: '작성일', width: '15%' },
    { key: 'views', label: '조회', width: '10%' }
  ],
  [
    { no: '2', title: '[필독] 하계 휴가기간 배송 일정 안내', writer: '관리자', date: '2026-06-08', views: '152' },
    { no: '1', title: '신규 친환경 농산물 입점 안내', writer: '관리자', date: '2026-06-01', views: '320' }
  ]
);

const renderBoardFaq = createMockupPage(
  '게시판 / FAQ', 'fa-question-circle', '자주 묻는 질문과 답변 모음입니다.',
  [ { label: '검색어', type: 'text' } ],
  [ { label: '질문 등록', icon: 'fa-plus', class: 'btn-primary' } ],
  [
    { key: 'cat', label: '분류', width: '15%' },
    { key: 'q', label: '질문내용', width: '65%' },
    { key: 'date', label: '작성일', width: '20%' }
  ],
  [
    { cat: '주문/결제', q: '당일 추가 주문은 몇 시까지 가능한가요?', date: '2026-01-01' },
    { cat: '배송/반품', q: '상품이 불량일 경우 반품 절차는 어떻게 되나요?', date: '2026-01-01' }
  ]
);

const renderBoardData = createMockupPage(
  '게시판 / 자료실', 'fa-folder-open', '고객사를 위한 각종 문서 및 자료 다운로드 공간입니다.',
  [ { label: '검색어', type: 'text' } ],
  [ { label: '자료 업로드', icon: 'fa-upload', class: 'btn-primary' } ],
  [
    { key: 'no', label: '번호', width: '10%' },
    { key: 'title', label: '자료명', width: '50%' },
    { key: 'size', label: '파일크기', width: '15%' },
    { key: 'date', label: '등록일', width: '15%' },
    { key: 'down', label: '다운로드수', width: '10%' }
  ],
  [
    { no: '1', title: '2026년 상반기 단가변동 조견표.xlsx', size: '1.2MB', date: '2026-05-30', down: '45' },
    { no: '2', title: '미래푸드시스템 사업자등록증 및 통장사본.zip', size: '3.5MB', date: '2026-01-10', down: '120' }
  ]
);
`;

fs.writeFileSync('public/js/pages/mockups.js', jsContent);
console.log('mockups.js generated!');
