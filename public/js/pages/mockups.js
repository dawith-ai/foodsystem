// public/js/pages/mockups.js

// 인쇄 미리보기 모달 템플릿
function showPrintPreviewModal(items) {
  if(!items || items.length === 0) {
    if(window.Toast) Toast.warning("인쇄할 항목을 하나 이상 선택해주세요.");
    else alert("인쇄할 항목을 하나 이상 선택해주세요.");
    return;
  }
  const rowsHtml = items.map((item, idx) => `
    <tr style="border-bottom: 1px solid #ddd;">
      <td style="padding: 8px;">${idx+1}</td>
      <td style="padding: 8px;">${item.col1 || '-'}</td>
      <td style="padding: 8px;">${item.col2 || '-'}</td>
      <td style="padding: 8px;">${item.col3 || '-'}</td>
      <td style="padding: 8px; text-align:right;">${item.col5 || '0'} 원</td>
    </tr>
  `).join('');

  const modalHtml = `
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
              ${rowsHtml}
            </tbody>
          </table>
        </div>
        <div style="padding:16px; border-top:1px solid #eee; text-align:right;">
          <button onclick="document.getElementById('printModal').remove()" class="btn btn-outline">취소</button>
          <button onclick="alert('인쇄가 스풀러로 전송되었습니다.'); document.getElementById('printModal').remove();" class="btn btn-primary" style="margin-left:8px;"><i class="fas fa-print"></i> 실제 인쇄</button>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHtml);
}


// 헬퍼: 일반적인 그리드 화면 템플릿 생성
function createMockupPage(title, icon, desc, filters, actions, columns, mockData) {
  return function(contentArea) {
    // 액션 버튼바 HTML 생성
    const actionButtons = actions && actions.length > 0 ? `
      <div class="page-actions" style="margin-bottom: 1rem; display: flex; gap: 8px; justify-content: flex-end;">
        ${actions.map((a, i) => `
          <button class="btn ${a.class}" id="mockup-btn-${i}">
            ${a.icon ? `<i class="fas ${a.icon}"></i> ` : ''}${a.label}
          </button>
        `).join('')}
      </div>
    ` : '';

    contentArea.innerHTML = `
      <div class="page-title-bar">
        <div class="page-title-icon"><i class="fas ${icon}"></i></div>
        <div class="page-title-text">
          <h2>${title}</h2>
          <p>${desc}</p>
        </div>
      </div>
      <div class="generic-page" style="padding: 1rem; display: flex; flex-direction: column; gap: 1rem; height: calc(100vh - 140px);">
        
        ${actionButtons}

        <div class="card">
          <div class="card-body" style="display: flex; gap: 1rem; align-items: center; flex-wrap: wrap;">
            ${filters.map(f => `
              <div class="form-group" style="margin-bottom:0;">
                <label style="font-weight: bold; margin-right: 0.5rem; font-size: 0.9rem;">${f.label}</label>
                ${f.type === 'select' ? 
                  `<select class="input-field" style="width: 150px;">
                    ${f.options.map(o => `<option>${o}</option>`).join('')}
                  </select>` : 
                  `<input type="${f.type}" class="input-field" placeholder="${f.placeholder || ''}" style="width: 150px;">`
                }
              </div>
            `).join('')}
            <button class="btn btn-outline" style="margin-left: auto;"><i class="fas fa-search"></i> 조회</button>
          </div>
        </div>
        <div class="card" style="flex: 1; display: flex; flex-direction: column; overflow: hidden;">
          <div class="card-body" style="padding: 0; flex: 1; overflow: auto; display: flex;">
            <div id="mockupGrid" style="flex: 1;"></div>
          </div>
        </div>
      </div>
    `;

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
        const btn = contentArea.querySelector(`#mockup-btn-${i}`);
        if(btn) {
          btn.addEventListener('click', () => {
            if(a.action === 'print') {
              const selected = gridInstance.getSelected();
              showPrintPreviewModal(selected);
            } else {
              if(window.Toast) Toast.success(`[${a.label}] 작업이 완료되었습니다. (목업)`);
              else alert(`[${a.label}] 작업 완료`);
            }
          });
        }
      });
    }
  }
}

const renderProgram = createMockupPage(
  '기초등록 / 프로그램관리', 'fa-cogs', '시스템 메뉴 및 프로그램 권한을 관리합니다.',
  [ { label: '메뉴명', type: 'text' }, { label: '사용여부', type: 'select', options: ['전체', '사용', '미사용'] } ],
  [ { label: '프로그램 추가', icon: 'fa-plus', class: 'btn-primary' }, { label: '설정 저장', icon: 'fa-save', class: 'btn-success' } ],
  [
    { key: 'col0', label: '관리번호', width: '10%' },
    { key: 'col1', label: '사용여부', width: '10%' },
    { key: 'col2', label: '고객사명', width: '10%' },
    { key: 'col3', label: '고객사명(명세)', width: '10%' },
    { key: 'col4', label: '주문명', width: '10%' },
    { key: 'col5', label: '프로그램명', width: '10%' },
    { key: 'col6', label: '급식인원수', width: '10%' },
    { key: 'col7', label: '예산금액', width: '10%' },
    { key: 'col8', label: '예산시작일', width: '10%' },
    { key: 'col9', label: '예산종료일', width: '10%' },
    { key: 'col10', label: '분할비율(일)', width: '10%' },
    { key: 'col11', label: '분할비율(월)', width: '10%' }
  ],
  [{"col0":"미래중학교","col1":"냉동오징어 5kg","col2":"제일농산","col3":"90,000","col4":"행복유통","col5":"83,000","col6":"바다수산","col7":"50,000","col8":"한우마을","col9":"무농약 당근","col10":"A급식소","col11":"38,000"},{"col0":"스타기업 구내식당","col1":"60,000","col2":"바다수산","col3":"한우 국거리 1등급","col4":"A급식소","col5":"1,000","col6":"스타기업 구내식당","col7":"냉동오징어 5kg","col8":"청과물센터","col9":"79,000","col10":"행복고등학교","col11":"냉동오징어 5kg"},{"col0":"미래중학교","col1":"무농약 당근","col2":"한우마을","col3":"63,000","col4":"A급식소","col5":"한우 국거리 1등급","col6":"미래중학교","col7":"69,000","col8":"한우마을","col9":"33,000","col10":"제일농산","col11":"100,000"},{"col0":"푸른병원","col1":"국내산 양파 1망","col2":"청과물센터","col3":"냉동오징어 5kg","col4":"바다수산","col5":"한우 국거리 1등급","col6":"미래중학교","col7":"10,000","col8":"바다수산","col9":"81,000","col10":"푸른병원","col11":"83,000"},{"col0":"스타기업 구내식당","col1":"43,000","col2":"제일농산","col3":"무농약 당근","col4":"미래중학교","col5":"한우 국거리 1등급","col6":"한우마을","col7":"44,000","col8":"스타기업 구내식당","col9":"냉동오징어 5kg","col10":"미래중학교","col11":"11,000"},{"col0":"미래중학교","col1":"32,000","col2":"미래중학교","col3":"한우 국거리 1등급","col4":"청과물센터","col5":"친환경 감자 10kg","col6":"청과물센터","col7":"친환경 감자 10kg","col8":"미래중학교","col9":"55,000","col10":"한우마을","col11":"37,000"},{"col0":"미래중학교","col1":"한우 국거리 1등급","col2":"한우마을","col3":"55,000","col4":"스타기업 구내식당","col5":"44,000","col6":"A급식소","col7":"친환경 감자 10kg","col8":"바다수산","col9":"62,000","col10":"미래중학교","col11":"3,000"},{"col0":"바다수산","col1":"한우 국거리 1등급","col2":"제일농산","col3":"냉동오징어 5kg","col4":"한우마을","col5":"59,000","col6":"제일농산","col7":"친환경 감자 10kg","col8":"한우마을","col9":"친환경 감자 10kg","col10":"바다수산","col11":"96,000"},{"col0":"스타기업 구내식당","col1":"냉동오징어 5kg","col2":"바다수산","col3":"88,000","col4":"제일농산","col5":"87,000","col6":"행복고등학교","col7":"한우 국거리 1등급","col8":"바다수산","col9":"한우 국거리 1등급","col10":"푸른병원","col11":"11,000"},{"col0":"행복고등학교","col1":"81,000","col2":"A급식소","col3":"86,000","col4":"행복유통","col5":"78,000","col6":"스타기업 구내식당","col7":"한우 국거리 1등급","col8":"스타기업 구내식당","col9":"국내산 양파 1망","col10":"A급식소","col11":"한우 국거리 1등급"},{"col0":"푸른병원","col1":"37,000","col2":"행복유통","col3":"49,000","col4":"푸른병원","col5":"무농약 당근","col6":"A급식소","col7":"무농약 당근","col8":"미래중학교","col9":"한우 국거리 1등급","col10":"행복고등학교","col11":"77,000"},{"col0":"제일농산","col1":"22,000","col2":"A급식소","col3":"76,000","col4":"스타기업 구내식당","col5":"12,000","col6":"미래중학교","col7":"한우 국거리 1등급","col8":"푸른병원","col9":"68,000","col10":"한우마을","col11":"국내산 양파 1망"},{"col0":"스타기업 구내식당","col1":"72,000","col2":"행복유통","col3":"배추 10kg","col4":"행복고등학교","col5":"10,000","col6":"A급식소","col7":"배추 10kg","col8":"행복고등학교","col9":"14,000","col10":"미래중학교","col11":"한우 국거리 1등급"},{"col0":"푸른병원","col1":"5,000","col2":"A급식소","col3":"83,000","col4":"청과물센터","col5":"친환경 감자 10kg","col6":"청과물센터","col7":"97,000","col8":"푸른병원","col9":"50,000","col10":"미래중학교","col11":"74,000"},{"col0":"A급식소","col1":"27,000","col2":"미래중학교","col3":"배추 10kg","col4":"스타기업 구내식당","col5":"31,000","col6":"바다수산","col7":"43,000","col8":"한우마을","col9":"국내산 양파 1망","col10":"한우마을","col11":"79,000"}]
);

