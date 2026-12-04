const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.main-navigation');
menuButton.addEventListener('click', () => navigation.classList.toggle('is-open'));

const siteHeader = document.querySelector('.site-header');
const heroSection = document.querySelector('.hero');

function updateHeaderOnScroll() {
  const limit = heroSection.offsetHeight - siteHeader.offsetHeight;
  siteHeader.classList.toggle('is-scrolled', window.scrollY > limit);
}

window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
window.addEventListener('resize', updateHeaderOnScroll);
updateHeaderOnScroll();
