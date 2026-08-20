/**
 * Work Report & Attendance Viewer Application
 * Pure Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {

  // June 2026 Data Source (1 to 30 June 2026)
  const juneData = [
    {
      date: '01',
      day: 'Monday',
      month: 'June 2026',
      fullDate: '01 June 2026',
      type: 'work',
      statusLabel: 'Work Report',
      badgeClass: 'badge-work',
      title: 'Work Report: 1 June 2026',
      note: 'Attached work report submitted for today.',
      mediaType: 'image',
      mediaFile: 'june 1 to 4.jpeg'
    },
    {
      date: '02',
      day: 'Tuesday',
      month: 'June 2026',
      fullDate: '02 June 2026',
      type: 'work',
      statusLabel: 'Work Report',
      badgeClass: 'badge-work',
      title: 'Work Report: 2 June 2026',
      note: 'Attached work report submitted for 2 June.',
      mediaType: 'image',
      mediaFile: 'june 1 to 4.jpeg'
    },
    {
      date: '03',
      day: 'Wednesday',
      month: 'June 2026',
      fullDate: '03 June 2026',
      type: 'work',
      statusLabel: 'Work Report',
      badgeClass: 'badge-work',
      title: 'Work Report: 3 June 2026',
      note: 'Attached work report submitted for 3 June.',
      mediaType: 'image',
      mediaFile: 'june 1 to 4.jpeg'
    },
    {
      date: '04',
      day: 'Thursday',
      month: 'June 2026',
      fullDate: '04 June 2026',
      type: 'work',
      statusLabel: 'Work Report',
      badgeClass: 'badge-work',
      title: 'Work Report: 04 June 2026',
      note: 'Attached work report submitted for 4 June.',
      mediaType: 'image',
      mediaFile: 'june 1 to 4.jpeg'
    },
    {
      date: '05',
      day: 'Friday',
      month: 'June 2026',
      fullDate: '05 June 2026',
      type: 'pdf',
      statusLabel: 'PDF Work Report',
      badgeClass: 'badge-pdf',
      title: '05 June Work Report PDF',
      note: 'Official PDF Work Report document for 05 June 2026.',
      mediaType: 'pdf',
      mediaFile: '05 june.pdf'
    },
    {
      date: '06',
      day: 'Saturday',
      month: 'June 2026',
      fullDate: '06 June 2026',
      type: 'weekend',
      statusLabel: 'Weekend Holiday',
      badgeClass: 'badge-weekend',
      title: 'Saturday Holiday',
      note: 'Weekly weekend off.',
      mediaType: 'none'
    },
    {
      date: '07',
      day: 'Sunday',
      month: 'June 2026',
      fullDate: '07 June 2026',
      type: 'weekend',
      statusLabel: 'Weekend Holiday',
      badgeClass: 'badge-weekend',
      title: 'Sunday Holiday',
      note: 'Weekly weekend off.',
      mediaType: 'none'
    },
    {
      date: '08',
      day: 'Monday',
      month: 'June 2026',
      fullDate: '08 June 2026',
      type: 'work',
      statusLabel: 'Work Report',
      badgeClass: 'badge-work',
      title: 'Work Report: 08 June 2026',
      note: 'Work report submitted for 8 June.',
      mediaType: 'image',
      mediaFile: 'june 8 to 10.jpeg'
    },
    {
      date: '09',
      day: 'Tuesday',
      month: 'June 2026',
      fullDate: '09 June 2026',
      type: 'work',
      statusLabel: 'Work Report',
      badgeClass: 'badge-work',
      title: 'Work Report: 09 June 2026',
      note: 'Work report submitted for 9 June.',
      mediaType: 'image',
      mediaFile: 'june 8 to 10.jpeg'
    },
    {
      date: '10',
      day: 'Wednesday',
      month: 'June 2026',
      fullDate: '10 June 2026',
      type: 'work',
      statusLabel: 'Work Report',
      badgeClass: 'badge-work',
      title: 'Work Report: 10 June 2026',
      note: 'Work report submitted for 10 June.',
      mediaType: 'image',
      mediaFile: 'june 8 to 10.jpeg'
    },
    {
      date: '11',
      day: 'Thursday',
      month: 'June 2026',
      fullDate: '11 June 2026',
      type: 'work',
      statusLabel: 'Work Report',
      badgeClass: 'badge-work',
      title: 'Work Report: 11 June 2026',
      note: 'Combined work report for 11 and 12 June.',
      mediaType: 'image',
      mediaFile: 'june 11 and 12.jpeg'
    },
    {
      date: '12',
      day: 'Friday',
      month: 'June 2026',
      fullDate: '12 June 2026',
      type: 'work',
      statusLabel: 'Work Report',
      badgeClass: 'badge-work',
      title: 'Work Report: 12 June 2026',
      note: 'Combined work report for 11 and 12 June.',
      mediaType: 'image',
      mediaFile: 'june 11 and 12.jpeg'
    },
    {
      date: '13',
      day: 'Saturday',
      month: 'June 2026',
      fullDate: '13 June 2026',
      type: 'weekend',
      statusLabel: 'Weekend Holiday',
      badgeClass: 'badge-weekend',
      title: 'Saturday Holiday',
      note: 'Weekly weekend off.',
      mediaType: 'none'
    },
    {
      date: '14',
      day: 'Sunday',
      month: 'June 2026',
      fullDate: '14 June 2026',
      type: 'weekend',
      statusLabel: 'Weekend Holiday',
      badgeClass: 'badge-weekend',
      title: 'Sunday Holiday',
      note: 'Weekly weekend off.',
      mediaType: 'none'
    },
    {
      date: '15',
      day: 'Monday',
      month: 'June 2026',
      fullDate: '15 June 2026',
      type: 'work',
      statusLabel: 'Work Report',
      badgeClass: 'badge-work',
      title: 'Work Report: 15 June 2026',
      note: 'Work reports for 15, 16 & 17 June submitted.',
      mediaType: 'image',
      mediaFile: 'june 15 to 19.jpeg'
    },
    {
      date: '16',
      day: 'Tuesday',
      month: 'June 2026',
      fullDate: '16 June 2026',
      type: 'work',
      statusLabel: 'Work Report',
      badgeClass: 'badge-work',
      title: 'Work Report: 16 June 2026',
      note: 'Work reports for 15, 16 & 17 June submitted.',
      mediaType: 'image',
      mediaFile: 'june 15 to 19.jpeg'
    },
    {
      date: '17',
      day: 'Wednesday',
      month: 'June 2026',
      fullDate: '17 June 2026',
      type: 'work',
      statusLabel: 'Work Report',
      badgeClass: 'badge-work',
      title: 'Work Report: 17 June 2026',
      note: 'Work reports for 15, 16 & 17 June submitted.',
      mediaType: 'image',
      mediaFile: 'june 15 to 19.jpeg'
    },
    {
      date: '18',
      day: 'Thursday',
      month: 'June 2026',
      fullDate: '18 June 2026',
      type: 'work',
      statusLabel: 'Work Report',
      badgeClass: 'badge-work',
      title: 'Work Report: 18 June 2026',
      note: 'Work reports for 18 & 19 June submitted.',
      mediaType: 'image',
      mediaFile: 'june 15 to 19.jpeg'
    },
    {
      date: '19',
      day: 'Friday',
      month: 'June 2026',
      fullDate: '19 June 2026',
      type: 'work',
      statusLabel: 'Work Report',
      badgeClass: 'badge-work',
      title: 'Work Report: 19 June 2026',
      note: 'Work reports for 18 & 19 June submitted.',
      mediaType: 'image',
      mediaFile: 'june 15 to 19.jpeg'
    },
    {
      date: '20',
      day: 'Saturday',
      month: 'June 2026',
      fullDate: '20 June 2026',
      type: 'weekend',
      statusLabel: 'Weekend Holiday',
      badgeClass: 'badge-weekend',
      title: 'Saturday Holiday',
      note: 'Weekly weekend off.',
      mediaType: 'none'
    },
    {
      date: '21',
      day: 'Sunday',
      month: 'June 2026',
      fullDate: '21 June 2026',
      type: 'weekend',
      statusLabel: 'Weekend Holiday',
      badgeClass: 'badge-weekend',
      title: 'Sunday Holiday',
      note: 'Weekly weekend off.',
      mediaType: 'none'
    },
    {
      date: '22',
      day: 'Monday',
      month: 'June 2026',
      fullDate: '22 June 2026',
      type: 'leave',
      statusLabel: 'Leave Request',
      badgeClass: 'badge-leave',
      title: 'Leave Request: June 22',
      note: 'Time off requested and approved for Monday, June 22.',
      mediaType: 'image',
      mediaFile: 'june 22 and 23.jpeg'
    },
    {
      date: '23',
      day: 'Tuesday',
      month: 'June 2026',
      fullDate: '23 June 2026',
      type: 'work',
      statusLabel: 'Work Report',
      badgeClass: 'badge-work',
      title: 'Work Report: 23 June 2026',
      note: 'Work report submitted for 23 June.',
      mediaType: 'image',
      mediaFile: 'june 22 and 23.jpeg'
    },
    {
      date: '24',
      day: 'Wednesday',
      month: 'June 2026',
      fullDate: '24 June 2026',
      type: 'work',
      statusLabel: 'Work Report',
      badgeClass: 'badge-work',
      title: 'Work Report: 24 June 2026',
      note: 'Work report submitted for 24 & 25 June.',
      mediaType: 'image',
      mediaFile: 'june 24 and 25.jpeg'
    },
    {
      date: '25',
      day: 'Thursday',
      month: 'June 2026',
      fullDate: '25 June 2026',
      type: 'work',
      statusLabel: 'Work Report',
      badgeClass: 'badge-work',
      title: 'Work Report: 25 June 2026',
      note: 'Work report submitted for 24 & 25 June.',
      mediaType: 'image',
      mediaFile: 'june 24 and 25.jpeg'
    },
    {
      date: '26',
      day: 'Friday',
      month: 'June 2026',
      fullDate: '26 June 2026',
      type: 'muharram',
      statusLabel: 'Muharram Holiday',
      badgeClass: 'badge-muharram',
      title: 'Leave of Muharram',
      note: 'Official Holiday on account of Muharram.',
      mediaType: 'none'
    },
    {
      date: '27',
      day: 'Saturday',
      month: 'June 2026',
      fullDate: '27 June 2026',
      type: 'weekend',
      statusLabel: 'Weekend Holiday',
      badgeClass: 'badge-weekend',
      title: 'Saturday Holiday',
      note: 'Weekly weekend off.',
      mediaType: 'none'
    },
    {
      date: '28',
      day: 'Sunday',
      month: 'June 2026',
      fullDate: '28 June 2026',
      type: 'weekend',
      statusLabel: 'Weekend Holiday',
      badgeClass: 'badge-weekend',
      title: 'Sunday Holiday',
      note: 'Weekly weekend off.',
      mediaType: 'none'
    },
    {
      date: '29',
      day: 'Monday',
      month: 'June 2026',
      fullDate: '29 June 2026',
      type: 'pdf',
      statusLabel: 'PDF Work Report',
      badgeClass: 'badge-pdf',
      title: '29 June Work Report PDF',
      note: 'Official PDF Work Report document for 29 June 2026.',
      mediaType: 'pdf',
      mediaFile: '29 june.pdf'
    },
    {
      date: '30',
      day: 'Tuesday',
      month: 'June 2026',
      fullDate: '30 June 2026',
      type: 'pdf',
      statusLabel: 'PDF Work Report',
      badgeClass: 'badge-pdf',
      title: '30 June Work Report PDF',
      note: 'Official PDF Work Report document for 30 June 2026.',
      mediaType: 'pdf',
      mediaFile: '30 june.pdf'
    }
  ];

  // DOM Elements
  const juneContainer = document.getElementById('june-container');
  const searchInput = document.getElementById('search-input');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const viewGridBtn = document.getElementById('view-grid');
  const viewListBtn = document.getElementById('view-list');

  // Modal Elements
  const modalOverlay = document.getElementById('lightbox-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalDownload = document.getElementById('modal-download');
  const modalClose = document.getElementById('modal-close');

  let currentFilter = 'all';
  let currentSearch = '';

  // Render Function
  function renderJuneData() {
    juneContainer.innerHTML = '';

    const filtered = juneData.filter(item => {
      // Category Filter
      let matchesFilter = true;
      if (currentFilter === 'work') matchesFilter = (item.type === 'work');
      else if (currentFilter === 'leave') matchesFilter = (item.type === 'leave' || item.type === 'muharram');
      else if (currentFilter === 'weekend') matchesFilter = (item.type === 'weekend');
      else if (currentFilter === 'pdf') matchesFilter = (item.type === 'pdf');

      // Search Query
      let matchesSearch = true;
      if (currentSearch.trim() !== '') {
        const query = currentSearch.toLowerCase();
        matchesSearch = item.fullDate.toLowerCase().includes(query) ||
                        item.day.toLowerCase().includes(query) ||
                        item.title.toLowerCase().includes(query) ||
                        item.statusLabel.toLowerCase().includes(query) ||
                        item.note.toLowerCase().includes(query);
      }

      return matchesFilter && matchesSearch;
    });

    if (filtered.length === 0) {
      juneContainer.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px; color: var(--text-muted); background: var(--bg-card); border-radius: var(--radius-md); border: 1px solid var(--border-color);">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom: 12px; color: var(--text-dim);"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <h3>No reports matching your criteria</h3>
          <p style="font-size: 0.85rem; margin-top: 4px;">Try adjusting your search terms or filters.</p>
        </div>
      `;
      return;
    }

    filtered.forEach(item => {
      const card = document.createElement('div');
      card.className = `report-card type-${item.type}`;

      let mediaHTML = '';

      if (item.mediaType === 'image') {
        mediaHTML = `
          <div class="card-media preview-image-btn" data-image="${item.mediaFile}" data-title="${item.title}">
            <img src="${item.mediaFile}" alt="${item.title}" loading="lazy">
            <div class="media-overlay">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              <span>Click to view proof</span>
            </div>
          </div>
        `;
      } else if (item.mediaType === 'pdf') {
        mediaHTML = `
          <div class="card-footer-actions">
            <a href="${item.mediaFile}" download="${item.mediaFile}" class="btn btn-primary btn-small">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              Download PDF
            </a>
            <button class="btn btn-secondary btn-small preview-pdf-btn" data-pdf="${item.mediaFile}" data-title="${item.title}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              View PDF
            </button>
          </div>
        `;
      }

      card.innerHTML = `
        <div class="card-header">
          <div class="date-box">
            <span class="day-number">${item.date}</span>
            <div class="day-meta">
              <span class="day-name">${item.day}</span>
              <span class="month-year">${item.month}</span>
            </div>
          </div>
          <span class="badge ${item.badgeClass}">${item.statusLabel}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${item.title}</h3>
          <p class="card-note">${item.note}</p>
        </div>
        ${mediaHTML}
      `;

      juneContainer.appendChild(card);
    });

    attachMediaListeners();
  }

  // Attach Lightbox Listeners
  function attachMediaListeners() {
    // Image Previews
    document.querySelectorAll('.preview-image-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const file = btn.dataset.image;
        const title = btn.dataset.title;
        openModalImage(file, title);
      });
    });

    // PDF Previews
    document.querySelectorAll('.preview-pdf-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const file = btn.dataset.pdf;
        const title = btn.dataset.title;
        openModalPdf(file, title);
      });
    });
  }

  // Modal Handlers
  function openModalImage(file, title) {
    modalTitle.textContent = title || 'Image Preview';
    modalDownload.href = file;
    modalDownload.download = file;
    modalBody.innerHTML = `<img src="${file}" alt="${title}">`;
    modalOverlay.classList.add('active');
    modalOverlay.setAttribute('aria-hidden', 'false');
  }

  function openModalPdf(file, title) {
    modalTitle.textContent = title || 'Document Preview';
    modalDownload.href = file;
    modalDownload.download = file;
    modalBody.innerHTML = `<iframe src="${file}"></iframe>`;
    modalOverlay.classList.add('active');
    modalOverlay.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    modalOverlay.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      modalBody.innerHTML = '';
    }, 250);
  }

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) closeModal();
  });

  // Filter Buttons
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderJuneData();
    });
  });

  // Search Input
  searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value;
    renderJuneData();
  });

  // View Switchers
  viewGridBtn.addEventListener('click', () => {
    viewGridBtn.classList.add('active');
    viewListBtn.classList.remove('active');
    juneContainer.classList.add('grid-mode');
    juneContainer.classList.remove('list-mode');
  });

  viewListBtn.addEventListener('click', () => {
    viewListBtn.classList.add('active');
    viewGridBtn.classList.remove('active');
    juneContainer.classList.add('list-mode');
    juneContainer.classList.remove('grid-mode');
  });

  // Initial Render
  renderJuneData();

});
