// public/js/components/modal.js
const Modal = {
  show: (title, content, options = {}) => {
    const existing = document.getElementById('global-modal');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'global-modal';
    
    let footerHtml = '';
    if (options.buttons) {
      footerHtml = `
        <div class="modal-footer">
          ${options.buttons.map((b, i) => `<button type="button" class="btn ${b.class || 'btn-outline'}" id="modal-btn-${i}">${b.text}</button>`).join('')}
        </div>
      `;
    }

    overlay.innerHTML = `
      <div class="modal" style="width: ${options.width || '500px'}">
        <div class="modal-header">
          <div class="modal-title">${title}</div>
          <i class="fas fa-times modal-close" id="modal-close-icon"></i>
        </div>
        <div class="modal-body">
          ${content}
        </div>
        ${footerHtml}
      </div>
    `;

    document.body.appendChild(overlay);

    // Event listeners
    const closeBtn = overlay.querySelector('#modal-close-icon');
    if (closeBtn) closeBtn.addEventListener('click', () => Modal.close());
    
    // Close on overlay click if configured
    if (options.closeOnOverlay) {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) Modal.close();
        });
    }

    if (options.buttons) {
      options.buttons.forEach((b, i) => {
        const btn = overlay.querySelector(`#modal-btn-${i}`);
        if (btn && b.onClick) {
          btn.addEventListener('click', () => b.onClick(Modal.close));
        } else if (btn) {
          btn.addEventListener('click', () => Modal.close());
        }
      });
    }
  },
  
  close: () => {
    const el = document.getElementById('global-modal');
    if (el) {
        el.style.animation = 'fadeOut 0.2s';
        setTimeout(() => el.remove(), 180);
    }
  }
};