const renderProductsCust = createMockupPage(
  '기초등록 / 상품조회', 'fa-search', '등록된 모든 상품의 단가 및 재고를 조회합니다.',
  [ { label: '카테고리', type: 'select', options: ['전체', '농산물', '수산물', '공산품'] }, { label: '상품명', type: 'text' } ],
  [ { label: '신규 상품 등록', icon: 'fa-plus', class: 'btn-primary' }, { label: '선택 삭제', icon: 'fa-trash', class: 'btn-danger' }, { label: '엑셀 다운로드', icon: 'fa-file-excel', class: 'btn-success' } ],
  [
    { key: 'col0', label: '관리번호', width: '10%' },
    { key: 'col1', label: '이미지', width: '10%' },
    { key: 'col2', label: '상품내역', width: '10%' },
    { key: 'col3', label: '단위', width: '10%' },
    { key: 'col4', label: '단가', width: '10%' },
    { key: 'col5', label: '리드타임', width: '10%' },
    { key: 'col6', label: '대분류', width: '10%' },
    { key: 'col7', label: '중분류', width: '10%' },
    { key: 'col8', label: '제품상태 및 보관방법', width: '10%' },
    { key: 'col9', label: '원산지', width: '10%' },
    { key: 'col10', label: '제조사', width: '10%' },
    { key: 'col11', label: '제품설명', width: '10%' }
  ],
  [{"col0":"행복유통","col1":"100,000","col2":"제일농산","col3":"냉동오징어 5kg","col4":"푸른병원","col5":"냉동오징어 5kg","col6":"청과물센터","col7":"39,000","col8":"미래중학교","col9":"한우 국거리 1등급","col10":"청과물센터","col11":"17,000"},{"col0":"미래중학교","col1":"54,000","col2":"행복유통","col3":"62,000","col4":"제일농산","col5":"냉동오징어 5kg","col6":"행복고등학교","col7":"97,000","col8":"미래중학교","col9":"49,000","col10":"제일농산","col11":"41,000"},{"col0":"한우마을","col1":"40,000","col2":"한우마을","col3":"10,000","col4":"한우마을","col5":"28,000","col6":"행복유통","col7":"85,000","col8":"행복유통","col9":"배추 10kg","col10":"제일농산","col11":"한우 국거리 1등급"},{"col0":"한우마을","col1":"친환경 감자 10kg","col2":"청과물센터","col3":"한우 국거리 1등급","col4":"바다수산","col5":"배추 10kg","col6":"한우마을","col7":"67,000","col8":"청과물센터","col9":"57,000","col10":"미래중학교","col11":"무농약 당근"},{"col0":"청과물센터","col1":"69,000","col2":"제일농산","col3":"무농약 당근","col4":"바다수산","col5":"냉동오징어 5kg","col6":"한우마을","col7":"배추 10kg","col8":"제일농산","col9":"무농약 당근","col10":"바다수산","col11":"96,000"},{"col0":"청과물센터","col1":"배추 10kg","col2":"A급식소","col3":"냉동오징어 5kg","col4":"행복유통","col5":"한우 국거리 1등급","col6":"한우마을","col7":"친환경 감자 10kg","col8":"푸른병원","col9":"95,000","col10":"스타기업 구내식당","col11":"친환경 감자 10kg"},{"col0":"푸른병원","col1":"96,000","col2":"미래중학교","col3":"81,000","col4":"푸른병원","col5":"배추 10kg","col6":"행복유통","col7":"11,000","col8":"스타기업 구내식당","col9":"61,000","col10":"미래중학교","col11":"국내산 양파 1망"},{"col0":"제일농산","col1":"무농약 당근","col2":"스타기업 구내식당","col3":"친환경 감자 10kg","col4":"푸른병원","col5":"한우 국거리 1등급","col6":"행복유통","col7":"91,000","col8":"바다수산","col9":"11,000","col10":"제일농산","col11":"56,000"},{"col0":"A급식소","col1":"41,000","col2":"한우마을","col3":"냉동오징어 5kg","col4":"스타기업 구내식당","col5":"무농약 당근","col6":"바다수산","col7":"3,000","col8":"한우마을","col9":"한우 국거리 1등급","col10":"제일농산","col11":"7,000"},{"col0":"미래중학교","col1":"친환경 감자 10kg","col2":"스타기업 구내식당","col3":"34,000","col4":"바다수산","col5":"국내산 양파 1망","col6":"행복고등학교","col7":"한우 국거리 1등급","col8":"A급식소","col9":"40,000","col10":"행복유통","col11":"배추 10kg"},{"col0":"한우마을","col1":"무농약 당근","col2":"청과물센터","col3":"95,000","col4":"행복고등학교","col5":"77,000","col6":"청과물센터","col7":"26,000","col8":"청과물센터","col9":"1,000","col10":"미래중학교","col11":"92,000"},{"col0":"미래중학교","col1":"37,000","col2":"푸른병원","col3":"28,000","col4":"청과물센터","col5":"국내산 양파 1망","col6":"행복유통","col7":"무농약 당근","col8":"스타기업 구내식당","col9":"친환경 감자 10kg","col10":"미래중학교","col11":"97,000"},{"col0":"푸른병원","col1":"14,000","col2":"푸른병원","col3":"21,000","col4":"미래중학교","col5":"22,000","col6":"바다수산","col7":"3,000","col8":"행복고등학교","col9":"11,000","col10":"푸른병원","col11":"43,000"},{"col0":"푸른병원","col1":"49,000","col2":"A급식소","col3":"34,000","col4":"스타기업 구내식당","col5":"11,000","col6":"푸른병원","col7":"45,000","col8":"바다수산","col9":"배추 10kg","col10":"제일농산","col11":"72,000"},{"col0":"푸른병원","col1":"72,000","col2":"A급식소","col3":"한우 국거리 1등급","col4":"푸른병원","col5":"배추 10kg","col6":"미래중학교","col7":"냉동오징어 5kg","col8":"제일농산","col9":"배추 10kg","col10":"푸른병원","col11":"친환경 감자 10kg"}]
);

const renderMaterialOrderMDS = createMockupPage(
  '업무처리 / 미단식 자동발주', 'fa-magic', '주문 내역을 바탕으로 공급처별 자동 발주서를 생성합니다.',
  [ { label: '발주요청일', type: 'date' }, { label: '공급사', type: 'select', options: ['전체', '제일농산', '바다수산'] } ],
  [ { label: '발주서 자동생성', icon: 'fa-bolt', class: 'btn-warning' }, { label: '공급사 전송', icon: 'fa-paper-plane', class: 'btn-success' } ],
  [
    { key: 'col0', label: '이미지', width: '11%' },
    { key: 'col1', label: '주문가능여부', width: '11%' },
    { key: 'col2', label: '리드타임', width: '11%' },
    { key: 'col3', label: '상품코드', width: '11%' },
    { key: 'col4', label: '상품내역', width: '11%' },
    { key: 'col5', label: '1인량(레시피)', width: '11%' },
    { key: 'col6', label: '단위', width: '11%' },
    { key: 'col7', label: '단가', width: '11%' },
    { key: 'col8', label: '과세', width: '11%' }
  ],
  [{"col0":"청과물센터","col1":"친환경 감자 10kg","col2":"한우마을","col3":"국내산 양파 1망","col4":"한우마을","col5":"배추 10kg","col6":"한우마을","col7":"100,000","col8":"행복유통","col9":"친환경 감자 10kg","col10":"스타기업 구내식당","col11":"24,000"},{"col0":"행복고등학교","col1":"무농약 당근","col2":"행복고등학교","col3":"67,000","col4":"청과물센터","col5":"무농약 당근","col6":"푸른병원","col7":"56,000","col8":"제일농산","col9":"100,000","col10":"행복고등학교","col11":"41,000"},{"col0":"행복고등학교","col1":"25,000","col2":"행복유통","col3":"23,000","col4":"행복고등학교","col5":"1,000","col6":"행복유통","col7":"96,000","col8":"행복유통","col9":"98,000","col10":"바다수산","col11":"53,000"},{"col0":"청과물센터","col1":"97,000","col2":"행복고등학교","col3":"한우 국거리 1등급","col4":"스타기업 구내식당","col5":"36,000","col6":"바다수산","col7":"86,000","col8":"미래중학교","col9":"68,000","col10":"청과물센터","col11":"59,000"},{"col0":"행복유통","col1":"한우 국거리 1등급","col2":"미래중학교","col3":"23,000","col4":"제일농산","col5":"94,000","col6":"바다수산","col7":"배추 10kg","col8":"바다수산","col9":"배추 10kg","col10":"바다수산","col11":"52,000"},{"col0":"제일농산","col1":"18,000","col2":"바다수산","col3":"34,000","col4":"A급식소","col5":"7,000","col6":"제일농산","col7":"친환경 감자 10kg","col8":"A급식소","col9":"94,000","col10":"한우마을","col11":"국내산 양파 1망"},{"col0":"푸른병원","col1":"냉동오징어 5kg","col2":"미래중학교","col3":"한우 국거리 1등급","col4":"한우마을","col5":"54,000","col6":"푸른병원","col7":"76,000","col8":"푸른병원","col9":"48,000","col10":"행복고등학교","col11":"11,000"},{"col0":"한우마을","col1":"21,000","col2":"제일농산","col3":"32,000","col4":"제일농산","col5":"배추 10kg","col6":"행복유통","col7":"친환경 감자 10kg","col8":"바다수산","col9":"4,000","col10":"제일농산","col11":"한우 국거리 1등급"},{"col0":"A급식소","col1":"친환경 감자 10kg","col2":"제일농산","col3":"배추 10kg","col4":"제일농산","col5":"41,000","col6":"행복고등학교","col7":"냉동오징어 5kg","col8":"청과물센터","col9":"친환경 감자 10kg","col10":"행복고등학교","col11":"배추 10kg"},{"col0":"한우마을","col1":"배추 10kg","col2":"행복유통","col3":"68,000","col4":"제일농산","col5":"52,000","col6":"바다수산","col7":"73,000","col8":"행복고등학교","col9":"91,000","col10":"행복고등학교","col11":"96,000"},{"col0":"바다수산","col1":"69,000","col2":"A급식소","col3":"100,000","col4":"제일농산","col5":"냉동오징어 5kg","col6":"청과물센터","col7":"42,000","col8":"한우마을","col9":"한우 국거리 1등급","col10":"스타기업 구내식당","col11":"냉동오징어 5kg"},{"col0":"미래중학교","col1":"국내산 양파 1망","col2":"한우마을","col3":"83,000","col4":"한우마을","col5":"냉동오징어 5kg","col6":"푸른병원","col7":"국내산 양파 1망","col8":"미래중학교","col9":"51,000","col10":"바다수산","col11":"43,000"},{"col0":"한우마을","col1":"무농약 당근","col2":"행복고등학교","col3":"국내산 양파 1망","col4":"바다수산","col5":"83,000","col6":"바다수산","col7":"75,000","col8":"A급식소","col9":"냉동오징어 5kg","col10":"행복고등학교","col11":"친환경 감자 10kg"},{"col0":"청과물센터","col1":"22,000","col2":"푸른병원","col3":"29,000","col4":"푸른병원","col5":"46,000","col6":"바다수산","col7":"49,000","col8":"한우마을","col9":"43,000","col10":"청과물센터","col11":"친환경 감자 10kg"},{"col0":"제일농산","col1":"87,000","col2":"청과물센터","col3":"35,000","col4":"청과물센터","col5":"한우 국거리 1등급","col6":"A급식소","col7":"19,000","col8":"미래중학교","col9":"무농약 당근","col10":"한우마을","col11":"배추 10kg"}]
);

