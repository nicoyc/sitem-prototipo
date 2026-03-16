const navLinks = document.querySelectorAll('.nav-link');
const views = document.querySelectorAll('.view');

function setView(viewId) {
  views.forEach((view) => {
    view.classList.toggle('active', view.id === viewId);
  });
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.dataset.view === viewId);
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => setView(link.dataset.view));
});
