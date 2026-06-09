// public/js/pages/materialOrder.js
let productGrid, orderGrid;
let currentOrderId = '';
let currentProducts = [];

const renderMaterialOrder = async (contentArea) => {
  contentArea.innerHTML = `
    <div class="page-title-bar">
      <div class="page-title-icon"><i class="fas fa-box-open"></i></div>
      <div class="page-title-text">
        <h2>식자재주문</h2>
        <p>식자재주문을 관리하는 화면</p>
      </div>
      <div class="page-title-actions">
        <button class="btn-favorite"><i class="fas fa-star"></i></button>
      </div>
    </div>
    <div class="page-content material-order-layout">
      <!-- 좌측 검색 및 상품 목록 -->
      <div class="left-panel">
        <div class="search-bar">
          <div class="search-row">
            <span class="search-label">주문명</span>
            <select id="mo-order-id" class="search-select">
              <option value="">(신규 주문)</option>
            </select>
            <span class="search-label" style="margin-left: 8px">입고일</span>
            <input type="date" id="mo-housing-date" class="search-input" value="${new Date().toISOString().slice(0, 10)}">
          </div>
          <div class="search-row">
            <span class="search-label">지난주문</span>
            <select id="mo-prev-order" class="search-select">
              <option value="">선택하세요</option>
            </select>
            <button class="btn btn-info btn-sm" id="mo-btn-prev"><i class="fas fa-history"></i> 지난주문조회</button>
          </div>
          <div class="search-row">
            <span class="search-label">상품검색</span>
            <input type="text" id="mo-keyword" class="search-input" placeholder="상품명 또는 코드">
            <label style="display:flex; align-items:center; gap:4px; font-size:11px; margin-left:8px;">
              <input type="checkbox" id="mo-fav-only"> 즐겨찾기
            </label>
          </div>
        </div>
        <div class="more-search-toggle" id="mo-toggle-search">
          <i class="fas fa-caret-down"></i> 고급 검색 옵션
        </div>
        <div class="more-search-area" id="mo-more-search">
          <div class="search-row">
            <span class="search-label">카테고리</span>
            <select id="mo-cat" class="search-select"><option value="">전체</option></select>
            <span class="search-label">제조사</span>
            <select id="mo-maker" class="search-select"><option value="">전체</option></select>
          </div>
          <div class="search-row">
            <span class="search-label">공급업체</span>
            <select id="mo-store" class="search-select"><option value="">전체</option></select>
            <span class="search-label">알레르기</span>
            <select id="mo-allergen" class="search-select"><option value="">전체</option></select>
          </div>
        </div>
        
        <div class="order-actions" style="justify-content: flex-end; padding: 4px 8px;">
          <button class="btn btn-outline btn-sm" id="mo-btn-reset"><i class="fas fa-undo"></i> 초기화</button>
          <button class="btn btn-primary btn-sm" id="mo-btn-search"><i class="fas fa-search"></i> 조회</button>
          <button class="btn btn-success btn-sm" id="mo-btn-add"><i class="fas fa-shopping-cart"></i> 담기</button>
        </div>

        <div class="product-grid-header">
          <div class="col-star"><i class="fas fa-star"></i></div>
          <div class="col-code">상품코드</div>
          <div class="col-name">상품명/규격</div>
          <div class="col-price">단가</div>
        </div>
        <div class="product-list" id="mo-product-list">
           <!-- Rendered via JS -->
           <div class="loading">상품을 검색해주세요.</div>
        </div>
      </div>

      <div class="splitter" id="mo-splitter"></div>

      <!-- 우측 주문 상세 -->
      <div class="right-panel">
        <div class="order-stats">
          <div class="stat-item">
            <div class="stat-label">주문금액 / 부가세</div>
            <div class="stat-value"><span id="stat-price">0</span> / <span id="stat-tax">0</span></div>
          </div>
          <div class="stat-item">
            <div class="stat-label">주문건수</div>
            <div class="stat-value blue" id="stat-count">0건</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">총합계</div>
            <div class="stat-value green" id="stat-total">0</div>
          </div>
        </div>
        <div class="order-actions">
          <button class="btn btn-success" id="mo-btn-save"><i class="fas fa-check"></i> 주문저장</button>
          <button class="btn btn-danger" id="mo-btn-del-item"><i class="fas fa-trash"></i> 선택삭제</button>
          <div style="margin-left:auto; display:flex; gap:8px;">
            <button class="btn btn-info" id="mo-btn-order-complete"><i class="fas fa-paper-plane"></i> 발주확정</button>
          </div>
        </div>
        <div class="order-grid-wrap" id="mo-order-grid"></div>
      </div>
    </div>
  `;

  // Init Grids
  orderGrid = new DataGrid('mo-order-grid', {
    selectable: true,
    columns: [
      { field: 'status', title: '상태', align: 'center', width: '70px', template: r => {
        if(r.status === '주문완료') return '<span class="badge badge-complete">주문완료</span>';
        if(r.status === '마감') return '<span class="badge badge-closed">마감</span>';
        return `<span class="badge badge-normal">${r.status}</span>`;
      }},
      { field: 'product_name', title: '상품내역', template: r => `
        <div class="order-product-name">${r.product_name}</div>
        <div class="order-product-sub">${r.standard_name} / ${r.store || '지정안됨'}</div>
      `},
      { field: 'order_count', title: '수량', align: 'center', width: '80px', template: r => `
        <input type="number" min="1" value="${r.order_count}" class="order-qty-input" data-id="${r.id}">
      `},
      { field: 'unit_id_name', title: '단위', align: 'center', width: '50px' },
      { field: 'lead_time', title: '리드타임', align: 'center', width: '80px', template: r => `<span class="order-product-sub">${r.lead_time || '-'}</span>` },
      { field: 'tax_type', title: '과세', align: 'center', width: '50px', template: r => r.add_tax > 0 ? '과세' : '면세' },
      { field: 'unit_price', title: '단가', align: 'right', type: 'number', width: '70px' },
      { field: 'add_tax', title: '부가세', align: 'right', type: 'number', width: '60px' },
      { field: 'total_price', title: '합계', align: 'right', type: 'number', width: '80px', template: r => `<b class="num">${Number(r.total_price).toLocaleString()}</b>` }
    ]
  });

  // Events
  document.getElementById('mo-toggle-search').addEventListener('click', (e) => {
    const area = document.getElementById('mo-more-search');
    area.classList.toggle('open');
    const icon = e.currentTarget.querySelector('i');
    icon.className = area.classList.contains('open') ? 'fas fa-caret-up' : 'fas fa-caret-down';
  });

  document.getElementById('mo-btn-search').addEventListener('click', searchProducts);
  document.getElementById('mo-keyword').addEventListener('keypress', (e) => e.key === 'Enter' && searchProducts());
  
  document.getElementById('mo-btn-add').addEventListener('click', addToOrder);
  document.getElementById('mo-btn-del-item').addEventListener('click', deleteOrderItems);
  document.getElementById('mo-btn-save').addEventListener('click', saveOrder);
  document.getElementById('mo-order-id').addEventListener('change', (e) => loadOrder(e.target.value));

  // Initialize data
  await loadMetadata();
  await loadOrdersList();
  
  // Set default state
  searchProducts();
};

