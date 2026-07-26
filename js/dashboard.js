/* ==========================================================================
   PORTAL MATA PIMPINAN - Reusable Dashboard Shell Controller
   Microsoft Power BI / Azure / Linear Architecture Inspired Controller
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  DashboardApp.init();
});

const DashboardApp = {
  currentModule: 'dispensasi',

  // Map of URL module keys to display info
  moduleTitles: {
    dispensasi: {
      title: 'Dashboard Dispensasi Pegawai',
      subtitle: 'Monitoring permohonan dinas luar, cuti, sakit, dan izin pegawai DPMPTSP'
    },
    pbg: {
      title: 'Dashboard Retribusi PBG',
      subtitle: 'Monitoring realisasi penerimaan retribusi persetujuan bangunan gedung'
    },
    pegawai: {
      title: 'Dashboard Data Pegawai',
      subtitle: 'Direktori dan sebaran statistik Aparatur Sipil Negara (ASN) & Staf'
    },
    rapat: {
      title: 'Dashboard Ringkasan Rapat',
      subtitle: 'Monitoring notulen, keputusan, dan matriks tindak lanjut rapat pimpinan'
    },
    skm: {
      title: 'Dashboard Monitoring SKM',
      subtitle: 'Indeks Kepuasan Masyarakat (IKM) sesuai standar PermenPAN-RB'
    },
    investasi: {
      title: 'Dashboard Investasi',
      subtitle: 'Target, realisasi, dan historis tahunan investasi Kota Samarinda'
    }
  },

  // Map of module key to API action string
  moduleActions: {
    dispensasi: 'getDispensasi',
    pbg: 'getRetribusi',
    pegawai: 'getPegawai',
    rapat: 'getRapat',
    skm: 'getSKM',
    investasi: 'getInvestasi'
  },

  async init() {
    this.parseURLParams();
    this.updateSidebarUI();
    this.bindEvents();
    await this.loadModuleData();
  },

  parseURLParams() {
    const params = new URLSearchParams(window.location.search);
    const mod = params.get('module');
    if (mod && this.moduleTitles[mod]) {
      this.currentModule = mod;
    }
  },

  updateSidebarUI() {
    document.querySelectorAll('.dashboard-sidebar .menu-item').forEach(item => {
      item.classList.remove('active');
      const href = item.getAttribute('href');
      if (href && href.includes(`module=${this.currentModule}`)) {
        item.classList.add('active');
      }
    });

    const info = this.moduleTitles[this.currentModule];
    if (info) {
      const titleEl = document.getElementById('moduleTitle') || document.getElementById('pageTitle');
      const subEl = document.getElementById('moduleSubtitle') || document.getElementById('pageSub');
      const bannerTitle = document.getElementById('moduleBannerTitle');
      const bannerSub = document.getElementById('moduleBannerSub');

      if (titleEl) titleEl.textContent = info.title;
      if (subEl) subEl.textContent = info.subtitle;
      if (bannerTitle) bannerTitle.textContent = info.title;
      if (bannerSub) bannerSub.textContent = info.subtitle;
    }
  },

  bindEvents() {
    const sidebarToggle = document.getElementById('sidebarToggle') || document.getElementById('toggleSidebar');
    if (sidebarToggle) {
      sidebarToggle.addEventListener('click', () => {
        Store.toggleSidebar();
        document.querySelector('.dashboard-layout')
          .classList.toggle('sidebar-collapsed', Store.state.sidebarCollapsed);
      });
    }

    const refreshBtn = document.getElementById('btnRefreshData');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        Utils.showToast('Memuat Ulang...', 'Mengambil data terbaru dari Google Sheets API', 'info');
        this.loadModuleData();
      });
    }

    const printBtn = document.getElementById('btnPrintReport');
    if (printBtn) {
      printBtn.addEventListener('click', () => Utils.printPage());
    }

    window.addEventListener('storage', (event) => {
      if (event.key === 'portal_data_changed') this.loadModuleData();
    });

    window.addEventListener('focus', () => this.loadModuleData());
  },

  showLoading(container) {
    container.innerHTML = `
      <div style="display: flex; flex-direction: column; gap: 1.75rem;">
        <!-- KPI Skeleton Grid -->
        <div class="stats-grid">
          <div class="skeleton skeleton-card"></div>
          <div class="skeleton skeleton-card"></div>
          <div class="skeleton skeleton-card"></div>
          <div class="skeleton skeleton-card"></div>
        </div>

        <!-- Main Chart Skeleton Grid -->
        <div class="charts-grid-main">
          <div class="card-panel" style="padding: 1.75rem;">
            <div class="skeleton skeleton-title"></div>
            <div class="skeleton skeleton-chart"></div>
          </div>
          <div class="card-panel" style="padding: 1.75rem;">
            <div class="skeleton skeleton-title"></div>
            <div class="skeleton skeleton-chart"></div>
          </div>
        </div>
      </div>
    `;
  },

  showError(container, err) {
    const msg = err && err.message ? err.message : 'Terjadi kesalahan tidak diketahui saat menghubungkan API';
    container.innerHTML = `
      <div class="card-panel" style="padding: 4rem 2rem; text-align: center; max-width: 680px; margin: 2rem auto;">
        <div style="width: 68px; height: 68px; border-radius: 50%; background: var(--danger-bg); color: var(--danger); display: flex; align-items: center; justify-content: center; font-size: 1.85rem; margin: 0 auto 1.25rem;">
          <i class="fas fa-exclamation-triangle"></i>
        </div>
        <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.5rem;">Koneksi API Gagal</h3>
        <p style="color: var(--text-muted); font-size: 0.875rem; line-height: 1.6; margin-bottom: 1rem;">
          ${msg}
        </p>
        <div style="font-size: 0.825rem; color: var(--text-light); background: var(--bg-main); padding: 0.85rem 1.1rem; border-radius: var(--radius-md); margin-bottom: 1.5rem;">
          Pastikan Web App Google Apps Script telah dideploy sebagai Web App dan memiliki akses 'Anyone'.
        </div>
        <button class="btn btn-primary" onclick="DashboardApp.loadModuleData()">
          <i class="fas fa-redo"></i> Coba Cek Ulang Data
        </button>
      </div>
    `;
  },

  showEmpty(container) {
    container.innerHTML = `
      <div class="card-panel empty-state">
        <i class="fas fa-folder-open"></i>
        <div class="empty-state-title">Spreadsheet Kosong</div>
        <div class="empty-state-text">
          Belum ada data yang tersimpan pada lembar kerja Google Sheets untuk module ini.
        </div>
      </div>
    `;
  },

  async loadModuleData() {
    const container = document.getElementById('dashboardContent') || document.getElementById('moduleContainer');
    if (!container) return;

    const action = this.moduleActions[this.currentModule];
    if (!action) {
      this.showError(container, new Error(`Module "${this.currentModule}" tidak dikenal.`));
      return;
    }

    this.showLoading(container);

    let res;
    try {
      const params = this.currentModule === 'investasi'
        ? { sheet: InvestasiModule.state.activeTab || 'target' }
        : {};
      res = await API.request(action, params);
    } catch (err) {
      console.error(`[DashboardApp] API request failed for action "${action}":`, err);
      this.showError(container, err);
      return;
    }

    if (!res || !res.success) {
      const apiErr = new Error((res && res.message) || 'Respon API tidak valid atau kosong.');
      console.error('[DashboardApp] Invalid API response:', apiErr.message);
      this.showError(container, apiErr);
      return;
    }

    const rawList = Array.isArray(res.data) ? res.data : [];

    if (rawList.length === 0) {
      if (this.currentModule === 'investasi') {
        this.populateDynamicYearFilter([]);
        await InvestasiModule.render(container, [], InvestasiModule.state.activeTab || 'target');
        return;
      }
      this.showEmpty(container);
      this.populateDynamicYearFilter([]);
      return;
    }

    this.populateDynamicYearFilter(rawList);

    try {
      switch (this.currentModule) {
        case 'dispensasi': await DispensasiModule.render(container, rawList); break;
        case 'pbg':        await PBGModule.render(container, rawList); break;
        case 'pegawai':    await PegawaiModule.render(container, rawList); break;
        case 'rapat':      await RapatModule.render(container, rawList); break;
        case 'skm':        await SKMModule.render(container, rawList); break;
        case 'investasi':  await InvestasiModule.render(container, rawList, InvestasiModule.state.activeTab || 'target'); break;
      }
    } catch (renderErr) {
      console.error(`[DashboardApp] Module render error for "${this.currentModule}":`, renderErr);
      this.showError(container, new Error(`Gagal merender module: ${renderErr.message}`));
    }
  },

  populateDynamicYearFilter(rawList) {
    const filterYear = document.getElementById('filterYear');
    if (!filterYear || !Array.isArray(rawList) || rawList.length === 0) return;

    const years = new Set();
    rawList.forEach(item => {
      if (item.Tahun || item.tahun) years.add(String(item.Tahun || item.tahun));
      const dateStr = item.Tanggal || item.tanggal || item.Timestamp || item.timestamp;
      if (dateStr) {
        const d = new Date(dateStr);
        if (!isNaN(d.getTime())) years.add(String(d.getFullYear()));
      }
    });

    if (years.size > 0) {
      const yearArray = Array.from(years).sort().reverse();
      filterYear.innerHTML = `<option value="Semua">Semua Tahun</option>` +
        yearArray.map(y => `<option value="${y}">${y}</option>`).join('');
    }
  }
};
