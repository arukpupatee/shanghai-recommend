(function () {
  'use strict';

  // --- Mobile nav ---
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- Scroll reveal ---
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  // --- Place modal ---
  const placeData = {
    bund: {
      title: 'The Bund (外滩)',
      body: '[เติม: รายละเอียด The Bund — เวลาเปิด, วิธีไป, จุดถ่ายรูป, ค่าใช้จ่าย]',
      img: 'https://images.unsplash.com/photo-1535350356005-fd52b3b524fb?w=800&q=80&auto=format&fit=crop',
      alt: 'The Bund เซี่ยงไฮ้ยามค่ำคืน',
    },
    yu: {
      title: 'Yu Garden (豫园)',
      body: '[เติม: สวนโบราณ, ตลาด Yu Bazaar, ค่าเข้า, ช่วงเวลาที่แนะนำ]',
      img: 'https://images.unsplash.com/photo-1596436889104-f8747abdf592?w=800&q=80&auto=format&fit=crop',
      alt: 'สวนจีนโบราณ Yu Garden',
    },
    disney: {
      title: 'Shanghai Disney Resort',
      body: '[เติม: ตั๋ว, แอป Disney, ไรด์ที่ควรเล่น, เวลาเปิด-ปิด]',
      img: 'https://images.unsplash.com/photo-1513889960801-57cf4fafcbe7?w=800&q=80&auto=format&fit=crop',
      alt: 'สวนสนุก Disneyland',
    },
    tianzifang: {
      title: 'Tianzifang (田子坊)',
      body: '[เติม: ซอยศิลปะ, ร้านของฝาก, คาเฟ่แนะนำ]',
      img: 'https://images.unsplash.com/photo-1547981609-4c8a6d2f4906?w=800&q=80&auto=format&fit=crop',
      alt: 'ย่าน Tianzifang ซอยศิลปะ',
    },
  };

  const modal = document.getElementById('place-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalImg = document.getElementById('modal-img');
  const modalClose = document.querySelector('.modal-close');

  document.querySelectorAll('.place-card').forEach((card) => {
    const openModal = () => {
      const key = card.dataset.place;
      const data = placeData[key];
      if (!data || !modal) return;
      modalTitle.textContent = data.title;
      modalBody.textContent = data.body;
      if (modalImg) {
        modalImg.src = data.img;
        modalImg.alt = data.alt;
      }
      modal.showModal();
    };

    card.addEventListener('click', openModal);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal();
      }
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener('click', () => modal.close());
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.close();
    });
  }
})();
