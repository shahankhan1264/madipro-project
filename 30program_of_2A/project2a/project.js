// project.js me daalo
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.custom-navbar');
  if(window.scrollY > 50){ // scroll 50px se zyada hua
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});
