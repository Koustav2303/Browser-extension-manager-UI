document.addEventListener('DOMContentLoaded', () => {
  const extensionsData = [
    { id: 1, name: "DevLens", description: "Quickly inspect page layouts and visualize element boundaries.", icon: "./assets/images/logo-devlens.svg", status: "active" },
    { id: 2, name: "StyleSpy", description: "Instantly analyze and copy CSS from any webpage element.", icon: "./assets/images/logo-style-spy.svg", status: "active" },
    { id: 3, name: "SpeedBoost", description: "Optimizes browser resource usage to accelerate page loading.", icon: "./assets/images/logo-speed-boost.svg", status: "inactive" },
    { id: 4, name: "JSONWizard", description: "Formats, validates, and prettifies JSON responses in-browser.", icon: "./assets/images/logo-json-wizard.svg", status: "active" },
    { id: 5, name: "TabMaster Pro", description: "Organizes browser tabs into groups and sessions.", icon: "./assets/images/logo-tab-master-pro.svg", status: "active" },
    { id: 6, name: "ViewportBuddy", description: "Simulates various screen resolutions directly within the browser.", icon: "./assets/images/logo-viewport-buddy.svg", status: "inactive" },
    { id: 7, name: "Markup Notes", description: "Enables annotation and notes directly onto webpages for collaborative debugging.", icon: "./assets/images/logo-markup-notes.svg", status: "active" },
    { id: 8, name: "GridGuides", description: "Overlay customizable grids and alignment guides on any webpage.", icon: "./assets/images/logo-grid-guides.svg", status: "inactive" },
    { id: 9, name: "Palette Picker", description: "Instantly extracts color palettes from any webpage.", icon: "./assets/images/logo-palette-picker.svg", status: "active" },
    { id: 10, name: "LinkChecker", description: "Scans and highlights broken links on any page.", icon: "./assets/images/logo-link-checker.svg", status: "active" },
    { id: 11, name: "DOM Snapshot", description: "Capture and export DOM structures quickly.", icon: "./assets/images/logo-dom-snapshot.svg", status: "inactive" },
    { id: 12, name: "ConsolePlus", description: "Enhanced developer console with advanced filtering and logging.", icon: "./assets/images/logo-console-plus.svg", status: "active" }
  ];

  const grid = document.getElementById('extensions-grid');

  function renderCards(extensions) {
    grid.innerHTML = ''; 
    extensions.forEach((ext, index) => {
      const isChecked = ext.status === 'active' ? 'checked' : '';
      const animationDelay = index * 0.05; 
      const cardHTML = `
        <div class="card" data-status="${ext.status}" data-id="${ext.id}" style="animation-delay: ${animationDelay}s;">
          <div class="card-header">
            <div class="icon-wrapper">
              <img src="${ext.icon}" alt="${ext.name} logo">
            </div>
            <div class="card-title">
              <h2 class="ext-name">${ext.name}</h2>
              <p>${ext.description}</p>
            </div>
          </div>
          <div class="card-actions">
            <button class="remove-btn">Remove</button>
            <label class="toggle-switch">
              <input type="checkbox" class="status-toggle" ${isChecked}>
              <span class="slider"></span>
            </label>
          </div>
        </div>
      `;
      grid.insertAdjacentHTML('beforeend', cardHTML);
    });
  }

  renderCards(extensionsData);

  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const htmlElement = document.documentElement;

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlElement.setAttribute('data-theme', newTheme);
    if (newTheme === 'light') {
      themeIcon.src = "./assets/images/icon-moon.svg";
      themeIcon.alt = "Switch to dark theme";
    } else {
      themeIcon.src = "./assets/images/icon-sun.svg";
      themeIcon.alt = "Switch to light theme";
    }
  });

  const filterBtns = document.querySelectorAll('.filter-btn');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filterValue = btn.getAttribute('data-filter');
      const cards = document.querySelectorAll('.card');
      let visibleCount = 0;
      cards.forEach(card => {
        const cardStatus = card.getAttribute('data-status');
        card.style.animation = 'none';
        card.offsetHeight;
        card.style.animation = null;
        if (filterValue === 'all' || filterValue === cardStatus) {
          card.style.display = 'flex';
          card.style.animationDelay = `${visibleCount * 0.05}s`;
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  const modal = document.getElementById('delete-modal');
  const cancelBtn = document.getElementById('cancel-remove');
  const confirmBtn = document.getElementById('confirm-remove');
  const modalExtName = document.getElementById('modal-ext-name');
  
  let cardToRemove = null;
  let idToRemove = null;

  grid.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-btn')) {
      cardToRemove = e.target.closest('.card');
      idToRemove = parseInt(cardToRemove.getAttribute('data-id'));
      const extName = cardToRemove.querySelector('.ext-name').innerText;
      modalExtName.innerText = extName;
      modal.classList.add('active');
    }
  });

  cancelBtn.addEventListener('click', () => {
    modal.classList.remove('active');
    cardToRemove = null;
    idToRemove = null;
  });

  confirmBtn.addEventListener('click', () => {
    if (cardToRemove) {
      modal.classList.remove('active');
      cardToRemove.classList.add('removing');
      setTimeout(() => {
        cardToRemove.remove();
        const index = extensionsData.findIndex(ext => ext.id === idToRemove);
        if(index > -1) extensionsData.splice(index, 1);
        cardToRemove = null;
        idToRemove = null;
      }, 300);
    }
  });

  grid.addEventListener('change', (e) => {
    if (e.target.classList.contains('status-toggle')) {
      const card = e.target.closest('.card');
      const newStatus = e.target.checked ? 'active' : 'inactive';
      card.setAttribute('data-status', newStatus);
      const cardId = parseInt(card.getAttribute('data-id'));
      const extension = extensionsData.find(ext => ext.id === cardId);
      if(extension) extension.status = newStatus;
      const activeFilterBtn = document.querySelector('.filter-btn.active');
      activeFilterBtn.click(); 
    }
  });
});