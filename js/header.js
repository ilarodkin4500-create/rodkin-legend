document.addEventListener('DOMContentLoaded', () => {
    const burgerBtn = document.getElementById('burgerBtn');
    const headerNav = document.getElementById('headerNav');

    if (!burgerBtn || !headerNav) return;

    burgerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        burgerBtn.classList.toggle('header__burger--active');
        headerNav.classList.toggle('header__nav--open');
    });

    const navLinks = headerNav.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            burgerBtn.classList.remove('header__burger--active');
            headerNav.classList.remove('header__nav--open');
        });
    });

    document.addEventListener('click', (e) => {
        if (!headerNav.contains(e.target) && !burgerBtn.contains(e.target)) {
            burgerBtn.classList.remove('header__burger--active');
            headerNav.classList.remove('header__nav--open');
        }
    });
});