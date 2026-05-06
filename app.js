 // Scroll reveal
 const reveals = document.querySelectorAll('.reveal');
 const observer = new IntersectionObserver((entries) => {
     entries.forEach(e => {
         if (e.isIntersecting) {
             e.target.classList.add('visible');
             observer.unobserve(e.target);
         }
     });
 }, { threshold: 0.12 });
 reveals.forEach(r => observer.observe(r));

 // Header scroll effect
 const header = document.getElementById('mainHeader');
 window.addEventListener('scroll', () => {
     header.style.background = window.scrollY > 50
         ? 'rgba(5,13,26,0.95)'
         : 'rgba(5,13,26,0.72)';
 });

 // Mobile menu
 const drawer = document.getElementById('navDrawer');
 document.getElementById('menuToggle').addEventListener('click', () => {
     drawer.classList.add('open');
 });
 document.getElementById('drawerClose').addEventListener('click', closeDrawer);
 function closeDrawer() { drawer.classList.remove('open'); }

 // Active nav link on scroll
 const sections = document.querySelectorAll('section[id]');
 const navLinks = document.querySelectorAll('.nav-links a');
 window.addEventListener('scroll', () => {
     let current = '';
     sections.forEach(s => {
         if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute('id');
     });
     navLinks.forEach(a => {
         a.classList.remove('active');
         if (a.getAttribute('href') === '#' + current) a.classList.add('active');
     });
 });