// --- API Calls & Logic --- //

async function loadMetadata() {
  try {
    const [cats, stores] = await Promise.all([
      api.get('/categories'),
      api.get('/stores')
    ]);
    
    const catSel = document.getElementById('mo-cat');
    cats.forEach(c => catSel.add(new Option(c.sort_name, c.sort_id)));
    
    const storeSel = document.getElementById('mo-store');
    stores.forEach(s => storeSel.add(new Option(s.business_name, s.business_code)));
  } catch(e) {
    console.error('Failed to load metadata', e);
  }
}

async function loadOrdersList() {
  try {
    const orders = await api.get('/orders');
    const sel = document.getElementById('mo-order-id');
    const prevSel = document.getElementById('mo-prev-order');
    
    // Reset options
    sel.innerHTML = '<option value="">(신규 주문)</option>';
    prevSel.innerHTML = '<option value="">선택하세요</option>';
    
    orders.forEach(o => {
      const txt = `[${o.housing_date}] ${o.order_name}`;
      sel.add(new Option(txt, o.order_id));
      prevSel.add(new Option(txt, o.order_id));
    });
    
    if (orders.length > 0) {
      sel.value = orders[0].order_id;
      loadOrder(orders[0].order_id);
    }
  } catch(e) {
    Toast.error('주문 목록을 불러오지 못했습니다.');
  }
}

async function searchProducts() {
  const kw = document.getElementById('mo-keyword').value;
  const cat = document.getElementById('mo-cat').value;
  const store = document.getElementById('mo-store').value;
  const listEl = document.getElementById('mo-product-list');
  
  listEl.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> 검색 중...</div>';
  
  try {
    let url = `/products?product_name=${encodeURIComponent(kw)}`;
    if (cat) url += `&sort_id=${cat}`;
    if (store) url += `&store_code=${store}`;
    
    currentProducts = await api.get(url);
    renderProductList();
  } catch(e) {
    listEl.innerHTML = '<div class="empty">검색 실패</div>';
    Toast.error('상품 검색에 실패했습니다.');
  }
}

