// public/js/components/grid.js
class DataGrid {
  constructor(containerId, options) {
    this.container = typeof containerId === 'string' ? document.getElementById(containerId) : containerId;
    this.options = {
      columns: [],
      data: [],
      selectable: false,
      onRowClick: null,
      onRowDblClick: null,
      ...options
    };
    this.selectedItems = new Set();
    this.render();
  }

  setData(data) {
    this.options.data = data;
    this.selectedItems.clear();
    this.renderBody();
  }

  getSelected() {
    return this.options.data.filter((_, idx) => this.selectedItems.has(idx));
  }
  
  clearSelection() {
    this.selectedItems.clear();
    this.renderBody();
  }

  render() {
    this.container.innerHTML = `
      <div class="grid-wrap">
        <table class="data-grid">
          <thead>
            <tr>
              ${this.options.selectable ? '<th style="width: 40px"><input type="checkbox" id="grid-select-all"></th>' : ''}
              ${this.options.columns.map(c => `<th style="width: ${c.width || 'auto'}">${c.title}</th>`).join('')}
            </tr>
          </thead>
          <tbody></tbody>
        </table>
      </div>
    `;

    if (this.options.selectable) {
      this.container.querySelector('#grid-select-all').addEventListener('change', (e) => {
        if (e.target.checked) {
          this.options.data.forEach((_, idx) => this.selectedItems.add(idx));
        } else {
          this.selectedItems.clear();
        }
        this.renderBody();
      });
    }

    this.tbody = this.container.querySelector('tbody');
    this.renderBody();
  }

  renderBody() {
    if (!this.tbody) return;
    
    if (this.options.data.length === 0) {
      this.tbody.innerHTML = `<tr><td colspan="${this.options.columns.length + (this.options.selectable ? 1 : 0)}" class="empty">데이터가 없습니다.</td></tr>`;
      return;
    }

    this.tbody.innerHTML = this.options.data.map((row, idx) => {
      const isSelected = this.selectedItems.has(idx);
      let html = `<tr data-idx="${idx}" class="${isSelected ? 'selected' : ''}">`;
      
      if (this.options.selectable) {
        html += `<td class="text-center"><input type="checkbox" class="grid-row-select" ${isSelected ? 'checked' : ''}></td>`;
      }

      html += this.options.columns.map(col => {
        let val = row[col.field] !== undefined ? row[col.field] : '';
        if (col.template) val = col.template(row);
        else if (col.type === 'number') val = Number(val).toLocaleString();
        
        return `<td class="${col.align ? 'text-' + col.align : ''}">${val}</td>`;
      }).join('');
      
      html += '</tr>';
      return html;
    }).join('');

    // Event listeners
    this.tbody.querySelectorAll('tr').forEach(tr => {
      tr.addEventListener('click', (e) => {
        const idx = parseInt(tr.dataset.idx);
        
        if (this.options.selectable) {
          // Checkbox click handled separately if clicking directly on checkbox
          if (e.target.type !== 'checkbox') {
             if (this.selectedItems.has(idx)) this.selectedItems.delete(idx);
             else this.selectedItems.add(idx);
             this.renderBody();
          }
        }

        if (this.options.onRowClick) this.options.onRowClick(this.options.data[idx], idx);
      });

      if (this.options.selectable) {
        const cb = tr.querySelector('.grid-row-select');
        if (cb) {
          cb.addEventListener('change', (e) => {
             const idx = parseInt(tr.dataset.idx);
             if (e.target.checked) this.selectedItems.add(idx);
             else this.selectedItems.delete(idx);
             tr.classList.toggle('selected', e.target.checked);
          });
        }
      }

      if (this.options.onRowDblClick) {
        tr.addEventListener('dblclick', () => {
          const idx = parseInt(tr.dataset.idx);
          this.options.onRowDblClick(this.options.data[idx], idx);
        });
      }
    });
    
    // Update select all checkbox state
    if (this.options.selectable) {
        const selectAllCb = this.container.querySelector('#grid-select-all');
        if (selectAllCb) {
            selectAllCb.checked = this.options.data.length > 0 && this.selectedItems.size === this.options.data.length;
        }
    }
  }
}
