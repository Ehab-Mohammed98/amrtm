document.addEventListener('DOMContentLoaded', () => {
  // 1) قائمة الجوال
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // 2) البحث والفلترة في قسم الخدمات
  const searchInput = document.getElementById('serviceSearch');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');
  const noResults = document.getElementById('noResults');

  let activeCategory = 'all';

  function filterServices() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    serviceCards.forEach((card) => {
      const category = card.dataset.category;
      const title = (card.dataset.title || '').toLowerCase();
      const text = card.textContent.toLowerCase();

      const matchesCategory = activeCategory === 'all' || category === activeCategory;
      const matchesSearch = !query || title.includes(query) || text.includes(query);

      if (matchesCategory && matchesSearch) {
        card.style.display = 'flex';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    noResults.hidden = visibleCount !== 0;
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.filter;
      filterServices();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', filterServices);
  }

  // 3) تفاعل زر "ابدأ الطلب" (تمهيد لربطه بنموذج الطلب في الخطوة القادمة)
  const actionButtons = document.querySelectorAll('.card-action');
  actionButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedService = btn.dataset.service;
      alert(`تم اختيار خدمة: ${selectedService}\n(في الخطوة القادمة سنربطها بنموذج تقديم الطلب مباشرة)`);
    });
  });

  // 4) زر تبديل اللغة (معاينة مبدئية)
  const langBtn = document.getElementById('langBtn');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const html = document.documentElement;
      if (html.dir === 'rtl') {
        html.dir = 'ltr';
        html.lang = 'en';
        langBtn.textContent = 'AR';
      } else {
        html.dir = 'rtl';
        html.lang = 'ar';
        langBtn.textContent = 'EN';
      }
    });
  }
});
