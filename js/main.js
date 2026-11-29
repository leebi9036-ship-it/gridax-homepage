(function () {
  'use strict';

  /* ---------- PRODUCT 데이터 ---------- */
  var products = [
    {
      label: 'SI (시스템 통합)',
      en: 'System Integration',
      desc: '고객의 비즈니스 환경에 최적화된 시스템을 설계 · 구축합니다.\n요구사항 분석부터 개발, 테스트, 납품까지 전 과정을 책임지는 토탈 IT 구축 서비스 제공합니다.',
      img: 'assets/images/product-si.jpg'
    },
    {
      label: '통합유지보수',
      en: 'Integrated Maintenance',
      desc: '구축된 시스템의 안정적인 운영을 위해 신속한 장애 대응을 제공합니다.\n지속적인 성능 개선과 보안 관리로 시스템의 최상의 상태를 유지합니다.',
      img: 'assets/images/product-maintenance.jpg'
    },
    {
      label: 'DX (디지털 전환)',
      en: 'Digital Transformation',
      desc: '기존 업무 프로세스를 디지털 기반으로 혁신합니다.\n노후화된 시스템을 현대화하고 데이터 기반의 스마트한 업무 환경으로 전환하여 기업 경쟁력을 높입니다.',
      img: 'assets/images/product-dx.png'
    },
    {
      label: 'AI 솔루션',
      en: 'Artificial Intelligence',
      desc: '머신러닝, 자연어처리, 컴퓨터비전 등 최신 AI 기술을 활용한 맞춤형 솔루션을 제공합니다.\n고객의 데이터를 분석하고 실질적인 비지니스 가치를 창출합니다.',
      img: 'assets/images/product-ai.png'
    },
    {
      label: '컨설팅',
      en: 'IT & TISAX Consultancy',
      desc: 'IT 전략 수립부터 TISAX 인증 획득까지, 전문 기술진이 직접 컨설팅하고 책임집니다.',
      img: 'assets/images/product-consulting.jpg'
    }
  ];

  var nav = document.getElementById('productNav');
  var content = document.getElementById('productContent');

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function renderProduct(i) {
    var p = products[i];
    content.innerHTML = '';
    var article = document.createElement('article');
    article.className = 'product-content-section';
    article.innerHTML =
      '<div class="product-section-text">' +
        '<p class="product-section-kicker">BUSINESS ' + pad(i + 1) + '</p>' +
        '<h3 class="product-section-title-en"></h3>' +
        '<h4 class="product-section-title-ko"></h4>' +
        '<p class="product-section-description"></p>' +
      '</div>' +
      '<div class="product-section-image-wrap" role="button" tabindex="0" aria-label="이미지 크게 보기">' +
        '<img class="product-section-image">' +
      '</div>';
    article.querySelector('.product-section-title-en').textContent = p.en;
    article.querySelector('.product-section-title-ko').textContent = p.label;
    article.querySelector('.product-section-description').textContent = p.desc;
    var img = article.querySelector('.product-section-image');
    img.src = p.img;
    img.alt = p.label;
    var wrap = article.querySelector('.product-section-image-wrap');
    wrap.addEventListener('click', function () { openModal(p.img, p.label); });
    wrap.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(p.img, p.label); }
    });
    content.appendChild(article);

    Array.prototype.forEach.call(nav.querySelectorAll('.product-nav-item'), function (b, j) {
      b.classList.toggle('active', j === i);
      b.setAttribute('aria-pressed', j === i ? 'true' : 'false');
    });
  }

  products.forEach(function (p, i) {
    var li = document.createElement('li');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'product-nav-item';
    btn.innerHTML = '<span class="product-nav-number">' + pad(i + 1) + '</span><span class="product-nav-label"></span>';
    btn.querySelector('.product-nav-label').textContent = p.label;
    btn.addEventListener('click', function () { renderProduct(i); });
    li.appendChild(btn);
    nav.appendChild(li);
  });
  renderProduct(0);

  /* ---------- 이미지 모달 ---------- */
  var modal = document.getElementById('imageModal');
  var modalImg = document.getElementById('imageModalImg');
  function openModal(src, alt) {
    modalImg.src = src;
    modalImg.alt = alt;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }
  document.getElementById('imageModalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  /* ---------- 모바일 메뉴 ---------- */
  var mobileMenu = document.getElementById('mobileMenu');
  var mobileSpace = document.getElementById('mobileSpace');
  var menuOpen = document.getElementById('menuOpen');
  function setMenu(open) {
    mobileMenu.classList.toggle('open', open);
    mobileSpace.classList.toggle('open', open);
    menuOpen.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  menuOpen.addEventListener('click', function () { setMenu(true); });
  document.getElementById('menuClose').addEventListener('click', function () { setMenu(false); });
  mobileSpace.addEventListener('click', function () { setMenu(false); });

  /* ---------- 메뉴 이동 ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-target]'), function (a) {
    a.addEventListener('click', function (e) {
      var el = document.getElementById(a.getAttribute('data-target'));
      if (!el) return;
      e.preventDefault();
      setMenu(false);
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', '#' + el.id);
    });
  });

  /* ---------- 헤더 상태 & 활성 메뉴 ---------- */
  var header = document.getElementById('header');
  var hero = document.getElementById('mainPage');
  var sectionIds = ['goalPage', 'productPage', 'aboutPage', 'contactPage'];
  var menuLinks = document.querySelectorAll('.web-menu a, .mobile-menu li a');

  function onScroll() {
    var y = window.scrollY;
    var heroBottom = hero.offsetTop + hero.offsetHeight - 80;
    header.classList.toggle('header--transparent', y < heroBottom - 1);
    header.classList.toggle('scrolled', y > 10);

    var current = null;
    sectionIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
    });
    Array.prototype.forEach.call(menuLinks, function (l) {
      l.classList.toggle('active', l.getAttribute('data-target') === current);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- 등장 애니메이션 ---------- */
  var fades = document.querySelectorAll('.fade');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    Array.prototype.forEach.call(fades, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(fades, function (el) { el.classList.add('visible'); });
  }

  /* ---------- 상담신청 폼 ----------
     정적 사이트이므로 메일 앱으로 내용을 보냅니다.
     서버(폼 서비스) 연동 시 이 부분만 교체하면 됩니다. */
  var form = document.getElementById('contactForm');
  var note = document.getElementById('contactNote');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var body =
      '업체/회사명: ' + f.company.value + '\n' +
      '이름: ' + f.name.value + '\n' +
      '연락처: ' + f.phone.value + '\n' +
      '이메일: ' + f.email.value + '\n\n' +
      '문의 내용:\n' + f.inquiry.value;
    var subject = '[상담신청] ' + (f.company.value || f.name.value);
    window.location.href = 'mailto:gridax25@gridax.co.kr?subject=' +
      encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    note.textContent = '메일 앱이 열리면 내용을 확인 후 전송해 주세요.';
    note.hidden = false;
  });
})();
