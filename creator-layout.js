
function initLayout() {
  const h = document.getElementById('header-mount');
  const f = document.getElementById('footer-mount');
  if(h) h.innerHTML = `
    <nav id="navbar">
      <a href="index.html" class="brand">Zola.</a>
      <div class="nav-links">
        <a href="index.html">Home</a>
        <a href="portfolio.html">Portfolio</a>
        <a href="store.html">Store</a>
        <a href="booking.html">Contact</a>
      </div>
      <a href="booking.html" class="btn btn-primary">Book Me</a>
    </nav>`;
  if(f) f.innerHTML = `<footer><h2>Zola Nene</h2><p>Culinary Arts Creator</p></footer>`;
  
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if(nav) window.scrollY > 50 ? nav.classList.add('scrolled') : nav.classList.remove('scrolled');
  });
}
document.addEventListener('DOMContentLoaded', initLayout);
  