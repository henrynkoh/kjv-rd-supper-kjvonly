// ========================================
// KJV Lord's Supper - Landing Page Script
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  // Update GitHub link - uses data-repo attribute for easy config
  const githubLink = document.getElementById('github-link');
  if (githubLink) {
    const repoUrl = githubLink.dataset.repo || 'https://github.com';
    githubLink.href = repoUrl;
  }

  // Section spy for active nav
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));

  // Smooth scroll on nav click
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Mobile: toggle sidebar
  const sidebar = document.getElementById('sidebar');
  const menuToggle = document.getElementById('menu-toggle');
  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      menuToggle.classList.toggle('active');
    });
    document.body.addEventListener('click', (e) => {
      if (!sidebar.contains(e.target) && !e.target.closest('.github-fab') && !e.target.closest('.menu-toggle')) {
        sidebar.classList.remove('open');
        menuToggle.classList.remove('active');
      }
    });
  }
});
