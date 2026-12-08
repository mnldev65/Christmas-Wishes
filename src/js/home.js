
const STORAGE_KEY = 'christmasCodeUser';

const startButton = document.querySelector('.iniciar-btn');

function getSavedUser() {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) {
        alert('Nenhuma personalização encontrada. Por favor, crie seu personagem antes de iniciar a jornada.');
        return null;
    }

    try {

        const userData = JSON.parse(savedData);

        const validCharacters = ['menino', 'menina'];

        if (
            !userData.name ||
            !userData.name.trim() ||
            !validCharacters.includes(userData.characterId)
        ) {
            return null;
        }

        return userData;

    } catch (error) {

        console.error('Erro ao recuperar personalização:', error);

        return null;
    }
}

startButton.addEventListener('click', () => {
    const userData = getSavedUser();

    if (!userData) {

        window.location.href = './create-character.html';

        return;
    }

    alert(`Olá, ${userData.name}! Sua personalização está salva. Em breve sua jornada começará!`);

});
