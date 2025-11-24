// main.js - navigation logic and clickable-word behavior

document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');

  function showSection(id){
    sections.forEach(s => s.id === id ? s.classList.add('active') : s.classList.remove('active'));
    links.forEach(l => l.dataset.section === id ? l.classList.add('active') : l.classList.remove('active'));
    // scroll to top of container when switching
    window.scrollTo({top:0, behavior:'smooth'});
  }

  links.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = link.dataset.section;
      showSection(target);
    });
  });

  // clickable words in Home
  const wordBtns = document.querySelectorAll('.word-btn');
  const output = document.getElementById('word-output');

  wordBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      output.textContent = btn.dataset.text;
    });
  });

  // default show home
  showSection('home');
});
