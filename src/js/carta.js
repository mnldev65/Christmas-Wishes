
const STORAGE_KEY = 'christmasCodeUser';

const visitorNameElement = document.querySelector('#visitor-name');
const closeLetterButton = document.querySelector('#close-letter-btn');

function loadVisitorName() {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) {
        window.location.href = './create-character.html';
        return;
    }

    try {
        const userData = JSON.parse(savedData);

        if (!userData.name || !userData.name.trim()) {
            window.location.href = './create-character.html';
            return;
        }

        visitorNameElement.textContent = userData.name;

    } catch (error) {
        console.error('Não foi possível carregar os dados:', error);

        window.location.href = './create-character.html';
    }
}

function closeLetter() {
    window.location.href = './presents.html';
}

loadVisitorName();

closeLetterButton.addEventListener('click', closeLetter);
