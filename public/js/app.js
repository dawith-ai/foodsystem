const renderPlaceholder = (title, icon, desc) => (contentArea) => {
  contentArea.innerHTML = `
    <div class="page-title-bar">
      <div class="page-title-icon"><i class="fas ${icon}"></i></div>
      <div class="page-title-text">
        <h2>${title}</h2>
        <p>${desc}</p>
      </div>
    </div>
    <div class="generic-page">
      <div class="card">
        <div class="card-body">
          <div class="empty">
            <i class="fas fa-tools"></i>
            <h3>기능 준비 중</h3>
            <p>이 페이지는 구현 예정입니다. 백엔드 API 연동이 필요합니다.</p>
          </div>
        </div>
      </div>
    </div>
  `;
};

const routes = {
  'login': renderLogin,
  'materialOrder': renderMaterialOrder,
  
  // 기초등록
  'program': renderProgram,
  'productsCust': renderProductsCust,
  
  // 업무처리
  'materialOrderMDS': renderMaterialOrderMDS,
  'materialOrderAuto': renderMaterialOrderAuto,
  'holidayDispatch': renderHolidayDispatch,
  'menus': renderMenus,
  'carte': renderCarte,
  'productCert': renderProductCert,
  
  // 보고서/현황
  'printManagement': renderPrintManagement,
  'custOrderList': renderCustOrderList,
  'custStatement': renderCustStatement,
  'taxPrintHistory': renderTaxPrintHistory,
  'payment': renderPayment,
  
  // 게시판
  'board_notice': renderBoardNotice,
  'board_faq': renderBoardFaq,
  'board_data': renderBoardData
};

const initApp = () => {
  const token = api.getToken();
  const hash = window.location.hash.slice(1) || '';
  
  if (!token) {
    if (hash !== 'login') window.location.hash = 'login';
    renderLogin();
    return;
  }

  if (hash === 'login' || hash === '') {
    window.location.hash = 'materialOrder';
    return;
  }

  renderLayout();
  const pageContent = document.getElementById('main-content');
  const route = routes[hash] || routes['materialOrder'];
  
  // Sidebar active state
  document.querySelectorAll('.sidebar-item').forEach(el => {
    el.classList.toggle('active', el.getAttribute('href') === `#${hash}`);
  });
  
  route(pageContent);
};

