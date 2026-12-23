/* PIANOT account experience — progressive enhancement for the existing static demo. */
(function () {
  'use strict';
  const file = (location.pathname.split('/').pop() || 'dashboard.html').replace('.html', '');
  const page = file === 'order-details' ? 'orders' : file;
  const read = (key, fallback) => {
    try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
    catch (_) { return fallback; }
  };
  const fa = value => new Intl.NumberFormat('fa-IR').format(Number(value) || 0);
  const wishes = read('pianot_wish', []);
  const profile = read('pianot_profile', {});
  const displayName = profile.fullName || 'کاربر PIANOT';

  document.querySelectorAll('[data-panel-link]').forEach(link => {
    if (link.dataset.panelLink === page) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
  document.querySelectorAll('[data-panel-wish-count]').forEach(el => el.textContent = fa(wishes.length));
  document.querySelectorAll('[data-panel-user-name]').forEach(el => el.textContent = displayName);

  // A dedicated mobile navigation: the desktop sidebar remains available on larger screens.
  const navItems = [
    ['dashboard.html', '⌂', 'خانه', 'dashboard'],
    ['library.html', '♫', 'کتابخانه', 'library'],
    ['orders.html', '▤', 'سفارش‌ها', 'orders'],
    ['wishlist.html', '♡', 'علاقه‌مندی', 'wishlist'],
    ['profile.html', '♙', 'حساب من', 'profile']
  ];
  if (!document.querySelector('.panel-mobile-nav')) {
    const nav = document.createElement('nav');
    nav.className = 'panel-mobile-nav';
    nav.setAttribute('aria-label', 'ناوبری پنل کاربری');
    nav.innerHTML = navItems.map(([href, icon, label, key]) =>
      `<a href="${href}"${key === page ? ' class="active" aria-current="page"' : ''}><span class="mobile-nav-icon" aria-hidden="true">${icon}</span><span>${label}</span>${key === 'wishlist' ? `<em>${fa(wishes.length)}</em>` : ''}</a>`
    ).join('');
    document.body.appendChild(nav);
  }

  // Compact account identity strip on mobile, without duplicating desktop navigation.
  const layout = document.querySelector('.user-panel-layout');
  if (layout && !document.querySelector('.mobile-account-strip')) {
    const strip = document.createElement('a');
    strip.className = 'mobile-account-strip';
    strip.href = 'profile.html';
    strip.innerHTML = `<span class="mobile-account-avatar" aria-hidden="true">♙</span><span class="mobile-account-copy"><small>فضای شخصی PIANOT</small><strong data-mobile-user-name></strong></span><span class="mobile-account-arrow" aria-hidden="true">←</span>`;
    layout.parentNode.insertBefore(strip, layout);
    strip.querySelector('[data-mobile-user-name]').textContent = displayName;
  }

  const profileForm = document.querySelector('#profile-form');
  if (profileForm) {
    ['fullName', 'phone', 'email'].forEach(name => {
      if (profile[name] && profileForm.elements[name]) profileForm.elements[name].value = profile[name];
    });
    profileForm.addEventListener('submit', event => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(profileForm).entries());
      if (!data.fullName.trim()) { notify('لطفاً نام و نام خانوادگی را وارد کن.', 'error'); profileForm.elements.fullName.focus(); return; }
      localStorage.setItem('pianot_profile', JSON.stringify(data));
      document.querySelectorAll('[data-panel-user-name], [data-mobile-user-name]').forEach(el => el.textContent = data.fullName);
      notify('اطلاعات حساب در این مرورگر ذخیره شد.', 'success');
    });
  }

  const passwordForm = document.querySelector('#password-form');
  if (passwordForm) {
    passwordForm.addEventListener('submit', event => {
      event.preventDefault();
      const current = passwordForm.elements.currentPassword.value;
      const next = passwordForm.elements.newPassword.value;
      const confirm = passwordForm.elements.confirmPassword.value;
      if (!current) { notify('رمز عبور فعلی را وارد کن.', 'error'); passwordForm.elements.currentPassword.focus(); return; }
      if (next.length < 8) { notify('رمز جدید باید حداقل ۸ کاراکتر باشد.', 'error'); passwordForm.elements.newPassword.focus(); return; }
      if (next !== confirm) { notify('تکرار رمز عبور با رمز جدید یکسان نیست.', 'error'); passwordForm.elements.confirmPassword.focus(); return; }
      if (current === next) { notify('رمز جدید باید با رمز فعلی متفاوت باشد.', 'error'); return; }
      notify('فرم معتبر است؛ تغییر واقعی رمز به اتصال سامانه احراز هویت نیاز دارد.', 'success');
    });
  }

  function notify(message, type) {
    let el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
    el.textContent = message;
    el.dataset.state = type || 'info';
    el.classList.add('show');
    clearTimeout(notify.timer);
    notify.timer = setTimeout(() => el.classList.remove('show'), 3400);
  }
})();
