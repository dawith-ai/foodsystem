// public/js/pages/login.js
const renderLogin = () => {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div id="login-page">
      <div class="login-box">
        <div class="login-logo">
          <div class="login-logo-img">
            <i class="fas fa-leaf"></i>
          </div>
          <h1>식자재 수발주 시스템</h1>
          <p>미래푸드시스템</p>
        </div>
        <form class="login-form" id="login-form">
          <div class="form-group">
            <label>아이디</label>
            <div class="input-wrap">
              <i class="fas fa-user"></i>
              <input type="text" id="login-id" placeholder="아이디를 입력하세요" required value="admin">
            </div>
          </div>
          <div class="form-group">
            <label>비밀번호</label>
            <div class="input-wrap">
              <i class="fas fa-lock"></i>
              <input type="password" id="login-pw" placeholder="비밀번호를 입력하세요" required value="1234">
            </div>
          </div>
          <div class="login-error" id="login-error"></div>
          <button type="submit" class="btn login-btn">로그인</button>
        </form>
      </div>
    </div>
  `;

  document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('login-id').value;
    const pw = document.getElementById('login-pw').value;
    const errEl = document.getElementById('login-error');
    
    try {
      const btn = e.target.querySelector('button');
      btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> 로그인 중...';
      btn.disabled = true;
      
      await api.login(id, pw);
      Toast.success('로그인 되었습니다.');
      window.location.hash = '#'; // 메인으로 이동
    } catch (err) {
      errEl.textContent = err.message;
      errEl.style.display = 'block';
    } finally {
      const btn = e.target.querySelector('button');
      btn.innerHTML = '로그인';
      btn.disabled = false;
    }
  });
};