const renderLayout = () => {
  const app = document.getElementById('app');
  const user = api.getUser();
  
  // Only render if not already rendered
  if (document.getElementById('main-layout')) return;

  app.innerHTML = `
    <div id="main-layout">
      <!-- SIDEBAR -->
      <aside class="sidebar">
        <div class="sidebar-logo">
          <div class="sidebar-logo-icon"><i class="fas fa-leaf"></i></div>
          <div class="sidebar-logo-text">
            <strong>미래푸드시스템</strong>
            <span>식자재 수발주 시스템</span>
          </div>
        </div>
        <nav class="sidebar-nav">
          <div class="sidebar-section">
            <div class="sidebar-heading">기초등록</div>
            <a href="#program" class="sidebar-item">
              <i class="pe-7s-display1"></i><span>프로그램관리</span>
            </a>
            <a href="#productsCust" class="sidebar-item">
              <i class="pe-7s-display2"></i><span>상품조회</span>
            </a>
          </div>
          <div class="sidebar-section">
            <div class="sidebar-heading">업무처리</div>
            <a href="#materialOrder" class="sidebar-item active">
              <i class="pe-7s-plugin"></i><span>식자재주문</span>
            </a>
            <a href="#materialOrderMDS" class="sidebar-item">
              <i class="pe-7s-display2"></i><span>미단식 자동발주</span>
            </a>
            <a href="#materialOrderAuto" class="sidebar-item">
              <i class="pe-7s-display2"></i><span>식단식수 자동발주</span>
            </a>
            <a href="#holidayDispatch" class="sidebar-item">
              <i class="pe-7s-display2"></i><span>휴일 배송 신청</span>
            </a>
            <a href="#menus" class="sidebar-item">
              <i class="pe-7s-display2"></i><span>식단표메뉴관리</span>
            </a>
            <a href="#carte" class="sidebar-item">
              <i class="pe-7s-display2"></i><span>식단표관리</span>
            </a>
            <a href="#productCert" class="sidebar-item">
              <i class="pe-7s-display2"></i><span>증명서 및 이력조회</span>
            </a>
          </div>
          <div class="sidebar-section">
            <div class="sidebar-heading">보고서/현황</div>
            <a href="#printManagement" class="sidebar-item">
              <i class="pe-7s-display2"></i><span>출력관리</span>
            </a>
            <a href="#custOrderList" class="sidebar-item">
              <i class="pe-7s-display2"></i><span>주문내역</span>
            </a>
            <a href="#custStatement" class="sidebar-item">
              <i class="pe-7s-display2"></i><span>마감내역</span>
            </a>
            <a href="#taxPrintHistory" class="sidebar-item">
              <i class="pe-7s-display2"></i><span>고객 결제 관리</span>
            </a>
            <a href="#payment" class="sidebar-item">
              <i class="pe-7s-display2"></i><span>결제내역</span>
            </a>
          </div>
          <div class="sidebar-section">
            <div class="sidebar-heading">게시판</div>
            <a href="#board_notice" class="sidebar-item">
              <i class="pe-7s-plugin"></i><span>공지사항</span>
            </a>
            <a href="#board_faq" class="sidebar-item">
              <i class="pe-7s-hammer"></i><span>FAQ</span>
            </a>
            <a href="#board_data" class="sidebar-item">
              <i class="pe-7s-gift"></i><span>자료실</span>
            </a>
          </div>
          <div class="sidebar-section">
            <div class="sidebar-heading">보조관리</div>
            <div class="sidebar-heading" style="margin-top: 10px;">설정</div>
          </div>
        </nav>
      </aside>

      <!-- MAIN AREA -->
      <main class="main-area">
        <header class="app-header">
          <!-- Top Menu -->
          <nav class="header-nav">
            <div class="header-nav-item">
              <i class="fas fa-folder-open"></i> 기초등록 <i class="fas fa-chevron-down arrow"></i>
              <div class="header-dropdown">
                <a href="#program" class="dropdown-item"><i class="fas fa-cogs"></i>프로그램관리</a>
                <a href="#productsCust" class="dropdown-item"><i class="fas fa-search"></i>상품조회</a>
              </div>
            </div>
            <div class="header-nav-item">
              <i class="fas fa-tasks"></i> 업무처리 <i class="fas fa-chevron-down arrow"></i>
              <div class="header-dropdown">
                <a href="#materialOrder" class="dropdown-item"><i class="fas fa-box-open"></i>식자재주문</a>
                <a href="#materialOrderMDS" class="dropdown-item"><i class="fas fa-magic"></i>미단식 자동발주</a>
                <a href="#materialOrderAuto" class="dropdown-item"><i class="fas fa-magic"></i>식단식수 자동발주</a>
                <a href="#holidayDispatch" class="dropdown-item"><i class="fas fa-calendar-alt"></i>휴일 배송 신청</a>
                <a href="#menus" class="dropdown-item"><i class="fas fa-list-alt"></i>식단표메뉴관리</a>
                <a href="#carte" class="dropdown-item"><i class="fas fa-calendar-check"></i>식단표관리</a>
                <a href="#productCert" class="dropdown-item"><i class="fas fa-certificate"></i>증명서 및 이력조회</a>
              </div>
            </div>
            <div class="header-nav-item">
              <i class="fas fa-chart-pie"></i> 보고서/현황 <i class="fas fa-chevron-down arrow"></i>
              <div class="header-dropdown">
                <a href="#printManagement" class="dropdown-item"><i class="fas fa-print"></i>출력관리</a>
                <a href="#custOrderList" class="dropdown-item"><i class="fas fa-file-invoice"></i>주문내역</a>
                <a href="#custStatement" class="dropdown-item"><i class="fas fa-clipboard-check"></i>마감내역</a>
                <a href="#taxPrintHistory" class="dropdown-item"><i class="fas fa-credit-card"></i>고객 결제 관리</a>
                <a href="#payment" class="dropdown-item"><i class="fas fa-receipt"></i>결제내역</a>
              </div>
            </div>
            <div class="header-nav-item">
              <i class="fas fa-bullhorn"></i> 게시판 <i class="fas fa-chevron-down arrow"></i>
              <div class="header-dropdown">
                <a href="#board_notice" class="dropdown-item"><i class="fas fa-bullhorn"></i>공지사항</a>
                <a href="#board_faq" class="dropdown-item"><i class="fas fa-question-circle"></i>FAQ</a>
                <a href="#board_data" class="dropdown-item"><i class="fas fa-folder-open"></i>자료실</a>
              </div>
            </div>
          </nav>
          
          <div class="header-right">
            <div class="header-user">
              <div class="header-avatar">${user ? user.user_name.charAt(0) : 'U'}</div>
              <div class="header-user-info">
                <div class="header-user-name">${user ? user.user_name : '사용자'}</div>
                <div class="header-user-role">${user && user.role === 'C001' ? '시스템 관리자' : '일반 사용자'}</div>
              </div>
              <div class="user-dropdown">
                <div class="user-dropdown-item"><i class="fas fa-user-circle"></i> 내 정보</div>
                <div class="user-dropdown-item"><i class="fas fa-cog"></i> 설정</div>
                <div class="dropdown-divider"></div>
                <div class="user-dropdown-item" id="btn-logout" style="color:var(--danger)"><i class="fas fa-sign-out-alt"></i> 로그아웃</div>
              </div>
            </div>
          </div>
        </header>

        <!-- PAGE CONTENT -->
        <div id="main-content" class="page-content"></div>
      </main>
    </div>
  `;

  document.getElementById('btn-logout').addEventListener('click', () => {
    if (confirm('로그아웃 하시겠습니까?')) {
      api.logout();
    }
  });
};

window.addEventListener('hashchange', initApp);
window.addEventListener('DOMContentLoaded', initApp);
