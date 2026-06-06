// Aurea Joyas - JavaScript puro con carga progresiva y dependencias externas bajo demanda.
const fallbackProducts = [
  { id: 1, name: 'Cadena Aura Dorada', category: 'Cadenas', price: '$45', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80', featured: true, tags: 'dorado minimalista', description: 'Cadena delicada con brillo dorado.', sku: 'AUR-CAD-001' },
  { id: 2, name: 'Collar Perla Luna', category: 'Collares', price: '$58', image: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=600&q=80', featured: true, tags: 'perlas elegante', description: 'Collar clásico con acabado nacarado.', sku: 'AUR-COL-002' },
  { id: 3, name: 'Pulsera Riviera Silver', category: 'Pulseras', price: '$39', image: 'https://images.unsplash.com/photo-1512163143273-bde0e3cc7407?auto=format&fit=crop&w=600&q=80', featured: true, tags: 'plateado brillante', description: 'Pulsera plateada de líneas limpias.', sku: 'AUR-PUL-003' },
  { id: 4, name: 'Aretes Gala Gold', category: 'Aretes', price: '$34', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80', featured: true, tags: 'dorado fiesta', description: 'Aretes dorados livianos.', sku: 'AUR-ARE-004' },
  { id: 5, name: 'Anillo Celeste Zirconia', category: 'Anillos', price: '$42', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80', featured: false, tags: 'zirconia plateado', description: 'Anillo con zirconia central.', sku: 'AUR-ANI-005' },
  { id: 6, name: 'Set Esplendor Noche', category: 'Sets', price: '$89', image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=600&q=80', featured: false, tags: 'set premium', description: 'Set coordinado sofisticado.', sku: 'AUR-SET-006' }
];

const fallbackConfig = {
  whatsappNumber: '1234567890',
  emailjs: { publicKey: 'YOUR_EMAILJS_PUBLIC_KEY', serviceId: 'YOUR_EMAILJS_SERVICE_ID', templateId: 'YOUR_EMAILJS_TEMPLATE_ID' },
  analytics: { googleAnalyticsId: 'G-XXXXXXXXXX', facebookPixelId: '000000000000000' }
};

const state = { products: fallbackProducts, config: fallbackConfig, activeCategory: 'Todos' };
const placeholder = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3Crect width='1' height='1' fill='%23f2ede1'/%3E%3C/svg%3E";

const catalogContainer = document.querySelector('.catalog-products');
const featuredContainer = document.querySelector('.featured-products');
const searchInput = document.querySelector('#product-search');
const filterButtons = document.querySelectorAll('.filter-btn');
const emptyState = document.querySelector('.empty-state');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const carouselViewport = document.querySelector('.carousel__viewport');

async function loadJson(path, fallback) {
  try {
    const response = await fetch(path, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`No se pudo cargar ${path}`);
    return await response.json();
  } catch (error) {
    console.warn(error.message);
    return fallback;
  }
}

function productCard(product) {
  const message = encodeURIComponent(`Hola Aurea Joyas, quiero consultar por ${product.name} (${product.category})`);
  return `
    <article class="product-card" data-aos="fade-up" data-category="${product.category}" itemscope itemtype="https://schema.org/Product">
      <img class="product-card__image" data-src="${product.image}" src="${placeholder}" alt="${product.name}" width="600" height="600" loading="lazy" decoding="async" itemprop="image">
      <div class="product-card__body">
        <span class="badge">${product.category}</span>
        <h3 itemprop="name">${product.name}</h3>
        <p itemprop="description">${product.description || product.tags}</p>
        <div class="product-card__meta" itemprop="offers" itemscope itemtype="https://schema.org/Offer">
          <span>${product.tags.split(' ')[0]}</span>
          <span class="price" itemprop="price">${product.price}</span>
          <meta itemprop="priceCurrency" content="USD">
          <link itemprop="availability" href="https://schema.org/InStock">
        </div>
        <a class="btn btn--primary" href="https://wa.me/${state.config.whatsappNumber}?text=${message}" target="_blank" rel="noopener">Consultar por WhatsApp</a>
      </div>
    </article>`;
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const filteredProducts = state.products.filter((product) => {
    const matchesCategory = state.activeCategory === 'Todos' || product.category === state.activeCategory;
    const searchText = `${product.name} ${product.category} ${product.tags} ${product.description || ''}`.toLowerCase();
    return matchesCategory && searchText.includes(query);
  });

  catalogContainer.innerHTML = filteredProducts.map(productCard).join('');
  emptyState.hidden = filteredProducts.length > 0;
  refreshEnhancements();
}

function renderFeaturedProducts() {
  const featured = state.products.filter((product) => product.featured);
  featuredContainer.innerHTML = featured.map(productCard).join('');
  refreshEnhancements();
}

function closeMobileMenu() {
  navToggle.classList.remove('is-open');
  navMenu.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
}

function initNavigation() {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.classList.toggle('is-open');
    navMenu.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navMenu.addEventListener('click', (event) => { if (event.target.matches('a')) closeMobileMenu(); });
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function initFilters() {
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      state.activeCategory = button.dataset.category;
      renderProducts();
    });
  });
  searchInput.addEventListener('input', renderProducts);
}

function initTheme() {
  const toggle = document.querySelector('.theme-toggle');
  const storedTheme = localStorage.getItem('aurea-theme') || 'dark';
  document.documentElement.dataset.theme = storedTheme;
  const sync = () => {
    const isLight = document.documentElement.dataset.theme === 'light';
    toggle.textContent = isLight ? '☀' : '☾';
    toggle.setAttribute('aria-label', isLight ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro');
    toggle.setAttribute('aria-pressed', String(isLight));
  };
  toggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('aurea-theme', next);
    sync();
  });
  sync();
}

const lazyImageObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const image = entry.target;
    image.src = image.dataset.src;
    image.removeAttribute('data-src');
    lazyImageObserver.unobserve(image);
  });
}, { rootMargin: '320px 0px' });

const aosObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('aos-animate');
    aosObserver.unobserve(entry.target);
  });
}, { threshold: 0.14 });

function refreshEnhancements() {
  document.querySelectorAll('img[data-src]').forEach((image) => lazyImageObserver.observe(image));
  document.querySelectorAll('[data-aos]:not(.aos-animate)').forEach((element) => {
    if (element.dataset.aosDelay) element.style.setProperty('--aos-delay', `${element.dataset.aosDelay}ms`);
    aosObserver.observe(element);
  });
}

function initCarousel() {
  document.querySelector('.carousel__btn--prev').addEventListener('click', () => carouselViewport.scrollBy({ left: -320, behavior: 'smooth' }));
  document.querySelector('.carousel__btn--next').addEventListener('click', () => carouselViewport.scrollBy({ left: 320, behavior: 'smooth' }));
}

function initLightbox() {
  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = document.querySelector('.lightbox__image');
  const close = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImage.removeAttribute('src');
  };
  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      const image = item.querySelector('img');
      lightboxImage.src = item.dataset.full;
      lightboxImage.alt = image.alt;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });
  document.querySelector('.lightbox__close').addEventListener('click', close);
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) close(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
}

function initMaps() {
  const shell = document.querySelector('.map-shell');
  const load = () => {
    if (shell.querySelector('iframe')) return;
    const iframe = document.createElement('iframe');
    iframe.title = 'Mapa de ubicación de Aurea Joyas';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.src = state.config.mapsEmbedUrl || shell.dataset.mapSrc;
    shell.replaceChildren(iframe);
  };
  document.querySelector('.map-loader').addEventListener('click', load);
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) return resolve(existing);
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve(script);
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

async function initEmailJsForm() {
  const form = document.querySelector('#contact-form');
  const status = document.querySelector('.form-status');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const { publicKey, serviceId, templateId } = state.config.emailjs;
    if (!publicKey || publicKey.includes('YOUR_')) {
      status.textContent = 'Configura EmailJS en data/site-config.json para activar el envío real.';
      return;
    }
    status.textContent = 'Enviando...';
    try {
      await loadScript('https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js');
      window.emailjs.init({ publicKey });
      await window.emailjs.sendForm(serviceId, templateId, form);
      form.reset();
      status.textContent = 'Mensaje enviado correctamente.';
    } catch (error) {
      console.error(error);
      status.textContent = 'No se pudo enviar. Intenta por WhatsApp.';
    }
  });
}

function initAnalytics() {
  const { googleAnalyticsId, facebookPixelId } = state.config.analytics || {};
  const isConfigured = (value, placeholderText) => value && !value.includes(placeholderText) && !/^0+$/.test(value);
  const idle = window.requestIdleCallback || ((callback) => setTimeout(callback, 1200));
  idle(() => {
    if (isConfigured(googleAnalyticsId, 'XXXX')) {
      loadScript(`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`).then(() => {
        window.dataLayer = window.dataLayer || [];
        function gtag(){ window.dataLayer.push(arguments); }
        window.gtag = gtag;
        gtag('js', new Date());
        gtag('config', googleAnalyticsId, { anonymize_ip: true });
      });
    }
    if (isConfigured(facebookPixelId, '0000')) {
      window.fbq = function(){ window.fbq.callMethod ? window.fbq.callMethod.apply(window.fbq, arguments) : window.fbq.queue.push(arguments); };
      window.fbq.queue = [];
      window.fbq.version = '2.0';
      loadScript('https://connect.facebook.net/en_US/fbevents.js').then(() => {
        window.fbq('init', facebookPixelId);
        window.fbq('track', 'PageView');
      });
    }
  });
}

async function init() {
  [state.products, state.config] = await Promise.all([
    loadJson('data/products.json', fallbackProducts),
    loadJson('data/site-config.json', fallbackConfig)
  ]);
  document.querySelector('#current-year').textContent = new Date().getFullYear();
  initNavigation();
  initFilters();
  initTheme();
  initCarousel();
  initLightbox();
  initMaps();
  initEmailJsForm();
  renderFeaturedProducts();
  renderProducts();
  refreshEnhancements();
  initAnalytics();
  window.AOS = { init: refreshEnhancements, refresh: refreshEnhancements };
}

init();
