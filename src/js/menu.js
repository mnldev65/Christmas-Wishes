const btnMenu = document.getElementById('btnMenu');
const menuMobile = document.getElementById('container-itensMenu');
const overlay = document.getElementById('overlay');

btnMenu.addEventListener('click', () => {
    menuMobile.classList.toggle('active');
    overlay.classList.toggle('active');

    const menuAberto = menuMobile.classList.contains('active');

    btnMenu.setAttribute('aria-expanded', menuAberto);
});

overlay.addEventListener('click', () => {
    menuMobile.classList.remove('active');
    overlay.classList.remove('active');

    btnMenu.setAttribute('aria-expanded', 'false');
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        menuMobile.classList.remove('active');
        overlay.classList.remove('active');

        btnMenu.setAttribute('aria-expanded', 'false');
    }
});