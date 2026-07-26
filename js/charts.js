/* ==========================================================================
   PORTAL MATA PIMPINAN - Dark Executive Chart.js Generator Engine
   Inspired by Linear Dark, Vercel & Power BI Command Center
   ========================================================================== */

const ChartEngine = {
  instances: {},

  // DPMPTSP Dark Command Center Neon Palette
  colors: {
    primary: '#3B82F6',
    secondary: '#8B5CF6',
    success: '#10B981',
    warning: '#F59E0B',
    danger: '#F43F5E',
    info: '#06B6D4',
    purple: '#A78BFA',
    teal: '#14B8A6',
    cyan: '#22D3EE',
    gray: '#94A3B8',
    palette: [
      '#3B82F6', '#10B981', '#8B5CF6', '#F59E0B',
      '#06B6D4', '#F43F5E', '#14B8A6', '#EC4899'
    ]
  },

  /**
   * Helper to create vertical canvas gradient for dark mode
   */
  createGradient(ctx, topColor, bottomColor) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 320);
    gradient.addColorStop(0, topColor);
    gradient.addColorStop(1, bottomColor);
    return gradient;
  },

  /**
   * Destroy chart instance before re-rendering
   */
  destroy(canvasId) {
    if (this.instances[canvasId]) {
      this.instances[canvasId].destroy();
      delete this.instances[canvasId];
    }
  },

  /**
   * Smooth Line & Area Trend Chart Generator (Dark Mode)
   */
  createLineChart(canvasId, labels, datasets) {
    this.destroy(canvasId);
    const canvasEl = document.getElementById(canvasId);
    if (!canvasEl) return null;
    const ctx = canvasEl.getContext('2d');

    this.instances[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: datasets.map((ds, index) => {
          const color = ds.borderColor || this.colors.palette[index % this.colors.palette.length];
          const grad = ctx ? this.createGradient(ctx, `${color}40`, `${color}00`) : 'transparent';
          return {
            label: ds.label,
            data: ds.data,
            borderColor: color,
            backgroundColor: ds.backgroundColor || grad,
            borderWidth: 3,
            tension: 0.38,
            fill: ds.fill !== undefined ? ds.fill : true,
            pointBackgroundColor: '#151D2A',
            pointBorderColor: color,
            pointBorderWidth: 2.5,
            pointRadius: 4.5,
            pointHoverRadius: 8,
            pointHoverBackgroundColor: color,
            pointHoverBorderColor: '#FFFFFF',
            pointHoverBorderWidth: 3
          };
        })
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false
        },
        plugins: {
          legend: {
            position: 'top',
            align: 'end',
            labels: {
              font: { family: 'Plus Jakarta Sans', size: 12, weight: '600' },
              color: '#94A3B8',
              usePointStyle: true,
              pointStyle: 'circle',
              padding: 16
            }
          },
          tooltip: {
            backgroundColor: '#0F172A',
            titleColor: '#F8FAFC',
            bodyColor: '#CBD5E1',
            borderColor: 'rgba(255, 255, 255, 0.15)',
            borderWidth: 1,
            titleFont: { family: 'Outfit', size: 13, weight: '700' },
            bodyFont: { family: 'Plus Jakarta Sans', size: 12 },
            padding: 12,
            cornerRadius: 10,
            boxPadding: 6,
            usePointStyle: true
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              font: { family: 'Plus Jakarta Sans', size: 11, weight: '500' },
              color: '#94A3B8'
            }
          },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.07)', strokeDashArray: [4, 4] },
            ticks: {
              font: { family: 'Plus Jakarta Sans', size: 11, weight: '500' },
              color: '#94A3B8'
            }
          }
        }
      }
    });
    return this.instances[canvasId];
  },

  /**
   * Executive Bar & Column Chart Generator (Dark Mode)
   */
  createBarChart(canvasId, labels, datasets, stacked = false) {
    this.destroy(canvasId);
    const canvasEl = document.getElementById(canvasId);
    if (!canvasEl) return null;
    const ctx = canvasEl.getContext('2d');

    this.instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: datasets.map((ds, index) => {
          const color = ds.backgroundColor || this.colors.palette[index % this.colors.palette.length];
          return {
            label: ds.label,
            data: ds.data,
            backgroundColor: color,
            hoverBackgroundColor: color,
            borderRadius: 8,
            borderSkipped: false,
            maxBarThickness: 44
          };
        })
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            align: 'end',
            labels: {
              font: { family: 'Plus Jakarta Sans', size: 12, weight: '600' },
              color: '#94A3B8',
              usePointStyle: true,
              pointStyle: 'circle',
              padding: 16
            }
          },
          tooltip: {
            backgroundColor: '#0F172A',
            titleColor: '#F8FAFC',
            bodyColor: '#CBD5E1',
            borderColor: 'rgba(255, 255, 255, 0.15)',
            borderWidth: 1,
            titleFont: { family: 'Outfit', size: 13, weight: '700' },
            bodyFont: { family: 'Plus Jakarta Sans', size: 12 },
            padding: 12,
            cornerRadius: 10,
            boxPadding: 6,
            usePointStyle: true
          }
        },
        scales: {
          x: {
            stacked: stacked,
            grid: { display: false },
            ticks: {
              font: { family: 'Plus Jakarta Sans', size: 11, weight: '500' },
              color: '#94A3B8'
            }
          },
          y: {
            stacked: stacked,
            grid: { color: 'rgba(255, 255, 255, 0.07)', strokeDashArray: [4, 4] },
            ticks: {
              font: { family: 'Plus Jakarta Sans', size: 11, weight: '500' },
              color: '#94A3B8'
            }
          }
        }
      }
    });
    return this.instances[canvasId];
  },

  /**
   * Donut / Doughnut Composition Chart Generator (Dark Mode)
   */
  createDonutChart(canvasId, labels, dataValues, customColors = null) {
    this.destroy(canvasId);
    const canvasEl = document.getElementById(canvasId);
    if (!canvasEl) return null;

    const bgColors = customColors || this.colors.palette.slice(0, labels.length);

    this.instances[canvasId] = new Chart(canvasEl, {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [{
          data: dataValues,
          backgroundColor: bgColors,
          borderWidth: 3,
          borderColor: '#151D2A',
          hoverBorderColor: '#FFFFFF',
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'right',
            labels: {
              font: { family: 'Plus Jakarta Sans', size: 11.5, weight: '600' },
              color: '#94A3B8',
              usePointStyle: true,
              pointStyle: 'circle',
              padding: 16
            }
          },
          tooltip: {
            backgroundColor: '#0F172A',
            titleColor: '#F8FAFC',
            bodyColor: '#CBD5E1',
            borderColor: 'rgba(255, 255, 255, 0.15)',
            borderWidth: 1,
            titleFont: { family: 'Outfit', size: 13, weight: '700' },
            bodyFont: { family: 'Plus Jakarta Sans', size: 12 },
            padding: 12,
            cornerRadius: 10,
            boxPadding: 6,
            usePointStyle: true
          }
        },
        cutout: '72%'
      }
    });
    return this.instances[canvasId];
  },

  /**
   * Radar Chart Generator for SKM 9 Unsur Pelayanan (Dark Mode)
   */
  createRadarChart(canvasId, labels, dataValues, datasetLabel = 'Nilai Unsur') {
    this.destroy(canvasId);
    const canvasEl = document.getElementById(canvasId);
    if (!canvasEl) return null;

    this.instances[canvasId] = new Chart(canvasEl, {
      type: 'radar',
      data: {
        labels: labels,
        datasets: [{
          label: datasetLabel,
          data: dataValues,
          backgroundColor: 'rgba(59, 130, 246, 0.25)',
          borderColor: '#3B82F6',
          borderWidth: 3,
          pointBackgroundColor: '#8B5CF6',
          pointBorderColor: '#151D2A',
          pointBorderWidth: 2.5,
          pointRadius: 5,
          pointHoverRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#0F172A',
            titleColor: '#F8FAFC',
            bodyColor: '#CBD5E1',
            borderColor: 'rgba(255, 255, 255, 0.15)',
            borderWidth: 1,
            titleFont: { family: 'Outfit', size: 13, weight: '700' },
            bodyFont: { family: 'Plus Jakarta Sans', size: 12 },
            padding: 10,
            cornerRadius: 8
          }
        },
        scales: {
          r: {
            angleLines: { color: 'rgba(255, 255, 255, 0.12)' },
            grid: { color: 'rgba(255, 255, 255, 0.12)' },
            pointLabels: {
              font: { family: 'Plus Jakarta Sans', size: 10.5, weight: '600' },
              color: '#CBD5E1'
            },
            ticks: {
              font: { family: 'Plus Jakarta Sans', size: 10 },
              color: '#64748B',
              backdropColor: 'transparent'
            },
            suggestedMin: 0,
            suggestedMax: 4
          }
        }
      }
    });
    return this.instances[canvasId];
  }
};