const renderMaterialOrderAuto = createMockupPage(
  '업무처리 / 식단식수 자동발주', 'fa-magic', '입력된 식단표 및 예상 식수 인원을 기준으로 소요량을 계산하여 자동 발주합니다.',
  [ { label: '식단일자', type: 'date' }, { label: '고객사', type: 'select', options: ['전체', '미래중학교', '행복푸드(구내식당)'] } ],
  [ { label: '자동발주 계산', icon: 'fa-calculator', class: 'btn-warning' }, { label: '발주 확정', icon: 'fa-check', class: 'btn-success' } ],
  [
    { key: 'col0', label: '이미지', width: '11%' },
    { key: 'col1', label: '주문가능여부', width: '11%' },
    { key: 'col2', label: '리드타임', width: '11%' },
    { key: 'col3', label: '상품코드', width: '11%' },
    { key: 'col4', label: '상품내역', width: '11%' },
    { key: 'col5', label: '1인량(레시피)', width: '11%' },
    { key: 'col6', label: '단위', width: '11%' },
    { key: 'col7', label: '단가', width: '11%' },
    { key: 'col8', label: '과세', width: '11%' }
  ],
  [{"col0":"행복유통","col1":"14,000","col2":"청과물센터","col3":"80,000","col4":"푸른병원","col5":"국내산 양파 1망","col6":"제일농산","col7":"26,000","col8":"A급식소","col9":"91,000","col10":"한우마을","col11":"한우 국거리 1등급"},{"col0":"청과물센터","col1":"37,000","col2":"미래중학교","col3":"21,000","col4":"바다수산","col5":"50,000","col6":"행복유통","col7":"친환경 감자 10kg","col8":"행복고등학교","col9":"63,000","col10":"행복고등학교","col11":"한우 국거리 1등급"},{"col0":"한우마을","col1":"39,000","col2":"스타기업 구내식당","col3":"배추 10kg","col4":"A급식소","col5":"35,000","col6":"청과물센터","col7":"친환경 감자 10kg","col8":"푸른병원","col9":"냉동오징어 5kg","col10":"바다수산","col11":"친환경 감자 10kg"},{"col0":"청과물센터","col1":"64,000","col2":"A급식소","col3":"57,000","col4":"푸른병원","col5":"74,000","col6":"미래중학교","col7":"96,000","col8":"스타기업 구내식당","col9":"4,000","col10":"A급식소","col11":"38,000"},{"col0":"미래중학교","col1":"73,000","col2":"행복고등학교","col3":"30,000","col4":"청과물센터","col5":"친환경 감자 10kg","col6":"행복고등학교","col7":"86,000","col8":"미래중학교","col9":"무농약 당근","col10":"제일농산","col11":"친환경 감자 10kg"},{"col0":"행복유통","col1":"86,000","col2":"스타기업 구내식당","col3":"48,000","col4":"스타기업 구내식당","col5":"국내산 양파 1망","col6":"A급식소","col7":"86,000","col8":"행복유통","col9":"배추 10kg","col10":"행복유통","col11":"8,000"},{"col0":"푸른병원","col1":"75,000","col2":"스타기업 구내식당","col3":"75,000","col4":"바다수산","col5":"친환경 감자 10kg","col6":"청과물센터","col7":"49,000","col8":"행복유통","col9":"27,000","col10":"바다수산","col11":"86,000"},{"col0":"A급식소","col1":"18,000","col2":"행복고등학교","col3":"98,000","col4":"미래중학교","col5":"국내산 양파 1망","col6":"푸른병원","col7":"99,000","col8":"A급식소","col9":"2,000","col10":"바다수산","col11":"한우 국거리 1등급"},{"col0":"바다수산","col1":"31,000","col2":"제일농산","col3":"냉동오징어 5kg","col4":"스타기업 구내식당","col5":"48,000","col6":"푸른병원","col7":"배추 10kg","col8":"A급식소","col9":"국내산 양파 1망","col10":"푸른병원","col11":"1,000"},{"col0":"스타기업 구내식당","col1":"56,000","col2":"제일농산","col3":"26,000","col4":"한우마을","col5":"74,000","col6":"한우마을","col7":"한우 국거리 1등급","col8":"행복유통","col9":"90,000","col10":"스타기업 구내식당","col11":"무농약 당근"},{"col0":"청과물센터","col1":"국내산 양파 1망","col2":"바다수산","col3":"25,000","col4":"푸른병원","col5":"국내산 양파 1망","col6":"푸른병원","col7":"한우 국거리 1등급","col8":"스타기업 구내식당","col9":"국내산 양파 1망","col10":"행복유통","col11":"국내산 양파 1망"},{"col0":"한우마을","col1":"84,000","col2":"청과물센터","col3":"63,000","col4":"푸른병원","col5":"국내산 양파 1망","col6":"제일농산","col7":"냉동오징어 5kg","col8":"바다수산","col9":"3,000","col10":"제일농산","col11":"7,000"},{"col0":"미래중학교","col1":"냉동오징어 5kg","col2":"스타기업 구내식당","col3":"냉동오징어 5kg","col4":"청과물센터","col5":"57,000","col6":"A급식소","col7":"53,000","col8":"행복고등학교","col9":"한우 국거리 1등급","col10":"A급식소","col11":"무농약 당근"},{"col0":"한우마을","col1":"87,000","col2":"미래중학교","col3":"배추 10kg","col4":"제일농산","col5":"한우 국거리 1등급","col6":"바다수산","col7":"63,000","col8":"스타기업 구내식당","col9":"한우 국거리 1등급","col10":"미래중학교","col11":"62,000"},{"col0":"행복고등학교","col1":"33,000","col2":"제일농산","col3":"25,000","col4":"청과물센터","col5":"친환경 감자 10kg","col6":"행복고등학교","col7":"친환경 감자 10kg","col8":"한우마을","col9":"34,000","col10":"A급식소","col11":"67,000"}]
);

