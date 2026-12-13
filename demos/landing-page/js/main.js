document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileMenu();
  initScrollReveal();
  loadProjectConnectivity();
  loadListings('ALL');
  initFilterTabs();
  initMortgageCalculator();
  initLeadForm();
  initModal();
});

let cachedListings = [];

function initHeaderScroll() {
  const header = document.getElementById('siteHeader');
  const toggle = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
}

function initMobileMenu() {
  const btn = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

async function loadProjectConnectivity() {
  const listEl = document.getElementById('connectivityList');
  if (!listEl) return;

  const connectivity = [
    { place: 'Cầu Ba Son (Thủ Thiêm 2)', time: '2 phút', distance: '800 m' },
    { place: 'Phố đi bộ Nguyễn Huệ & Quận 1', time: '5 phút', distance: '2,2 km' },
    { place: 'Ga Metro số 1 (Ba Son)', time: '4 phút', distance: '1,5 km' },
    { place: 'Landmark 81 & Vinhomes Central Park', time: '7 phút', distance: '3,4 km' },
    { place: 'Khu đô thị Phú Mỹ Hưng (Quận 7)', time: '15 phút', distance: '8,5 km' },
    { place: 'Sân bay Quốc tế Tân Sơn Nhất', time: '20 phút', distance: '10,5 km' }
  ];

  listEl.innerHTML = connectivity
    .map(
      (item) => `
      <div class="connect-item">
        <div class="connect-time">${escapeHtml(item.time)}</div>
        <div class="connect-detail">
          <strong>${escapeHtml(item.place)}</strong>
          <span>Khoảng cách: ${escapeHtml(item.distance)}</span>
        </div>
      </div>
    `
    )
    .join('');
}

async function loadListings(category = 'ALL') {
  const grid = document.getElementById('listingsGrid');
  if (!grid) return;

  grid.innerHTML = '<p style="color:#5a6661">Đang tải giỏ hàng căn hộ...</p>';

  try {
    const res = await fetch('./data/listings.json');
    const allItems = await res.json();
    const items =
      category && category !== 'ALL'
        ? allItems.filter((item) => item.category.toLowerCase() === String(category).toLowerCase())
        : allItems;
    cachedListings = items;

    if (!items.length) {
      grid.innerHTML =
        '<p style="color:#5a6661">Hiện chưa có căn hộ thuộc phân khúc này trong đợt mở bán.</p>';
      return;
    }

    grid.innerHTML = items
      .map(
        (unit) => `
      <article class="unit-card">
        <div class="unit-media">
          <img src="${escapeHtml(unit.image)}" alt="${escapeHtml(unit.name)}" loading="lazy" />
          <span class="unit-badge">${escapeHtml(unit.status)}</span>
          <span class="unit-code">${escapeHtml(unit.code)}</span>
        </div>
        <div class="unit-body">
          <h3 class="unit-title">${escapeHtml(unit.name)}</h3>
          <p class="unit-meta">${escapeHtml(unit.floor)} • View ${escapeHtml(unit.view)}</p>

          <div class="unit-stats">
            <div>
              <span>Diện tích</span>
              <strong>${unit.area} m²</strong>
            </div>
            <div>
              <span>Loại căn</span>
              <strong>${unit.bedrooms > 0 ? unit.bedrooms + ' PN' : 'Thương mại'}</strong>
            </div>
            <div>
              <span>Hướng</span>
              <strong>${escapeHtml(unit.direction)}</strong>
            </div>
          </div>

          <p class="unit-highlight">${escapeHtml(unit.highlight)}</p>

          <div class="unit-footer">
            <div class="unit-price">
              <span>Giá tham khảo</span>
              <strong>${escapeHtml(unit.priceDisplay)}</strong>
            </div>
            <button class="btn btn-dark btn-sm" data-unit-id="${escapeHtml(unit.id)}">
              Xem chi tiết
            </button>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    grid.querySelectorAll('[data-unit-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const unit = cachedListings.find((u) => u.id === btn.dataset.unitId);
        if (unit) openUnitModal(unit);
      });
    });
  } catch (err) {
    console.error('Failed to load listings:', err);
    grid.innerHTML = '<p style="color:#b42318">Không thể tải danh sách căn hộ lúc này.</p>';
  }
}

function initFilterTabs() {
  const container = document.getElementById('filterTabs');
  if (!container) return;

  container.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      loadListings(btn.dataset.category);
    });
  });
}

function initModal() {
  const modal = document.getElementById('unitModal');
  const closeBtn = document.getElementById('modalClose');
  if (!modal || !closeBtn) return;

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  };

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

function openUnitModal(unit) {
  const modal = document.getElementById('unitModal');
  const body = document.getElementById('modalBody');
  if (!modal || !body) return;

  const featuresHtml = (unit.features || [])
    .map((f) => `<li>${escapeHtml(f)}</li>`)
    .join('');

  body.innerHTML = `
    <img class="modal-hero" src="${escapeHtml(unit.image)}" alt="${escapeHtml(unit.name)}" />
    <div class="modal-content">
      <span class="section-tag">MÃ CĂN ${escapeHtml(unit.code)} • ${escapeHtml(unit.status.toUpperCase())}</span>
      <h3 class="section-title" id="modalTitle" style="font-size:1.75rem;margin-bottom:8px;">
        ${escapeHtml(unit.name)}
      </h3>
      <p style="color:#5a6661;margin-bottom:16px;">
        ${escapeHtml(unit.floor)} • Diện tích ${unit.area} m² • Hướng ${escapeHtml(unit.direction)} • View ${escapeHtml(unit.view)}
      </p>
      <div style="font-family:var(--font-serif);font-size:1.65rem;color:#9e782b;font-weight:700;margin-bottom:12px;">
        Giá dự kiến: ${escapeHtml(unit.priceDisplay)} VNĐ
      </div>
      <p style="font-size:0.94rem;color:#16201c;"><strong>Điểm nổi bật:</strong> ${escapeHtml(unit.highlight)}</p>
      <ul class="modal-features">${featuresHtml}</ul>
      <button class="btn btn-gold btn-full" id="modalRegisterBtn">
        Đăng ký nhận mặt bằng &amp; bảng giá căn ${escapeHtml(unit.code)}
      </button>
    </div>
  `;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');

  document.getElementById('modalRegisterBtn').addEventListener('click', () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    const unitCodeInput = document.getElementById('unitCode');
    if (unitCodeInput) unitCodeInput.value = unit.code;
    document.getElementById('dang-ky').scrollIntoView({ behavior: 'smooth' });
  });
}

function initMortgageCalculator() {
  const priceEl = document.getElementById('calcPrice');
  const ratioEl = document.getElementById('calcRatio');
  const yearsEl = document.getElementById('calcYears');
  const rateEl = document.getElementById('calcRate');
  if (!priceEl || !ratioEl || !yearsEl || !rateEl) return;

  const update = () => {
    const priceBillion = parseFloat(priceEl.value);
    const ratio = parseFloat(ratioEl.value);
    const years = parseInt(yearsEl.value, 10);
    const annualRate = parseFloat(rateEl.value);

    const priceVnd = priceBillion * 1_000_000_000;
    const loanAmount = priceVnd * (ratio / 100);
    const downPayment = priceVnd - loanAmount;

    const months = years * 12;
    const monthlyRate = annualRate / 100 / 12;
    const monthlyPayment =
      (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, months))) /
      (Math.pow(1 + monthlyRate, months) - 1);

    document.getElementById('calcPriceVal').textContent = `${priceBillion.toFixed(1).replace('.', ',')} tỷ VNĐ`;
    document.getElementById('calcRatioVal').textContent = `${ratio}%`;
    document.getElementById('calcYearsVal').textContent = `${years} năm`;
    document.getElementById('calcRateVal').textContent = `${annualRate.toFixed(1).replace('.', ',')}% / năm`;

    const monthlyMillion = monthlyPayment / 1_000_000;
    document.getElementById('monthlyPayment').textContent = `${monthlyMillion.toFixed(1).replace('.', ',')} triệu`;
    document.getElementById('downPaymentVal').textContent = `${(downPayment / 1_000_000_000).toFixed(2).replace('.', ',')} tỷ VNĐ`;
    document.getElementById('loanAmountVal').textContent = `${(loanAmount / 1_000_000_000).toFixed(2).replace('.', ',')} tỷ VNĐ`;
  };

  [priceEl, ratioEl, yearsEl, rateEl].forEach((el) => el.addEventListener('input', update));
  update();
}

function initLeadForm() {
  const form = document.getElementById('leadForm');
  const feedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('submitBtn');
  if (!form || !feedback || !submitBtn) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    feedback.className = 'form-feedback';
    feedback.textContent = '';

    const payload = {
      fullName: form.fullName.value.trim(),
      phone: form.phone.value.trim(),
      email: form.email.value.trim(),
      interest: form.interest.value,
      unitCode: form.unitCode.value.trim(),
      note: form.note.value.trim()
    };

    const vnPhoneRegex = /^(0|\+84)[3|5|7|8|9][0-9]{8}$/;
    const cleanedPhone = payload.phone.replace(/[\s.-]/g, '');

    if (!payload.fullName || payload.fullName.length < 2) {
      feedback.className = 'form-feedback error';
      feedback.textContent = 'Vui lòng nhập họ và tên hợp lệ.';
      return;
    }

    if (!vnPhoneRegex.test(cleanedPhone)) {
      feedback.className = 'form-feedback error';
      feedback.textContent = 'Vui lòng nhập số điện thoại Việt Nam hợp lệ (VD: 0909123456).';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Đang gửi thông tin...';

    setTimeout(() => {
      feedback.className = 'form-feedback success';
      feedback.textContent =
        'Đăng ký thành công (Chế độ Demo)! Chuyên viên tư vấn The Saigon Lumière sẽ liên hệ quý khách trong vòng 15 phút.';
      form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = 'Gửi Đăng Ký Ngay';
    }, 350);
  });
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
