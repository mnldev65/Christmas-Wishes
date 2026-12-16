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

const exitLink = document.getElementById('saida');

if (exitLink) {
    exitLink.addEventListener('click', (event) => {
        event.preventDefault();

        const confirmation = confirm(
            'Deseja sair desta página e voltar ao início? ' +
            'Sua personalização continuará salva neste navegador.'
        );

        if (confirmation) {
            window.location.href = 'https://www.google.com';
        }
    });
}
