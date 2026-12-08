const characterForm = document.getElementById('characterForm');

const visitorName = document.getElementById('visitorName');

const characterOptions = document.querySelectorAll(
    'input[name="character"]'
);

const formMessage = document.getElementById('formMessage');


const STORAGE_KEY = 'christmasCodeUser';

const characters = {
    menino: {
        id: 'menino',
        name: 'Menino'
    },

    menina: {
        id: 'menina',
        name: 'Menina'
    }
};

function loadCharacter() {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) {
        return;
    }

    try {
        const userData = JSON.parse(savedData);

        visitorName.value = userData.name || '';

        const selectedCharacter = document.querySelector(
            `input[name="character"][value="${userData.characterId}"]`
        );

        if (selectedCharacter) {
            selectedCharacter.checked = true;
        }

    } catch (error) {

        console.error('Erro ao recuperar os dados:', error);

        formMessage.textContent =
            'Não foi possível recuperar sua personalização.';

    }
}

function saveCharacter(event) {
    event.preventDefault();

    const name = visitorName.value.trim();

    const selectedOption = document.querySelector(
        'input[name="character"]:checked'
    );

    if (name === '') {

        formMessage.textContent =
            'Por favor, informe seu nome.';

        visitorName.focus();

        return;
    }

    if (!selectedOption) {

        formMessage.textContent =
            'Por favor, escolha um personagem.';

        return;
    }

    const characterId = selectedOption.value;

    const character = characters[characterId];

    if (!character) {

        formMessage.textContent =
            'Personagem inválido. Tente novamente.';

        return;
    }

    const userData = {
        name: name,
        characterId: character.id,
        characterName: character.name
    };

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(userData)
        );

        window.location.href = 'index.html';

    } catch (error) {

        console.error('Erro ao salvar os dados:', error);

        formMessage.textContent =
            'Não foi possível salvar sua personalização.';

    }

}


// EVENTOS

characterForm.addEventListener('submit', saveCharacter);


// REMOVER MENSAGEM DE ERRO AO DIGITAR

visitorName.addEventListener('input', () => {

    formMessage.textContent = '';

});


// REMOVER MENSAGEM DE ERRO AO ESCOLHER PERSONAGEM

characterOptions.forEach((option) => {

    option.addEventListener('change', () => {

        formMessage.textContent = '';

    });

});


// INICIALIZAR A PÁGINA

loadCharacter();
