try {
  const preferred = localStorage.getItem('portfolio-theme');
  if (preferred === 'light' || preferred === 'dark') {
    document.documentElement.dataset.theme = preferred;
  }
} catch {}