const renderHolidayDispatch = createMockupPage(
  '업무처리 / 휴일 배송 신청', 'fa-calendar-alt', '공휴일 및 주말 배송 예외 건을 처리합니다.',
  [ { label: '배송요청일', type: 'date' }, { label: '승인상태', type: 'select', options: ['전체', '신청', '승인', '반려'] } ],
  [ { label: '승인 처리', icon: 'fa-check', class: 'btn-success' }, { label: '반려 처리', icon: 'fa-times', class: 'btn-danger' } ],
  [
    { key: 'col0', label: '번호', width: '10%' },
    { key: 'col1', label: '요청가능여부', width: '10%' },
    { key: 'col2', label: '입고일자', width: '10%' },
    { key: 'col3', label: '고객사명', width: '10%' },
    { key: 'col4', label: '휴일설명', width: '10%' },
    { key: 'col5', label: '요청상태', width: '10%' },
    { key: 'col6', label: '요청내역', width: '10%' },
    { key: 'col7', label: '요청자', width: '10%' },
    { key: 'col8', label: '요청일자', width: '10%' },
    { key: 'col9', label: '처리내역', width: '10%' },
    { key: 'col10', label: '처리자', width: '10%' },
    { key: 'col11', label: '처리일자', width: '10%' }
  ],
  [{"col0":"바다수산","col1":"43,000","col2":"A급식소","col3":"59,000","col4":"청과물센터","col5":"10,000","col6":"미래중학교","col7":"배추 10kg","col8":"청과물센터","col9":"배추 10kg","col10":"스타기업 구내식당","col11":"89,000"},{"col0":"청과물센터","col1":"국내산 양파 1망","col2":"푸른병원","col3":"무농약 당근","col4":"청과물센터","col5":"친환경 감자 10kg","col6":"한우마을","col7":"93,000","col8":"행복유통","col9":"73,000","col10":"푸른병원","col11":"국내산 양파 1망"},{"col0":"청과물센터","col1":"47,000","col2":"청과물센터","col3":"50,000","col4":"바다수산","col5":"99,000","col6":"행복고등학교","col7":"46,000","col8":"행복유통","col9":"56,000","col10":"청과물센터","col11":"59,000"},{"col0":"한우마을","col1":"냉동오징어 5kg","col2":"스타기업 구내식당","col3":"배추 10kg","col4":"행복유통","col5":"배추 10kg","col6":"한우마을","col7":"무농약 당근","col8":"푸른병원","col9":"98,000","col10":"한우마을","col11":"친환경 감자 10kg"},{"col0":"미래중학교","col1":"53,000","col2":"청과물센터","col3":"냉동오징어 5kg","col4":"한우마을","col5":"친환경 감자 10kg","col6":"한우마을","col7":"74,000","col8":"미래중학교","col9":"26,000","col10":"바다수산","col11":"국내산 양파 1망"},{"col0":"한우마을","col1":"배추 10kg","col2":"바다수산","col3":"냉동오징어 5kg","col4":"청과물센터","col5":"100,000","col6":"행복고등학교","col7":"52,000","col8":"A급식소","col9":"5,000","col10":"행복고등학교","col11":"16,000"},{"col0":"푸른병원","col1":"한우 국거리 1등급","col2":"행복고등학교","col3":"친환경 감자 10kg","col4":"스타기업 구내식당","col5":"6,000","col6":"바다수산","col7":"냉동오징어 5kg","col8":"행복고등학교","col9":"99,000","col10":"제일농산","col11":"냉동오징어 5kg"},{"col0":"푸른병원","col1":"배추 10kg","col2":"A급식소","col3":"무농약 당근","col4":"푸른병원","col5":"65,000","col6":"제일농산","col7":"친환경 감자 10kg","col8":"행복고등학교","col9":"19,000","col10":"미래중학교","col11":"99,000"},{"col0":"A급식소","col1":"46,000","col2":"스타기업 구내식당","col3":"93,000","col4":"바다수산","col5":"8,000","col6":"스타기업 구내식당","col7":"무농약 당근","col8":"미래중학교","col9":"국내산 양파 1망","col10":"행복고등학교","col11":"56,000"},{"col0":"푸른병원","col1":"국내산 양파 1망","col2":"한우마을","col3":"무농약 당근","col4":"행복유통","col5":"21,000","col6":"제일농산","col7":"배추 10kg","col8":"미래중학교","col9":"87,000","col10":"푸른병원","col11":"88,000"},{"col0":"한우마을","col1":"35,000","col2":"한우마을","col3":"92,000","col4":"미래중학교","col5":"무농약 당근","col6":"한우마을","col7":"친환경 감자 10kg","col8":"청과물센터","col9":"53,000","col10":"청과물센터","col11":"국내산 양파 1망"},{"col0":"한우마을","col1":"53,000","col2":"스타기업 구내식당","col3":"15,000","col4":"푸른병원","col5":"68,000","col6":"행복고등학교","col7":"8,000","col8":"푸른병원","col9":"한우 국거리 1등급","col10":"푸른병원","col11":"냉동오징어 5kg"},{"col0":"A급식소","col1":"79,000","col2":"A급식소","col3":"23,000","col4":"미래중학교","col5":"무농약 당근","col6":"A급식소","col7":"49,000","col8":"바다수산","col9":"친환경 감자 10kg","col10":"청과물센터","col11":"국내산 양파 1망"},{"col0":"바다수산","col1":"96,000","col2":"미래중학교","col3":"국내산 양파 1망","col4":"한우마을","col5":"냉동오징어 5kg","col6":"청과물센터","col7":"냉동오징어 5kg","col8":"스타기업 구내식당","col9":"무농약 당근","col10":"바다수산","col11":"배추 10kg"},{"col0":"A급식소","col1":"28,000","col2":"미래중학교","col3":"한우 국거리 1등급","col4":"한우마을","col5":"친환경 감자 10kg","col6":"푸른병원","col7":"77,000","col8":"스타기업 구내식당","col9":"친환경 감자 10kg","col10":"행복유통","col11":"국내산 양파 1망"}]
);

const renderMenus = createMockupPage(
  '업무처리 / 식단표메뉴관리', 'fa-list-alt', '식단표에 구성될 개별 요리(메뉴)의 레시피 및 소요량을 관리합니다.',
  [ { label: '메뉴분류', type: 'select', options: ['전체', '밥류', '국/탕류', '반찬류'] }, { label: '메뉴명', type: 'text' } ],
  [ { label: '메뉴 등록', icon: 'fa-plus', class: 'btn-primary' }, { label: '레시피 수정', icon: 'fa-edit', class: 'btn-info' } ],
  [
    { key: 'col0', label: '번호', width: '11%' },
    { key: 'col1', label: '고객사명', width: '11%' },
    { key: 'col2', label: '메뉴명', width: '11%' },
    { key: 'col3', label: '기준식수', width: '11%' },
    { key: 'col4', label: '총칼로리', width: '11%' },
    { key: 'col5', label: '키워드', width: '11%' },
    { key: 'col6', label: '찬분리', width: '11%' },
    { key: 'col7', label: '식재료', width: '11%' },
    { key: 'col8', label: '조리방법', width: '11%' }
  ],
  [{"col0":"청과물센터","col1":"46,000","col2":"미래중학교","col3":"85,000","col4":"스타기업 구내식당","col5":"7,000","col6":"푸른병원","col7":"46,000","col8":"제일농산","col9":"72,000","col10":"미래중학교","col11":"66,000"},{"col0":"청과물센터","col1":"배추 10kg","col2":"바다수산","col3":"42,000","col4":"행복고등학교","col5":"65,000","col6":"푸른병원","col7":"무농약 당근","col8":"행복유통","col9":"36,000","col10":"미래중학교","col11":"냉동오징어 5kg"},{"col0":"청과물센터","col1":"66,000","col2":"제일농산","col3":"무농약 당근","col4":"바다수산","col5":"국내산 양파 1망","col6":"한우마을","col7":"무농약 당근","col8":"바다수산","col9":"배추 10kg","col10":"한우마을","col11":"무농약 당근"},{"col0":"제일농산","col1":"배추 10kg","col2":"행복고등학교","col3":"배추 10kg","col4":"미래중학교","col5":"95,000","col6":"행복유통","col7":"냉동오징어 5kg","col8":"한우마을","col9":"무농약 당근","col10":"제일농산","col11":"냉동오징어 5kg"},{"col0":"바다수산","col1":"무농약 당근","col2":"A급식소","col3":"92,000","col4":"미래중학교","col5":"한우 국거리 1등급","col6":"스타기업 구내식당","col7":"냉동오징어 5kg","col8":"A급식소","col9":"26,000","col10":"미래중학교","col11":"46,000"},{"col0":"제일농산","col1":"친환경 감자 10kg","col2":"청과물센터","col3":"10,000","col4":"행복고등학교","col5":"12,000","col6":"푸른병원","col7":"57,000","col8":"청과물센터","col9":"78,000","col10":"행복유통","col11":"친환경 감자 10kg"},{"col0":"미래중학교","col1":"친환경 감자 10kg","col2":"한우마을","col3":"한우 국거리 1등급","col4":"A급식소","col5":"94,000","col6":"한우마을","col7":"61,000","col8":"A급식소","col9":"75,000","col10":"제일농산","col11":"95,000"},{"col0":"A급식소","col1":"국내산 양파 1망","col2":"A급식소","col3":"친환경 감자 10kg","col4":"바다수산","col5":"19,000","col6":"청과물센터","col7":"19,000","col8":"행복고등학교","col9":"배추 10kg","col10":"스타기업 구내식당","col11":"1,000"},{"col0":"미래중학교","col1":"2,000","col2":"행복유통","col3":"냉동오징어 5kg","col4":"한우마을","col5":"3,000","col6":"청과물센터","col7":"친환경 감자 10kg","col8":"제일농산","col9":"무농약 당근","col10":"한우마을","col11":"20,000"},{"col0":"행복유통","col1":"19,000","col2":"미래중학교","col3":"57,000","col4":"푸른병원","col5":"한우 국거리 1등급","col6":"미래중학교","col7":"96,000","col8":"한우마을","col9":"92,000","col10":"바다수산","col11":"냉동오징어 5kg"},{"col0":"스타기업 구내식당","col1":"1,000","col2":"행복유통","col3":"98,000","col4":"제일농산","col5":"무농약 당근","col6":"한우마을","col7":"무농약 당근","col8":"바다수산","col9":"54,000","col10":"제일농산","col11":"87,000"},{"col0":"행복고등학교","col1":"배추 10kg","col2":"바다수산","col3":"국내산 양파 1망","col4":"A급식소","col5":"냉동오징어 5kg","col6":"한우마을","col7":"한우 국거리 1등급","col8":"바다수산","col9":"국내산 양파 1망","col10":"한우마을","col11":"5,000"},{"col0":"제일농산","col1":"무농약 당근","col2":"바다수산","col3":"29,000","col4":"푸른병원","col5":"친환경 감자 10kg","col6":"행복유통","col7":"13,000","col8":"스타기업 구내식당","col9":"25,000","col10":"푸른병원","col11":"무농약 당근"},{"col0":"푸른병원","col1":"국내산 양파 1망","col2":"한우마을","col3":"32,000","col4":"바다수산","col5":"국내산 양파 1망","col6":"미래중학교","col7":"86,000","col8":"청과물센터","col9":"39,000","col10":"A급식소","col11":"냉동오징어 5kg"},{"col0":"스타기업 구내식당","col1":"13,000","col2":"스타기업 구내식당","col3":"배추 10kg","col4":"청과물센터","col5":"42,000","col6":"제일농산","col7":"무농약 당근","col8":"한우마을","col9":"배추 10kg","col10":"한우마을","col11":"국내산 양파 1망"}]
);