function renderProductList() {
  const listEl = document.getElementById('mo-product-list');
  if (currentProducts.length === 0) {
    listEl.innerHTML = '<div class="empty"><i class="fas fa-box-open"></i>검색 결과가 없습니다.</div>';
    return;
  }
  
  listEl.innerHTML = currentProducts.map((p, idx) => `
    <div class="product-row" data-idx="${idx}">
      <div class="col-star ${Math.random() > 0.8 ? 'fav' : ''}"><i class="fas fa-star"></i></div>
      <div class="col-code">
        <div style="font-weight:600; font-size:11px">${p.product_code}</div>
        <div class="product-lead">${p.full_lead_time || ''}</div>
      </div>
      <div class="col-img">
        <div class="img-placeholder"><i class="fas fa-image"></i></div>
      </div>
      <div class="col-name">
        <div class="product-name-main">${p.product_name}</div>
        <div class="product-name-sub">${p.standard_name} / ${p.unit_id_name} / ${p.origin}</div>
      </div>
      <div class="col-price num">${Number(p.unit_price).toLocaleString()}</div>
    </div>
  `).join('');
  
  listEl.querySelectorAll('.product-row').forEach(row => {
    row.addEventListener('click', () => {
      row.classList.toggle('selected');
    });
    // DblClick to directly add
    row.addEventListener('dblclick', async () => {
      const p = currentProducts[row.dataset.idx];
      await addSpecificProductToOrder(p);
    });
  });
}

async function loadOrder(orderId) {
  currentOrderId = orderId;
  if (!orderId) {
    orderGrid.setData([]);
    updateStats(0, 0, 0);
    return;
  }
  
  try {
    const data = await api.get(`/orders/${orderId}`);
    document.getElementById('mo-housing-date').value = data.housing_date;
    orderGrid.setData(data.items);
    updateStats(data.totalPrice, data.totalTax, data.items.length);
    bindQtyInputs();
  } catch(e) {
    Toast.error('주문 상세를 불러오지 못했습니다.');
  }
}

function updateStats(price, tax, count) {
  document.getElementById('stat-price').textContent = Number(price).toLocaleString();
  document.getElementById('stat-tax').textContent = Number(tax).toLocaleString();
  document.getElementById('stat-total').textContent = Number(price + tax).toLocaleString();
  document.getElementById('stat-count').textContent = `${count}건`;
}

async function addToOrder() {
  if (!currentOrderId) {
    // Create new order first
    try {
      const date = document.getElementById('mo-housing-date').value;
      const res = await api.post('/orders', { housing_date: date });
      currentOrderId = res.order_id;
      // Refresh list and select it
      await loadOrdersList();
      document.getElementById('mo-order-id').value = currentOrderId;
      Toast.success('새 주문이 생성되었습니다.');
    } catch(e) {
      return Toast.error('주문 생성 실패');
    }
  }
  
  const selectedRows = document.querySelectorAll('.product-row.selected');
  if (selectedRows.length === 0) return Toast.warning('추가할 상품을 선택하세요.');
  
  const itemsToAdd = Array.from(selectedRows).map(row => {
    const p = currentProducts[row.dataset.idx];
    return { product_code: p.product_code, order_count: 1 };
  });
  
  try {
    await api.post(`/orders/${currentOrderId}/items`, itemsToAdd);
    Toast.success(`${itemsToAdd.length}개 상품이 장바구니에 담겼습니다.`);
    // clear selection
    selectedRows.forEach(r => r.classList.remove('selected'));
    await loadOrder(currentOrderId);
  } catch(e) {
    Toast.error('상품 추가 실패');
  }
}

async function addSpecificProductToOrder(product) {
   if (!currentOrderId) {
     return Toast.warning('주문을 먼저 생성하거나 선택해주세요.');
   }
   try {
    await api.post(`/orders/${currentOrderId}/items`, [{ product_code: product.product_code, order_count: 1 }]);
    Toast.success(`${product.product_name} 추가됨`);
    await loadOrder(currentOrderId);
  } catch(e) {
    Toast.error('상품 추가 실패');
  }
}

async function deleteOrderItems() {
  const selected = orderGrid.getSelected();
  if (selected.length === 0) return Toast.warning('삭제할 품목을 선택하세요.');
  
  if (!confirm(`선택한 ${selected.length}개 품목을 삭제하시겠습니까?`)) return;
  
  try {
    for (const item of selected) {
      await api.del(`/orders/${currentOrderId}/items/${item.id}`);
    }
    Toast.success('삭제되었습니다.');
    await loadOrder(currentOrderId);
  } catch(e) {
    Toast.error('삭제 중 오류가 발생했습니다.');
  }
}

function bindQtyInputs() {
  document.querySelectorAll('.order-qty-input').forEach(input => {
    input.addEventListener('change', async (e) => {
      const itemId = e.target.dataset.id;
      const qty = parseInt(e.target.value) || 1;
      
      try {
        await api.put(`/orders/${currentOrderId}/items/${itemId}`, { order_count: qty });
        await loadOrder(currentOrderId);
      } catch(err) {
        Toast.error('수량 변경 실패');
      }
    });
  });
}

async function saveOrder() {
  if (!currentOrderId) return;
  try {
    const date = document.getElementById('mo-housing-date').value;
    await api.put(`/orders/${currentOrderId}`, { housing_date: date });
    Toast.success('주문 정보가 저장되었습니다.');
  } catch(e) {
    Toast.error('저장 실패');
  }
}
