document.addEventListener('DOMContentLoaded', () => {
  const faqGroups = document.querySelectorAll('.faq-group');

  faqGroups.forEach(group => {
    const header = group.querySelector('.faq-group-header');

    header.addEventListener('click', () => {
      const isOpen = group.classList.contains('open');

      // 1. Close all accordions
      faqGroups.forEach(g => {
        g.classList.remove('open');
        g.querySelector('.faq-group-body').classList.remove('open');
      });

      // 2. If it was closed, open it
      if (!isOpen) {
        group.classList.add('open');
        group.querySelector('.faq-group-body').classList.add('open');
      }
    });
  });
});


// mobile menu
document.addEventListener('DOMContentLoaded', () => {
  const hamburgerButton = document.querySelector('.hamburger-button');
  const mobileMenu = document.querySelector('.mobile-menu');

  hamburgerButton.addEventListener('click', () => mobileMenu.classList.toggle('active'));
});