const renderCarte = createMockupPage(
  '업무처리 / 식단표관리', 'fa-calendar-check', '일자별 식단표를 작성하고 배포합니다.',
  [ { label: '조회월', type: 'month' }, { label: '고객사', type: 'select', options: ['전체', '공통식단', 'A고객사'] } ],
  [ { label: '식단 등록', icon: 'fa-plus', class: 'btn-primary' }, { label: '주간 복사', icon: 'fa-copy', class: 'btn-info' } ],
  [
    { key: 'col0', label: '번호', width: '14%' },
    { key: 'col1', label: '구분', width: '14%' },
    { key: 'col2', label: '사업장', width: '14%' },
    { key: 'col3', label: '날짜(년월)', width: '14%' },
    { key: 'col4', label: '식단명', width: '14%' },
    { key: 'col5', label: '영양사', width: '14%' },
    { key: 'col6', label: '작성완료여부', width: '14%' }
  ],
  [{"col0":"제일농산","col1":"70,000","col2":"한우마을","col3":"한우 국거리 1등급","col4":"A급식소","col5":"냉동오징어 5kg","col6":"푸른병원","col7":"배추 10kg","col8":"행복고등학교","col9":"무농약 당근","col10":"제일농산","col11":"국내산 양파 1망"},{"col0":"미래중학교","col1":"63,000","col2":"미래중학교","col3":"78,000","col4":"푸른병원","col5":"52,000","col6":"A급식소","col7":"배추 10kg","col8":"행복고등학교","col9":"친환경 감자 10kg","col10":"바다수산","col11":"76,000"},{"col0":"푸른병원","col1":"국내산 양파 1망","col2":"행복유통","col3":"배추 10kg","col4":"행복고등학교","col5":"65,000","col6":"청과물센터","col7":"10,000","col8":"A급식소","col9":"국내산 양파 1망","col10":"한우마을","col11":"44,000"},{"col0":"바다수산","col1":"71,000","col2":"행복고등학교","col3":"한우 국거리 1등급","col4":"청과물센터","col5":"10,000","col6":"제일농산","col7":"냉동오징어 5kg","col8":"제일농산","col9":"8,000","col10":"청과물센터","col11":"냉동오징어 5kg"},{"col0":"푸른병원","col1":"57,000","col2":"한우마을","col3":"무농약 당근","col4":"행복유통","col5":"4,000","col6":"푸른병원","col7":"4,000","col8":"바다수산","col9":"47,000","col10":"스타기업 구내식당","col11":"무농약 당근"},{"col0":"미래중학교","col1":"국내산 양파 1망","col2":"푸른병원","col3":"94,000","col4":"푸른병원","col5":"89,000","col6":"행복유통","col7":"국내산 양파 1망","col8":"한우마을","col9":"8,000","col10":"스타기업 구내식당","col11":"39,000"},{"col0":"푸른병원","col1":"10,000","col2":"청과물센터","col3":"53,000","col4":"한우마을","col5":"41,000","col6":"바다수산","col7":"44,000","col8":"A급식소","col9":"국내산 양파 1망","col10":"A급식소","col11":"27,000"},{"col0":"행복고등학교","col1":"75,000","col2":"스타기업 구내식당","col3":"39,000","col4":"A급식소","col5":"100,000","col6":"스타기업 구내식당","col7":"44,000","col8":"한우마을","col9":"27,000","col10":"행복고등학교","col11":"한우 국거리 1등급"},{"col0":"한우마을","col1":"배추 10kg","col2":"제일농산","col3":"97,000","col4":"행복유통","col5":"국내산 양파 1망","col6":"A급식소","col7":"82,000","col8":"바다수산","col9":"87,000","col10":"청과물센터","col11":"34,000"},{"col0":"미래중학교","col1":"무농약 당근","col2":"제일농산","col3":"냉동오징어 5kg","col4":"행복유통","col5":"76,000","col6":"제일농산","col7":"무농약 당근","col8":"행복고등학교","col9":"냉동오징어 5kg","col10":"행복유통","col11":"배추 10kg"},{"col0":"행복유통","col1":"2,000","col2":"스타기업 구내식당","col3":"무농약 당근","col4":"스타기업 구내식당","col5":"54,000","col6":"스타기업 구내식당","col7":"33,000","col8":"청과물센터","col9":"74,000","col10":"행복고등학교","col11":"19,000"},{"col0":"스타기업 구내식당","col1":"친환경 감자 10kg","col2":"A급식소","col3":"국내산 양파 1망","col4":"한우마을","col5":"한우 국거리 1등급","col6":"A급식소","col7":"배추 10kg","col8":"스타기업 구내식당","col9":"냉동오징어 5kg","col10":"행복고등학교","col11":"11,000"},{"col0":"미래중학교","col1":"배추 10kg","col2":"스타기업 구내식당","col3":"50,000","col4":"바다수산","col5":"친환경 감자 10kg","col6":"청과물센터","col7":"냉동오징어 5kg","col8":"한우마을","col9":"한우 국거리 1등급","col10":"청과물센터","col11":"42,000"},{"col0":"제일농산","col1":"93,000","col2":"제일농산","col3":"72,000","col4":"A급식소","col5":"57,000","col6":"청과물센터","col7":"81,000","col8":"행복유통","col9":"친환경 감자 10kg","col10":"행복유통","col11":"배추 10kg"},{"col0":"미래중학교","col1":"90,000","col2":"미래중학교","col3":"87,000","col4":"미래중학교","col5":"배추 10kg","col6":"미래중학교","col7":"94,000","col8":"스타기업 구내식당","col9":"92,000","col10":"A급식소","col11":"국내산 양파 1망"}]
);

const renderProductCert = createMockupPage(
  '업무처리 / 증명서 및 이력조회', 'fa-certificate', '축산물 도축증명서, 등급판정서 등 상품 이력 서류를 조회합니다.',
  [ { label: '조회기간', type: 'date' }, { label: '상품명/이력번호', type: 'text' } ],
  [ { label: '증명서 다운로드(PDF)', icon: 'fa-download', class: 'btn-success' } ],
  [
    { key: 'col0', label: '번호', width: '10%' },
    { key: 'col1', label: '관리번호', width: '10%' },
    { key: 'col2', label: '입고일자', width: '10%' },
    { key: 'col3', label: '고객사', width: '10%' },
    { key: 'col4', label: '주문명', width: '10%' },
    { key: 'col5', label: '상품코드', width: '10%' },
    { key: 'col6', label: '규격코드', width: '10%' },
    { key: 'col7', label: '상품명', width: '10%' },
    { key: 'col8', label: '규격명', width: '10%' },
    { key: 'col9', label: '대분류명', width: '10%' },
    { key: 'col10', label: '중분류명', width: '10%' },
    { key: 'col11', label: '원산지', width: '10%' }
  ],
  [{"col0":"A급식소","col1":"배추 10kg","col2":"스타기업 구내식당","col3":"100,000","col4":"행복유통","col5":"냉동오징어 5kg","col6":"푸른병원","col7":"39,000","col8":"행복고등학교","col9":"배추 10kg","col10":"청과물센터","col11":"냉동오징어 5kg"},{"col0":"미래중학교","col1":"93,000","col2":"행복유통","col3":"74,000","col4":"푸른병원","col5":"배추 10kg","col6":"행복유통","col7":"국내산 양파 1망","col8":"행복고등학교","col9":"친환경 감자 10kg","col10":"행복고등학교","col11":"무농약 당근"},{"col0":"푸른병원","col1":"무농약 당근","col2":"청과물센터","col3":"배추 10kg","col4":"제일농산","col5":"15,000","col6":"한우마을","col7":"친환경 감자 10kg","col8":"스타기업 구내식당","col9":"73,000","col10":"행복유통","col11":"친환경 감자 10kg"},{"col0":"A급식소","col1":"66,000","col2":"바다수산","col3":"무농약 당근","col4":"한우마을","col5":"23,000","col6":"스타기업 구내식당","col7":"74,000","col8":"청과물센터","col9":"냉동오징어 5kg","col10":"행복유통","col11":"냉동오징어 5kg"},{"col0":"A급식소","col1":"배추 10kg","col2":"푸른병원","col3":"무농약 당근","col4":"미래중학교","col5":"배추 10kg","col6":"행복유통","col7":"무농약 당근","col8":"바다수산","col9":"배추 10kg","col10":"행복고등학교","col11":"70,000"},{"col0":"A급식소","col1":"97,000","col2":"A급식소","col3":"친환경 감자 10kg","col4":"A급식소","col5":"10,000","col6":"바다수산","col7":"6,000","col8":"스타기업 구내식당","col9":"무농약 당근","col10":"청과물센터","col11":"22,000"},{"col0":"스타기업 구내식당","col1":"48,000","col2":"미래중학교","col3":"무농약 당근","col4":"청과물센터","col5":"냉동오징어 5kg","col6":"제일농산","col7":"무농약 당근","col8":"푸른병원","col9":"17,000","col10":"푸른병원","col11":"2,000"},{"col0":"푸른병원","col1":"냉동오징어 5kg","col2":"스타기업 구내식당","col3":"36,000","col4":"청과물센터","col5":"43,000","col6":"A급식소","col7":"5,000","col8":"미래중학교","col9":"무농약 당근","col10":"스타기업 구내식당","col11":"냉동오징어 5kg"},{"col0":"행복유통","col1":"냉동오징어 5kg","col2":"미래중학교","col3":"72,000","col4":"청과물센터","col5":"14,000","col6":"A급식소","col7":"79,000","col8":"스타기업 구내식당","col9":"친환경 감자 10kg","col10":"청과물센터","col11":"79,000"},{"col0":"청과물센터","col1":"32,000","col2":"바다수산","col3":"무농약 당근","col4":"A급식소","col5":"15,000","col6":"푸른병원","col7":"51,000","col8":"스타기업 구내식당","col9":"27,000","col10":"푸른병원","col11":"냉동오징어 5kg"},{"col0":"행복유통","col1":"한우 국거리 1등급","col2":"청과물센터","col3":"12,000","col4":"A급식소","col5":"8,000","col6":"행복유통","col7":"100,000","col8":"스타기업 구내식당","col9":"100,000","col10":"행복유통","col11":"무농약 당근"},{"col0":"바다수산","col1":"한우 국거리 1등급","col2":"청과물센터","col3":"42,000","col4":"한우마을","col5":"26,000","col6":"바다수산","col7":"무농약 당근","col8":"제일농산","col9":"97,000","col10":"행복유통","col11":"한우 국거리 1등급"},{"col0":"A급식소","col1":"냉동오징어 5kg","col2":"바다수산","col3":"무농약 당근","col4":"바다수산","col5":"54,000","col6":"A급식소","col7":"한우 국거리 1등급","col8":"미래중학교","col9":"친환경 감자 10kg","col10":"푸른병원","col11":"57,000"},{"col0":"스타기업 구내식당","col1":"한우 국거리 1등급","col2":"제일농산","col3":"무농약 당근","col4":"바다수산","col5":"77,000","col6":"푸른병원","col7":"배추 10kg","col8":"제일농산","col9":"24,000","col10":"바다수산","col11":"무농약 당근"},{"col0":"청과물센터","col1":"93,000","col2":"제일농산","col3":"한우 국거리 1등급","col4":"A급식소","col5":"36,000","col6":"푸른병원","col7":"16,000","col8":"스타기업 구내식당","col9":"14,000","col10":"한우마을","col11":"한우 국거리 1등급"}]
);

