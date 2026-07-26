/* ==========================================================================
   PORTAL MATA PIMPINAN - Application Data & UI State Store
   ========================================================================== */

const Store = {
  state: {
    activeModule: 'dispensasi',
    sidebarCollapsed: false,
    listeners: []
  },

  init() {
    const savedSidebar = localStorage.getItem('pimpinan_sidebar_collapsed');
    if (savedSidebar !== null) {
      try { this.state.sidebarCollapsed = JSON.parse(savedSidebar); }
      catch (e) { this.state.sidebarCollapsed = false; }
    }
  },

  subscribe(listener) {
    this.state.listeners.push(listener);
  },

  notify(event, payload) {
    this.state.listeners.forEach(fn => fn(event, payload));
  },

  toggleSidebar() {
    this.state.sidebarCollapsed = !this.state.sidebarCollapsed;
    localStorage.setItem('pimpinan_sidebar_collapsed', JSON.stringify(this.state.sidebarCollapsed));
    this.notify('sidebarToggled', this.state.sidebarCollapsed);
  }
};

Store.init();
