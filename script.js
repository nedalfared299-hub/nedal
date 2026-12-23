(() => {
  'use strict';

  // Mobile navigation toggle
  const menuToggle = document.getElementById('menu-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active nav link on scroll
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // Interactive POS sector switcher
  const posDetails = {
    pharmacy: {
      title: 'نظام الصيدليات:',
      text: 'إدارة الأدوية وتواريخ الصلاحية، قراءة الباركود، تنبيهات النواقص، وجرد يومي دقيق.'
    },
    restaurant: {
      title: 'نظام المطاعم:',
      text: 'إدارة الطاولات والطلبات، طباعة بونات المطبخ، حسابات الدليفري، وتقارير المبيعات اليومية.'
    },
    grocery: {
      title: 'نظام محلات البقالة:',
      text: 'بيع سريع بالباركود، دعم الميزان الإلكتروني، متابعة الأرباح والمصروفات، وتقارير الأصناف الأكثر مبيعاً.'
    },
    apparel: {
      title: 'نظام محلات الملابس:',
      text: 'تصنيف المنتجات حسب المقاس واللون والموديل، طباعة استيكرات الباركود، وإدارة الاستبدال والمرتجعات.'
    },
    clinic: {
      title: 'نظام العيادات:',
      text: 'حجز المواعيد، تسجيل بيانات المرضى، تنظيم دور الكشف، ومتابعة الإيرادات اليومية للعيادة.'
    },
    center: {
      title: 'نظام المراكز التعليمية:',
      text: 'تسجيل الطلاب والمجموعات، متابعة الاشتراكات الشهرية والحضور، وإصدار إيصالات السداد الفورية.'
    }
  };

  const sectorButtons = document.querySelectorAll('.sector-pill');
  const posDetailEl = document.getElementById('pos-sector-detail');

  sectorButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sector;
      const data = posDetails[key];
      if (!data || !posDetailEl) return;

      sectorButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
      });

      posDetailEl.innerHTML = '';
      const strong = document.createElement('strong');
      strong.textContent = `${data.title} `;
      posDetailEl.appendChild(strong);
      posDetailEl.appendChild(document.createTextNode(data.text));
    });
  });

  // Interactive Project Preview Modal
  const modal = document.getElementById('demo-modal');
  const modalTitle = document.getElementById('demo-modal-title');
  const modalContent = document.getElementById('demo-modal-content');
  const modalClose = document.getElementById('demo-modal-close');
  const demoTriggers = document.querySelectorAll('.open-demo-btn');

  let lastFocusedEl = null;

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  function renderPortalDemo() {
    if (!modalTitle || !modalContent) return;
    modalTitle.textContent = 'معاينة: بوابة نتائج الطلاب - مدرسة أبو مصطفى الثانوية المشتركة';
    modalContent.innerHTML = `
      <div class="demo-box">
        <p style="margin:0;color:var(--ink-secondary);font-size:0.93rem;">
          جرّب نموذج واجهة الاستعلام برقم الجلوس (مثال جاهز: <strong dir="ltr">1024</strong> أو <strong dir="ltr">1025</strong>):
        </p>
        <div class="demo-row">
          <input type="text" id="demo-seat-input" value="1024" placeholder="أدخل رقم الجلوس" aria-label="رقم الجلوس" />
          <button type="button" class="btn btn-primary" id="demo-seat-btn">استعلام</button>
        </div>
        <div class="demo-result-card" id="demo-seat-result">
          <h4>نتيجة الطالب — الصف الأول الثانوي</h4>
          <div class="demo-result-grid">
            <div><strong>الاسم:</strong> أحمد محمد عبد الله</div>
            <div><strong>رقم الجلوس:</strong> <span dir="ltr">1024</span></div>
            <div><strong>المجموع:</strong> <span dir="ltr">268 / 280</span></div>
            <div><strong>الحالة:</strong> ناجح بتقدير ممتاز</div>
          </div>
        </div>
      </div>
    `;

    const sampleStudents = {
      '1024': { name: 'أحمد محمد عبد الله', total: '268 / 280', status: 'ناجح بتقدير ممتاز' },
      '1025': { name: 'مريم محمود السيد', total: '274 / 280', status: 'ناجحة بتقدير ممتاز' }
    };

    const seatInput = document.getElementById('demo-seat-input');
    const seatBtn = document.getElementById('demo-seat-btn');
    const seatResult = document.getElementById('demo-seat-result');

    if (seatBtn && seatInput && seatResult) {
      seatBtn.addEventListener('click', () => {
        const code = seatInput.value.trim();
        const found = sampleStudents[code] || {
          name: 'نموذج طالب تجريبي',
          total: '255 / 280',
          status: 'ناجح'
        };
        seatResult.innerHTML = `
          <h4>نتيجة الطالب — الصف الأول الثانوي</h4>
          <div class="demo-result-grid">
            <div><strong>الاسم:</strong> ${found.name}</div>
            <div><strong>رقم الجلوس:</strong> <span dir="ltr">${code || '1024'}</span></div>
            <div><strong>المجموع:</strong> <span dir="ltr">${found.total}</span></div>
            <div><strong>الحالة:</strong> ${found.status}</div>
          </div>
        `;
      });
    }
  }

  function renderExamDemo() {
    if (!modalTitle || !modalContent) return;
    modalTitle.textContent = 'معاينة: نموذج منصة الامتحانات الإلكترونية للمدرسين';
    modalContent.innerHTML = `
      <div class="demo-box">
        <p style="margin:0;color:var(--ink-secondary);font-size:0.93rem;">
          نموذج سؤال تفاعلي مع تصحيح تلقائي فوري:
        </p>
        <div class="demo-result-card">
          <h4 style="margin-bottom:0.65rem;">أي لغة تُستخدم لتنسيق الألوان والخطوط وتخطيط صفحات الويب؟</h4>
          <div class="exam-options" id="demo-exam-options">
            <button type="button" class="exam-option" data-correct="false">لغة <span lang="en">HTML</span></button>
            <button type="button" class="exam-option" data-correct="true">لغة <span lang="en">CSS</span></button>
            <button type="button" class="exam-option" data-correct="false">قواعد البيانات <span lang="en">SQL</span></button>
          </div>
          <p id="demo-exam-feedback" style="margin:0.75rem 0 0;font-weight:700;font-size:0.9rem;"></p>
        </div>
      </div>
    `;

    const options = document.querySelectorAll('.exam-option');
    const feedback = document.getElementById('demo-exam-feedback');
    options.forEach((opt) => {
      opt.addEventListener('click', () => {
        options.forEach((o) => o.classList.remove('correct', 'wrong'));
        const isCorrect = opt.dataset.correct === 'true';
        opt.classList.add(isCorrect ? 'correct' : 'wrong');
        if (feedback) {
          feedback.textContent = isCorrect
            ? 'إجابة صحيحة! تم احتساب الدرجة تلقائياً في سجل الطالب.'
            : 'إجابة غير صحيحة — الإجابة الصحيحة هي لغة CSS.';
        }
      });
    });
  }

  demoTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      lastFocusedEl = btn;
      if (btn.dataset.demo === 'portal') {
        renderPortalDemo();
      } else {
        renderExamDemo();
      }
      if (modal) {
        modal.hidden = false;
        modal.setAttribute('aria-hidden', 'false');
        modalClose?.focus();
      }
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  // Contact form handling with instant WhatsApp handoff
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('client-name')?.value.trim() || '';
      const contact = document.getElementById('client-contact')?.value.trim() || '';
      const details = document.getElementById('project-details')?.value.trim() || '';

      if (!name || !contact || !details) {
        formFeedback.hidden = false;
        formFeedback.classList.add('is-error');
        formFeedback.textContent = 'يرجى استكمال الاسم ووسيلة التواصل وتفاصيل المشروع قبل الإرسال.';
        return;
      }

      const waMessage = `مرحباً نضال، أنا ${name}.\nوسيلة التواصل: ${contact}\nتفاصيل المشروع:\n${details}`;
      const waUrl = `https://wa.me/201508226502?text=${encodeURIComponent(waMessage)}`;

      formFeedback.hidden = false;
      formFeedback.classList.remove('is-error');
      formFeedback.innerHTML = '';

      const msg = document.createElement('p');
      msg.style.margin = '0';
      msg.textContent = `شكراً لك يا ${name}! تم تجهيز تفاصيل مشروعك بنجاح. يمكنك إرسالها مباشرة عبر واتساب الآن:`;

      const actionWrap = document.createElement('div');
      actionWrap.className = 'form-feedback-actions';

      const waLink = document.createElement('a');
      waLink.href = waUrl;
      waLink.target = '_blank';
      waLink.rel = 'noopener noreferrer';
      waLink.className = 'btn btn-primary';
      waLink.textContent = 'إرسال التفاصيل عبر واتساب';

      actionWrap.appendChild(waLink);
      formFeedback.appendChild(msg);
      formFeedback.appendChild(actionWrap);
      contactForm.reset();
    });
  }
})();