const renderPrintManagement = createMockupPage(
  '보고서/현황 / 출력관리', 'fa-print', '거래명세서, 발주서, 견적서 등을 대량으로 인쇄합니다.',
  [ { label: '출력구분', type: 'select', options: ['거래명세서', '발주서', '월마감장'] }, { label: '일자', type: 'date' } ],
  [ { label: '선택 항목 명세서 인쇄', icon: 'fa-print', class: 'btn-primary', action: 'print' }, { label: '선택 취소', icon: 'fa-ban', class: 'btn-outline' } ],
  [
    { key: 'col0', label: '번호', width: '16%' },
    { key: 'col1', label: '발행일', width: '16%' },
    { key: 'col2', label: '고객사명', width: '16%' },
    { key: 'col3', label: '주문명', width: '16%' },
    { key: 'col4', label: '프로그램명', width: '16%' },
    { key: 'col5', label: '합계', width: '16%' }
  ],
  [{"col0":1,"col1":"2026-06-01","col2":"미래중학교","col3":"중식발주","col4":"식자재주문","col5":"830,000"},{"col0":2,"col1":"2026-06-19","col2":"행복고등학교","col3":"오후추가","col4":"식자재주문","col5":"2,420,000"},{"col0":3,"col1":"2026-06-10","col2":"A급식소","col3":"오후추가","col4":"식자재주문","col5":"2,540,000"},{"col0":4,"col1":"2026-06-30","col2":"A급식소","col3":"오후추가","col4":"식자재주문","col5":"2,910,000"},{"col0":5,"col1":"2026-06-10","col2":"푸른병원","col3":"중식발주","col4":"식자재주문","col5":"2,330,000"},{"col0":6,"col1":"2026-06-09","col2":"스타기업 구내식당","col3":"오전발주","col4":"식자재주문","col5":"970,000"},{"col0":7,"col1":"2026-06-05","col2":"푸른병원","col3":"오전발주","col4":"식자재주문","col5":"1,750,000"},{"col0":8,"col1":"2026-06-04","col2":"미래중학교","col3":"오후추가","col4":"식자재주문","col5":"1,210,000"},{"col0":9,"col1":"2026-06-15","col2":"A급식소","col3":"오후추가","col4":"식자재주문","col5":"1,150,000"},{"col0":10,"col1":"2026-06-26","col2":"행복고등학교","col3":"오전발주","col4":"식자재주문","col5":"1,930,000"},{"col0":11,"col1":"2026-06-30","col2":"스타기업 구내식당","col3":"특식","col4":"식자재주문","col5":"2,260,000"},{"col0":12,"col1":"2026-06-29","col2":"푸른병원","col3":"오후추가","col4":"식자재주문","col5":"1,140,000"},{"col0":13,"col1":"2026-06-05","col2":"푸른병원","col3":"특식","col4":"식자재주문","col5":"750,000"},{"col0":14,"col1":"2026-06-11","col2":"행복고등학교","col3":"중식발주","col4":"식자재주문","col5":"790,000"},{"col0":15,"col1":"2026-06-26","col2":"행복고등학교","col3":"중식발주","col4":"식자재주문","col5":"1,160,000"}]
);

const renderCustOrderList = createMockupPage(
  '보고서/현황 / 주문내역', 'fa-file-invoice', '고객사의 일자별 상세 주문 내역을 조회합니다.',
  [ { label: '주문일자', type: 'date' }, { label: '고객사', type: 'text' } ],
  [ { label: '엑셀 다운로드', icon: 'fa-file-excel', class: 'btn-success' } ],
  [
    { key: 'col0', label: '번호', width: '10%' },
    { key: 'col1', label: '일자', width: '10%' },
    { key: 'col2', label: '고객사명', width: '10%' },
    { key: 'col3', label: '주문명', width: '10%' },
    { key: 'col4', label: '프로그램명', width: '10%' },
    { key: 'col5', label: '대분류', width: '10%' },
    { key: 'col6', label: '중분류', width: '10%' },
    { key: 'col7', label: '구분', width: '10%' },
    { key: 'col8', label: '상품내역', width: '10%' },
    { key: 'col9', label: '제1상회', width: '10%' },
    { key: 'col10', label: '수량', width: '10%' }
  ],
  [{"col0":"스타기업 구내식당","col1":"46,000","col2":"한우마을","col3":"74,000","col4":"행복유통","col5":"76,000","col6":"제일농산","col7":"2,000","col8":"행복고등학교","col9":"배추 10kg","col10":"행복유통","col11":"한우 국거리 1등급"},{"col0":"한우마을","col1":"무농약 당근","col2":"제일농산","col3":"16,000","col4":"청과물센터","col5":"냉동오징어 5kg","col6":"미래중학교","col7":"무농약 당근","col8":"바다수산","col9":"냉동오징어 5kg","col10":"스타기업 구내식당","col11":"63,000"},{"col0":"푸른병원","col1":"22,000","col2":"한우마을","col3":"76,000","col4":"제일농산","col5":"19,000","col6":"A급식소","col7":"무농약 당근","col8":"미래중학교","col9":"배추 10kg","col10":"한우마을","col11":"배추 10kg"},{"col0":"행복고등학교","col1":"4,000","col2":"행복고등학교","col3":"43,000","col4":"행복고등학교","col5":"친환경 감자 10kg","col6":"한우마을","col7":"27,000","col8":"스타기업 구내식당","col9":"37,000","col10":"A급식소","col11":"무농약 당근"},{"col0":"행복유통","col1":"무농약 당근","col2":"미래중학교","col3":"22,000","col4":"한우마을","col5":"59,000","col6":"푸른병원","col7":"냉동오징어 5kg","col8":"바다수산","col9":"한우 국거리 1등급","col10":"청과물센터","col11":"친환경 감자 10kg"},{"col0":"행복고등학교","col1":"93,000","col2":"A급식소","col3":"한우 국거리 1등급","col4":"A급식소","col5":"무농약 당근","col6":"A급식소","col7":"한우 국거리 1등급","col8":"바다수산","col9":"73,000","col10":"행복유통","col11":"냉동오징어 5kg"},{"col0":"행복고등학교","col1":"국내산 양파 1망","col2":"한우마을","col3":"44,000","col4":"A급식소","col5":"31,000","col6":"바다수산","col7":"16,000","col8":"청과물센터","col9":"63,000","col10":"행복유통","col11":"11,000"},{"col0":"청과물센터","col1":"74,000","col2":"스타기업 구내식당","col3":"7,000","col4":"푸른병원","col5":"친환경 감자 10kg","col6":"한우마을","col7":"86,000","col8":"한우마을","col9":"한우 국거리 1등급","col10":"바다수산","col11":"20,000"},{"col0":"행복유통","col1":"냉동오징어 5kg","col2":"행복고등학교","col3":"7,000","col4":"행복유통","col5":"95,000","col6":"행복고등학교","col7":"친환경 감자 10kg","col8":"스타기업 구내식당","col9":"배추 10kg","col10":"한우마을","col11":"국내산 양파 1망"},{"col0":"행복고등학교","col1":"12,000","col2":"바다수산","col3":"53,000","col4":"행복유통","col5":"25,000","col6":"행복고등학교","col7":"친환경 감자 10kg","col8":"청과물센터","col9":"59,000","col10":"미래중학교","col11":"47,000"},{"col0":"미래중학교","col1":"냉동오징어 5kg","col2":"한우마을","col3":"74,000","col4":"청과물센터","col5":"21,000","col6":"제일농산","col7":"한우 국거리 1등급","col8":"미래중학교","col9":"13,000","col10":"청과물센터","col11":"9,000"},{"col0":"청과물센터","col1":"냉동오징어 5kg","col2":"행복유통","col3":"92,000","col4":"미래중학교","col5":"71,000","col6":"바다수산","col7":"국내산 양파 1망","col8":"바다수산","col9":"22,000","col10":"제일농산","col11":"65,000"},{"col0":"A급식소","col1":"무농약 당근","col2":"스타기업 구내식당","col3":"60,000","col4":"한우마을","col5":"무농약 당근","col6":"행복유통","col7":"37,000","col8":"행복고등학교","col9":"79,000","col10":"행복고등학교","col11":"무농약 당근"},{"col0":"행복유통","col1":"냉동오징어 5kg","col2":"한우마을","col3":"한우 국거리 1등급","col4":"미래중학교","col5":"냉동오징어 5kg","col6":"바다수산","col7":"81,000","col8":"바다수산","col9":"냉동오징어 5kg","col10":"푸른병원","col11":"78,000"},{"col0":"미래중학교","col1":"93,000","col2":"제일농산","col3":"친환경 감자 10kg","col4":"미래중학교","col5":"무농약 당근","col6":"바다수산","col7":"한우 국거리 1등급","col8":"A급식소","col9":"72,000","col10":"미래중학교","col11":"한우 국거리 1등급"}]
);

