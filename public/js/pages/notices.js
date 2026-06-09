// public/js/pages/notices.js
const renderNotices = (contentArea) => {
  contentArea.innerHTML = `
    <div class="page-title-bar">
      <div class="page-title-icon"><i class="fas fa-bullhorn"></i></div>
      <div class="page-title-text">
        <h2>게시판</h2>
        <p>공지사항 및 시스템 안내</p>
      </div>
    </div>
    <div class="generic-page">
      <div class="card">
        <div class="card-body">
          <div class="empty">
            <i class="fas fa-tools"></i>
            <h3>게시판 기능 준비 중</h3>
            <p>이 페이지는 구현 예정입니다.</p>
          </div>
        </div>
      </div>
    </div>
  `;
};
