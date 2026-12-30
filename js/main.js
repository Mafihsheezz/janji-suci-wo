const toggle = document.querySelector('.navbar__toggle');
const menu = document.querySelector('.navbar__menu');

toggle.addEventListener('click', () => {
    const terbuka = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', terbuka);
});

// scroll ke atas kalau link menuju halaman yang sedang dibuka

const rapikan = (path) => path.replace(/index\.html$/, '');

document.querySelectorAll('.navbar__link').forEach((link) => {
    link.addEventListener('click', (event) => {
        if (rapikan(link.pathname) === rapikan(location.pathname)) {
            event.preventDefault();
            menu.classList.remove('is-open');
            toggle.setAttribute('aria-expanded', false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
});