const renderCustStatement = createMockupPage(
  '보고서/현황 / 마감내역', 'fa-clipboard-check', '고객사별 월간 청구액 및 마감 데이터를 확인합니다.',
  [ { label: '마감월', type: 'month' } ],
  [ { label: '월 마감 확정', icon: 'fa-check-circle', class: 'btn-danger' }, { label: '내역서 전송', icon: 'fa-paper-plane', class: 'btn-info' } ],
  [
    { key: 'col0', label: '번호', width: '10%' },
    { key: 'col1', label: '일자', width: '10%' },
    { key: 'col2', label: '고객사명', width: '10%' },
    { key: 'col3', label: '주문명', width: '10%' },
    { key: 'col4', label: '프로그램명', width: '10%' },
    { key: 'col5', label: '대분류', width: '10%' },
    { key: 'col6', label: '중분류', width: '10%' },
    { key: 'col7', label: '구분', width: '10%' },
    { key: 'col8', label: '상품내역', width: '10%' },
    { key: 'col9', label: '제1상회', width: '10%' },
    { key: 'col10', label: '수량', width: '10%' }
  ],
  [{"col0":"바다수산","col1":"배추 10kg","col2":"미래중학교","col3":"냉동오징어 5kg","col4":"스타기업 구내식당","col5":"98,000","col6":"스타기업 구내식당","col7":"3,000","col8":"A급식소","col9":"65,000","col10":"A급식소","col11":"냉동오징어 5kg"},{"col0":"A급식소","col1":"냉동오징어 5kg","col2":"한우마을","col3":"84,000","col4":"청과물센터","col5":"냉동오징어 5kg","col6":"청과물센터","col7":"무농약 당근","col8":"스타기업 구내식당","col9":"14,000","col10":"행복고등학교","col11":"국내산 양파 1망"},{"col0":"바다수산","col1":"한우 국거리 1등급","col2":"행복유통","col3":"무농약 당근","col4":"A급식소","col5":"배추 10kg","col6":"미래중학교","col7":"무농약 당근","col8":"미래중학교","col9":"81,000","col10":"A급식소","col11":"65,000"},{"col0":"푸른병원","col1":"국내산 양파 1망","col2":"행복고등학교","col3":"무농약 당근","col4":"미래중학교","col5":"한우 국거리 1등급","col6":"제일농산","col7":"38,000","col8":"바다수산","col9":"78,000","col10":"A급식소","col11":"냉동오징어 5kg"},{"col0":"제일농산","col1":"무농약 당근","col2":"행복고등학교","col3":"25,000","col4":"청과물센터","col5":"무농약 당근","col6":"행복고등학교","col7":"83,000","col8":"행복고등학교","col9":"냉동오징어 5kg","col10":"한우마을","col11":"무농약 당근"},{"col0":"청과물센터","col1":"88,000","col2":"미래중학교","col3":"배추 10kg","col4":"행복유통","col5":"77,000","col6":"행복유통","col7":"냉동오징어 5kg","col8":"제일농산","col9":"46,000","col10":"푸른병원","col11":"81,000"},{"col0":"푸른병원","col1":"87,000","col2":"행복유통","col3":"친환경 감자 10kg","col4":"A급식소","col5":"98,000","col6":"행복유통","col7":"86,000","col8":"미래중학교","col9":"48,000","col10":"스타기업 구내식당","col11":"30,000"},{"col0":"청과물센터","col1":"2,000","col2":"스타기업 구내식당","col3":"냉동오징어 5kg","col4":"푸른병원","col5":"24,000","col6":"바다수산","col7":"무농약 당근","col8":"제일농산","col9":"배추 10kg","col10":"바다수산","col11":"냉동오징어 5kg"},{"col0":"바다수산","col1":"국내산 양파 1망","col2":"행복고등학교","col3":"친환경 감자 10kg","col4":"청과물센터","col5":"98,000","col6":"A급식소","col7":"배추 10kg","col8":"청과물센터","col9":"무농약 당근","col10":"A급식소","col11":"50,000"},{"col0":"A급식소","col1":"국내산 양파 1망","col2":"행복유통","col3":"10,000","col4":"미래중학교","col5":"냉동오징어 5kg","col6":"행복유통","col7":"8,000","col8":"행복고등학교","col9":"한우 국거리 1등급","col10":"푸른병원","col11":"66,000"},{"col0":"스타기업 구내식당","col1":"친환경 감자 10kg","col2":"한우마을","col3":"친환경 감자 10kg","col4":"푸른병원","col5":"70,000","col6":"행복유통","col7":"22,000","col8":"스타기업 구내식당","col9":"한우 국거리 1등급","col10":"행복유통","col11":"한우 국거리 1등급"},{"col0":"한우마을","col1":"84,000","col2":"A급식소","col3":"냉동오징어 5kg","col4":"푸른병원","col5":"한우 국거리 1등급","col6":"제일농산","col7":"한우 국거리 1등급","col8":"행복고등학교","col9":"83,000","col10":"한우마을","col11":"배추 10kg"},{"col0":"미래중학교","col1":"3,000","col2":"행복유통","col3":"배추 10kg","col4":"A급식소","col5":"55,000","col6":"행복고등학교","col7":"친환경 감자 10kg","col8":"미래중학교","col9":"친환경 감자 10kg","col10":"스타기업 구내식당","col11":"63,000"},{"col0":"푸른병원","col1":"배추 10kg","col2":"행복고등학교","col3":"친환경 감자 10kg","col4":"한우마을","col5":"무농약 당근","col6":"바다수산","col7":"51,000","col8":"푸른병원","col9":"무농약 당근","col10":"제일농산","col11":"냉동오징어 5kg"},{"col0":"행복유통","col1":"냉동오징어 5kg","col2":"행복유통","col3":"무농약 당근","col4":"푸른병원","col5":"23,000","col6":"미래중학교","col7":"배추 10kg","col8":"행복고등학교","col9":"친환경 감자 10kg","col10":"바다수산","col11":"냉동오징어 5kg"}]
);

