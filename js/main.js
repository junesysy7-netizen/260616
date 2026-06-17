/* ==========================================
   세무법인 홈페이지 - 메인 스크립트
   ========================================== */

(function () {
  'use strict';

  /* ---------- HEADER SCROLL ---------- */
  const header = document.getElementById('header');
  function onScroll() {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    toggleTopBtn();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- HAMBURGER ---------- */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', function () {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  document.querySelectorAll('.mobile-link').forEach(function (link) {
    link.addEventListener('click', function () {
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- HERO SLIDER ---------- */
  const slides     = document.querySelectorAll('.hero-slide');
  const slideBtns  = document.querySelectorAll('.slide-btn');
  let currentSlide = 0;
  let slideTimer;

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    slideBtns[currentSlide].classList.remove('active');
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    slideBtns[currentSlide].classList.add('active');
  }

  function nextSlide() {
    goToSlide((currentSlide + 1) % slides.length);
  }

  function startAutoPlay() {
    slideTimer = setInterval(nextSlide, 5000);
  }

  function stopAutoPlay() {
    clearInterval(slideTimer);
  }

  slideBtns.forEach(function (btn, i) {
    btn.addEventListener('click', function () {
      stopAutoPlay();
      goToSlide(i);
      startAutoPlay();
    });
  });

  startAutoPlay();

  /* ---------- SCROLL ANIMATIONS (AOS-like) ---------- */
  function initAOS() {
    const elements = document.querySelectorAll('[data-aos]');

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.getAttribute('data-aos-delay') || '0', 10);
          setTimeout(function () {
            entry.target.classList.add('aos-animate');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  initAOS();

  /* ---------- COUNT-UP NUMBERS ---------- */
  function countUp(el, target, duration) {
    var start = 0;
    var step  = target / (duration / 16);
    var timer = setInterval(function () {
      start += step;
      if (start >= target) {
        start = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(start).toLocaleString('ko-KR');
    }, 16);
  }

  var numbersObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('[data-target]').forEach(function (el) {
          countUp(el, parseInt(el.getAttribute('data-target'), 10), 1800);
        });
        numbersObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  var numbersBar = document.querySelector('.numbers-bar');
  if (numbersBar) numbersObserver.observe(numbersBar);

  /* ---------- SMOOTH ANCHOR ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var offset = 80; // header height
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ---------- TOP BUTTON ---------- */
  var topBtn = document.getElementById('topBtn');

  function toggleTopBtn() {
    if (window.scrollY > 400) {
      topBtn.classList.add('visible');
    } else {
      topBtn.classList.remove('visible');
    }
  }

  topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- CONTACT FORM ---------- */
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var name    = document.getElementById('name').value.trim();
      var phone   = document.getElementById('phone').value.trim();
      var service = document.getElementById('service').value;
      var message = document.getElementById('message').value.trim();
      var privacy = document.getElementById('privacy').checked;

      if (!name || !phone || !service || !message || !privacy) {
        alert('필수 항목을 모두 입력해 주세요.');
        return;
      }

      // 실제 운영 시 이 부분을 서버 전송 로직으로 교체하세요.
      alert('문의가 접수되었습니다.\n빠른 시일 내에 연락드리겠습니다.\n감사합니다.');
      contactForm.reset();
    });
  }

})();
