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

const exitButtons = document.querySelectorAll('.btn-sair');

const modal = document.createElement('div');

modal.id = 'exit-modal';

modal.innerHTML = `
    <div class="exit-modal-content">
        <button class="exit-close" aria-label="Fechar popup">&times;</button>

        <div class="exit-decoration">❄</div>

        <h2>Já vai embora?</h2>

        <p>
            Foi um prazer compartilhar essa experiência de Natal com você!
        </p>

        <p>Tem certeza de que deseja encerrar sua visita?</p>

        <div class="exit-buttons">
            <button class="exit-confirm">Sim, encerrar visita</button>
            <button class="exit-cancel">Continuar explorando</button>
        </div>
    </div>
`;

document.body.appendChild(modal);

const style = document.createElement('style');

style.textContent = `
    #exit-modal {
        position: fixed;
        inset: 0;
        z-index: 9999;
        display: none;
        justify-content: center;
        align-items: center;
        padding: 20px;
        background: rgba(0, 0, 0, 0.7);
        backdrop-filter: blur(4px);
    }

    .exit-modal-content {
        position: relative;
        width: 100%;
        max-width: 420px;
        padding: 40px 30px;
        background: #F5EAD5;
        border: 2px solid #D6B875;
        border-radius: 12px;
        text-align: center;
        color: #183C30;
        box-shadow: 0 15px 40px rgba(0, 0, 0, 0.35);
        animation: exitAppear 0.3s ease;
    }

    .exit-close {
        position: absolute;
        top: 10px;
        right: 15px;
        border: none;
        background: none;
        color: #183C30;
        font-size: 28px;
        cursor: pointer;
    }

    .exit-decoration {
        margin-bottom: 12px;
        color: #A32930;
        font-size: 32px;
    }

    .exit-modal-content h2 {
        margin-bottom: 16px;
        font-family: 'Cormorant Garamond', serif;
        font-size: 32px;
    }

    .exit-modal-content p {
        margin-bottom: 12px;
        font-family: 'DM Sans', sans-serif;
        font-size: 15px;
        line-height: 1.6;
    }

    .exit-buttons {
        display: flex;
        flex-direction: column;
        gap: 12px;
        margin-top: 25px;
    }

    .exit-buttons button {
        width: 100%;
        padding: 13px;
        border-radius: 6px;
        font-family: 'DM Sans', sans-serif;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: 0.2s ease;
    }

    .exit-confirm {
        border: 1px solid #183C30;
        background: #183C30;
        color: #F5EAD5;
    }

    .exit-cancel {
        border: 1px solid #183C30;
        background: transparent;
        color: #183C30;
    }

    .exit-buttons button:hover {
        opacity: 0.85;
        transform: translateY(-2px);
    }

    @keyframes exitAppear {
        from {
            opacity: 0;
            transform: translateY(15px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @media (max-width: 480px) {
        .exit-modal-content {
            padding: 35px 22px;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .exit-modal-content {
            animation: none;
        }
    }
`;

document.head.appendChild(style);

const closeModal = () => {
    modal.style.display = 'none';
};

exitButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
        event.preventDefault();
        modal.style.display = 'flex';
    });
});

modal.querySelector('.exit-close').addEventListener('click', closeModal);

modal.querySelector('.exit-cancel').addEventListener('click', closeModal);

modal.querySelector('.exit-confirm').addEventListener('click', () => {
    localStorage.removeItem('christmasCodeUser');
    window.location.href = './index.html';
});

modal.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeModal();
    }
});