const renderTaxPrintHistory = createMockupPage(
  '보고서/현황 / 고객 결제 관리', 'fa-credit-card', '고객사의 결제 예정 금액 및 세금계산서 발행 내역을 관리합니다.',
  [ { label: '발행월', type: 'month' }, { label: '계산서상태', type: 'select', options: ['전체', '발행', '미발행'] } ],
  [ { label: '국세청 전송(전자세금계산서)', icon: 'fa-file-invoice-dollar', class: 'btn-primary' } ],
  [
    { key: 'col0', label: '번호', width: '10%' },
    { key: 'col1', label: '관리번호', width: '10%' },
    { key: 'col2', label: '결제여부', width: '10%' },
    { key: 'col3', label: '사업장', width: '10%' },
    { key: 'col4', label: '발행일자', width: '10%' },
    { key: 'col5', label: '구분', width: '10%' },
    { key: 'col6', label: '카드사', width: '10%' },
    { key: 'col7', label: '면세/과세', width: '10%' },
    { key: 'col8', label: '청구/영수', width: '10%' },
    { key: 'col9', label: '고객사', width: '10%' },
    { key: 'col10', label: '사업자번호', width: '10%' },
    { key: 'col11', label: '프로그램명', width: '10%' }
  ],
  [{"col0":"A급식소","col1":"냉동오징어 5kg","col2":"미래중학교","col3":"배추 10kg","col4":"행복고등학교","col5":"69,000","col6":"스타기업 구내식당","col7":"냉동오징어 5kg","col8":"푸른병원","col9":"냉동오징어 5kg","col10":"한우마을","col11":"무농약 당근"},{"col0":"스타기업 구내식당","col1":"배추 10kg","col2":"한우마을","col3":"17,000","col4":"미래중학교","col5":"24,000","col6":"제일농산","col7":"21,000","col8":"바다수산","col9":"4,000","col10":"스타기업 구내식당","col11":"70,000"},{"col0":"바다수산","col1":"76,000","col2":"제일농산","col3":"국내산 양파 1망","col4":"제일농산","col5":"친환경 감자 10kg","col6":"바다수산","col7":"76,000","col8":"행복유통","col9":"무농약 당근","col10":"청과물센터","col11":"26,000"},{"col0":"미래중학교","col1":"15,000","col2":"푸른병원","col3":"국내산 양파 1망","col4":"제일농산","col5":"친환경 감자 10kg","col6":"A급식소","col7":"친환경 감자 10kg","col8":"청과물센터","col9":"한우 국거리 1등급","col10":"청과물센터","col11":"친환경 감자 10kg"},{"col0":"행복유통","col1":"2,000","col2":"미래중학교","col3":"76,000","col4":"행복고등학교","col5":"32,000","col6":"바다수산","col7":"친환경 감자 10kg","col8":"바다수산","col9":"96,000","col10":"A급식소","col11":"100,000"},{"col0":"청과물센터","col1":"95,000","col2":"한우마을","col3":"친환경 감자 10kg","col4":"A급식소","col5":"배추 10kg","col6":"A급식소","col7":"74,000","col8":"미래중학교","col9":"무농약 당근","col10":"A급식소","col11":"친환경 감자 10kg"},{"col0":"한우마을","col1":"33,000","col2":"청과물센터","col3":"국내산 양파 1망","col4":"청과물센터","col5":"7,000","col6":"청과물센터","col7":"24,000","col8":"A급식소","col9":"배추 10kg","col10":"바다수산","col11":"한우 국거리 1등급"},{"col0":"푸른병원","col1":"44,000","col2":"한우마을","col3":"친환경 감자 10kg","col4":"미래중학교","col5":"친환경 감자 10kg","col6":"한우마을","col7":"친환경 감자 10kg","col8":"청과물센터","col9":"99,000","col10":"스타기업 구내식당","col11":"배추 10kg"},{"col0":"A급식소","col1":"한우 국거리 1등급","col2":"바다수산","col3":"5,000","col4":"바다수산","col5":"무농약 당근","col6":"A급식소","col7":"무농약 당근","col8":"한우마을","col9":"12,000","col10":"청과물센터","col11":"47,000"},{"col0":"제일농산","col1":"36,000","col2":"행복고등학교","col3":"친환경 감자 10kg","col4":"행복고등학교","col5":"78,000","col6":"미래중학교","col7":"무농약 당근","col8":"제일농산","col9":"20,000","col10":"바다수산","col11":"냉동오징어 5kg"},{"col0":"행복고등학교","col1":"100,000","col2":"푸른병원","col3":"냉동오징어 5kg","col4":"바다수산","col5":"17,000","col6":"행복유통","col7":"한우 국거리 1등급","col8":"행복고등학교","col9":"57,000","col10":"A급식소","col11":"47,000"},{"col0":"푸른병원","col1":"배추 10kg","col2":"한우마을","col3":"5,000","col4":"제일농산","col5":"93,000","col6":"행복유통","col7":"78,000","col8":"한우마을","col9":"국내산 양파 1망","col10":"스타기업 구내식당","col11":"63,000"},{"col0":"제일농산","col1":"무농약 당근","col2":"행복유통","col3":"무농약 당근","col4":"청과물센터","col5":"19,000","col6":"청과물센터","col7":"국내산 양파 1망","col8":"행복고등학교","col9":"냉동오징어 5kg","col10":"청과물센터","col11":"19,000"},{"col0":"제일농산","col1":"무농약 당근","col2":"청과물센터","col3":"배추 10kg","col4":"한우마을","col5":"친환경 감자 10kg","col6":"행복고등학교","col7":"57,000","col8":"A급식소","col9":"배추 10kg","col10":"미래중학교","col11":"배추 10kg"},{"col0":"A급식소","col1":"56,000","col2":"청과물센터","col3":"배추 10kg","col4":"행복고등학교","col5":"국내산 양파 1망","col6":"스타기업 구내식당","col7":"55,000","col8":"행복유통","col9":"25,000","col10":"바다수산","col11":"34,000"}]
);

const renderPayment = createMockupPage(
  '보고서/현황 / 결제내역', 'fa-receipt', '시스템상 이루어진 온라인 결제 및 무통장 입금 내역입니다.',
  [ { label: '결제일', type: 'date' }, { label: '결제수단', type: 'select', options: ['전체', '신용카드', '무통장입금'] } ],
  [ { label: '엑셀 다운로드', icon: 'fa-file-excel', class: 'btn-success' } ],
  [
    { key: 'col0', label: '결제일자', width: '50%' },
    { key: 'col1', label: '고객사', width: '50%' }
  ],
  [{"col0":"행복유통","col1":"96,000","col2":"A급식소","col3":"무농약 당근","col4":"한우마을","col5":"23,000","col6":"행복유통","col7":"10,000","col8":"한우마을","col9":"44,000","col10":"청과물센터","col11":"7,000"},{"col0":"푸른병원","col1":"국내산 양파 1망","col2":"제일농산","col3":"국내산 양파 1망","col4":"바다수산","col5":"무농약 당근","col6":"행복고등학교","col7":"9,000","col8":"A급식소","col9":"71,000","col10":"미래중학교","col11":"26,000"},{"col0":"제일농산","col1":"66,000","col2":"청과물센터","col3":"친환경 감자 10kg","col4":"푸른병원","col5":"한우 국거리 1등급","col6":"청과물센터","col7":"1,000","col8":"미래중학교","col9":"친환경 감자 10kg","col10":"행복고등학교","col11":"무농약 당근"},{"col0":"A급식소","col1":"93,000","col2":"행복고등학교","col3":"10,000","col4":"행복고등학교","col5":"배추 10kg","col6":"푸른병원","col7":"22,000","col8":"푸른병원","col9":"배추 10kg","col10":"A급식소","col11":"배추 10kg"},{"col0":"푸른병원","col1":"국내산 양파 1망","col2":"바다수산","col3":"6,000","col4":"미래중학교","col5":"무농약 당근","col6":"행복유통","col7":"31,000","col8":"행복고등학교","col9":"94,000","col10":"미래중학교","col11":"43,000"},{"col0":"행복고등학교","col1":"7,000","col2":"푸른병원","col3":"60,000","col4":"제일농산","col5":"54,000","col6":"한우마을","col7":"61,000","col8":"스타기업 구내식당","col9":"배추 10kg","col10":"미래중학교","col11":"무농약 당근"},{"col0":"미래중학교","col1":"19,000","col2":"스타기업 구내식당","col3":"63,000","col4":"행복고등학교","col5":"37,000","col6":"행복고등학교","col7":"냉동오징어 5kg","col8":"바다수산","col9":"34,000","col10":"제일농산","col11":"배추 10kg"},{"col0":"스타기업 구내식당","col1":"친환경 감자 10kg","col2":"스타기업 구내식당","col3":"52,000","col4":"제일농산","col5":"21,000","col6":"제일농산","col7":"49,000","col8":"푸른병원","col9":"93,000","col10":"A급식소","col11":"23,000"},{"col0":"한우마을","col1":"3,000","col2":"제일농산","col3":"국내산 양파 1망","col4":"행복유통","col5":"100,000","col6":"청과물센터","col7":"18,000","col8":"미래중학교","col9":"41,000","col10":"푸른병원","col11":"94,000"},{"col0":"한우마을","col1":"15,000","col2":"푸른병원","col3":"무농약 당근","col4":"푸른병원","col5":"한우 국거리 1등급","col6":"한우마을","col7":"친환경 감자 10kg","col8":"푸른병원","col9":"83,000","col10":"한우마을","col11":"냉동오징어 5kg"},{"col0":"바다수산","col1":"냉동오징어 5kg","col2":"한우마을","col3":"92,000","col4":"행복고등학교","col5":"냉동오징어 5kg","col6":"행복고등학교","col7":"배추 10kg","col8":"행복고등학교","col9":"한우 국거리 1등급","col10":"한우마을","col11":"국내산 양파 1망"},{"col0":"청과물센터","col1":"배추 10kg","col2":"A급식소","col3":"64,000","col4":"스타기업 구내식당","col5":"냉동오징어 5kg","col6":"미래중학교","col7":"41,000","col8":"스타기업 구내식당","col9":"무농약 당근","col10":"한우마을","col11":"63,000"},{"col0":"행복유통","col1":"한우 국거리 1등급","col2":"한우마을","col3":"37,000","col4":"제일농산","col5":"친환경 감자 10kg","col6":"바다수산","col7":"92,000","col8":"푸른병원","col9":"37,000","col10":"A급식소","col11":"40,000"},{"col0":"미래중학교","col1":"53,000","col2":"바다수산","col3":"90,000","col4":"한우마을","col5":"4,000","col6":"푸른병원","col7":"한우 국거리 1등급","col8":"한우마을","col9":"63,000","col10":"한우마을","col11":"배추 10kg"},{"col0":"미래중학교","col1":"국내산 양파 1망","col2":"한우마을","col3":"친환경 감자 10kg","col4":"행복고등학교","col5":"81,000","col6":"바다수산","col7":"배추 10kg","col8":"푸른병원","col9":"냉동오징어 5kg","col10":"스타기업 구내식당","col11":"11,000"}]
);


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
