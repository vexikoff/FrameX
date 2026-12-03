(() => {
  const on = /framex/i.test(navigator.userAgent);

  window.framex = { on };

  if (!on) return;

  const add = () => {
    document.body.classList.add('framex');
    const m = document.createElement('meta');
    m.name = 'framex';
    m.content = '1';
    document.head.appendChild(m);
  };

  if (document.body) add();
  else document.addEventListener('DOMContentLoaded', add, { once: true });
})();
