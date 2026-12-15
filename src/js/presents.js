const STORAGE_KEY = 'christmasCodeUser';
const presentButtons = document.querySelectorAll('.btn-presents');

const presents = [
    {
        type: 'mission',
        title: 'Uma missão de Natal'
    },
    {
        type: 'letter',
        title: 'Uma carta para o futuro'
    },
    {
        type: 'quiz',
        title: 'Desafio de Natal'
    },
    {
        type: 'message',
        title: 'O Espírito do Natal'
    },
    {
        type: 'page',
        url: './christmas.html'
    }
];

const missions = [
    {
        title: 'Espalhe gentileza',
        description: 'Faça um elogio sincero a alguém e torne o dia dessa pessoa mais especial.'
    },
    {
        title: 'Demonstre gratidão',
        description: 'Agradeça a alguém que fez diferença na sua vida neste ano.'
    },
    {
        title: 'Compartilhe alegria',
        description: 'Envie uma mensagem carinhosa para alguém de quem sente saudade.'
    }
];

const quizQuestions = [
    {
        question: 'Em qual data é comemorado o Natal?',
        answers: [
            '24 de dezembro',
            '25 de dezembro',
            '31 de dezembro'
        ],
        correct: 1,
        explanation: 'O Natal é comemorado tradicionalmente em 25 de dezembro.'
    },
    {
        question: 'Qual destas árvores é tradicionalmente associada ao Natal?',
        answers: [
            'Pinheiro',
            'Coqueiro',
            'Mangueira'
        ],
        correct: 0,
        explanation: 'O pinheiro é uma das árvores mais tradicionais da decoração natalina.'
    },
    {
        question: 'Qual destes elementos é bastante associado ao Natal?',
        answers: [
            'Abóbora',
            'Ovo de Páscoa',
            'Guirlanda'
        ],
        correct: 2,
        explanation: 'A guirlanda é um dos símbolos decorativos tradicionais do Natal.'
    },
    {
        question: 'Em qual país a tradição da árvore de Natal decorada se popularizou inicialmente?',
        answers: [
            'Estados Unidos',
            'Alemanha',
            'Inglaterra'
        ],
        correct: 1,
        explanation: 'A tradição de decorar árvores de Natal tem fortes raízes na Alemanha, onde se popularizou antes de se espalhar por outros países.'
    },
    {
        question: 'Qual personagem histórico inspirou a figura do Papai Noel?',
        answers: [
            'São Nicolau',
            'São Francisco de Assis',
            'Santo Antônio'
        ],
        correct: 0,
        explanation: 'São Nicolau foi um bispo conhecido por sua generosidade e por ajudar pessoas necessitadas, tornando-se uma das principais inspirações do Papai Noel.'
    },
    {
        question: 'Em qual país foi apresentada pela primeira vez a canção "Noite Feliz" (Silent Night)?',
        answers: [
            'Suíça',
            'Alemanha',
            'Áustria'
        ],
        correct: 2,
        explanation: 'A canção foi apresentada pela primeira vez em 1818, na cidade de Oberndorf, na Áustria.'
    }
];

const authorMessage = `
Eu estou pensando em você hoje porque é Natal,
e eu lhe desejo felicidade.

E amanhã, porque será o dia seguinte ao Natal,
eu ainda lhe desejarei felicidade.

Eu posso não ser capaz de lhe falar sobre isto diariamente,
porque posso estar ausente ou porque podemos estar muito ocupados.

Mas isso não faz diferença.
Meus pensamentos e meus desejos estarão com você da mesma forma.

Qualquer alegria ou sucesso que você tenha
me fará feliz. Me iluminará por todo o ano.

Eu desejo a você o Espírito do Natal.
`;

function createPopup() {
    const dialog = document.createElement('dialog');

    dialog.className = 'present-popup';

    dialog.innerHTML = `
        <div class="popup-content">

            <button
                type="button"
                class="popup-close"
                aria-label="Fechar surpresa"
            >
                &times;
            </button>

            <span class="popup-decoration" aria-hidden="true">
                ✦ ❄ ✦
            </span>

            <h2 class="popup-title"></h2>

            <div class="popup-body"></div>

            <span class="popup-footer">
                Christmas Wishes
            </span>

        </div>
    `;

    document.body.appendChild(dialog);
    return dialog;
}

const popup = createPopup();
const popupTitle = popup.querySelector('.popup-title');
const popupBody = popup.querySelector('.popup-body');
const closeButton = popup.querySelector('.popup-close');

function openPopup(title, content) {
    popupTitle.textContent = title;
    popupBody.innerHTML = content;

    popup.showModal();
}

function closePopup() {
    popup.close();
}

closeButton.addEventListener('click', closePopup);

popup.addEventListener('click', (event) => {
    if (event.target === popup) {
        closePopup();
    }
});

let selectedMission = null;

function showMission() {
    selectedMission = null;

    const missionCards = missions.map((mission, index) => `
        <button
            type="button"
            class="mission-option"
            data-mission="${index}"
        >
            <strong>${mission.title}</strong>
            <span>${mission.description}</span>
        </button>
    `).join('');

    openPopup(
        'Sua missão de Natal',
        `
            <p class="popup-description">
                O Natal também é feito de pequenos gestos.
                Escolha uma missão e espalhe um pouco de alegria!
            </p>

            <div class="mission-list">
                ${missionCards}
            </div>

            <p class="interaction-feedback" id="mission-feedback">
                Escolha uma das missões para continuar.
            </p>

            <button
                type="button"
                class="popup-action"
                id="complete-mission"
                disabled
            >
                Concluí minha missão
            </button>
        `
    );

    const missionOptions = popup.querySelectorAll('.mission-option');
    const completeButton = popup.querySelector('#complete-mission');
    const feedback = popup.querySelector('#mission-feedback');

    missionOptions.forEach((button) => {
        button.addEventListener('click', () => {
            selectedMission = Number(button.dataset.mission);

            missionOptions.forEach((option) => {
                option.classList.remove('selected');
            });

            button.classList.add('selected');

            completeButton.disabled = false;

            feedback.textContent =
                'Missão escolhida! Quando realizar a ação, confirme abaixo.';
        });
    });

    completeButton.addEventListener('click', () => {
        if (selectedMission === null) {
            return;
        }

        const mission = missions[selectedMission];

        popupBody.innerHTML = `
            <div class="success-message">
                <span class="success-icon">✦</span>

                <h3>Missão concluída!</h3>

                <p>
                    Você escolheu: <strong>${mission.title}</strong>.
                </p>

                <p>
                    Que esse pequeno gesto ajude a espalhar
                    o verdadeiro espírito do Natal!
                </p>

                <button
                    type="button"
                    class="popup-action"
                    id="finish-mission"
                >
                    Continuar
                </button>
            </div>
        `;

        popup.querySelector('#finish-mission')
            .addEventListener('click', closePopup);
    });
}

function showLetter() {
    const savedData = localStorage.getItem(STORAGE_KEY);

    let visitorName = 'Eu';

    if (savedData) {
        try {
            const userData = JSON.parse(savedData);

            if (typeof userData.name === 'string' && userData.name.trim()) {
                visitorName = userData.name.trim();
            }
        } catch (error) {
            console.error('Não foi possível carregar o nome:', error);
        }
    }

    openPopup(
        'Uma carta para o futuro',
        `
            <p class="popup-description">
                Imagine que você está escrevendo para si mesmo,
                mas que só irá ler esta carta no próximo Natal.
            </p>

            <form id="future-letter-form">

                <label for="letter-dream">
                    Quais sonhos você deseja realizar?
                </label>

                <textarea
                    id="letter-dream"
                    rows="3"
                    maxlength="500"
                    placeholder="Escreva seus sonhos..."
                    required
                ></textarea>

                <label for="letter-goal">
                    O que você espera conquistar até lá?
                </label>

                <textarea
                    id="letter-goal"
                    rows="3"
                    maxlength="500"
                    placeholder="Escreva suas expectativas..."
                    required
                ></textarea>

                <label for="letter-message">
                    O que gostaria de dizer ao seu eu do futuro?
                </label>

                <textarea
                    id="letter-message"
                    rows="3"
                    maxlength="500"
                    placeholder="Deixe uma mensagem para você mesmo..."
                    required
                ></textarea>

                <button type="submit" class="popup-action">
                    Preparar minha carta
                </button>

            </form>

            <div id="letter-preview" hidden></div>
        `
    );

    const form = popup.querySelector('#future-letter-form');
    const preview = popup.querySelector('#letter-preview');

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const dream = popup.querySelector('#letter-dream').value.trim();
        const goal = popup.querySelector('#letter-goal').value.trim();
        const message = popup.querySelector('#letter-message').value.trim();

        if (!dream || !goal || !message) {
            return;
        }

        const letter = `
Para mim, no próximo Natal,

Olá, ${visitorName}!

Espero que, ao ler esta carta, você esteja bem.

Meus sonhos para este próximo ano:
${dream}

O que espero conquistar:
${goal}

Uma mensagem para o meu eu do futuro:
${message}

Que você nunca deixe de acreditar nos seus sonhos.

Com carinho,
${visitorName}.
        `.trim();

        form.hidden = true;
        preview.hidden = false;

        preview.innerHTML = `
            <div class="letter-result">
                <h3>Minha carta para o futuro</h3>

                <pre class="letter-text"></pre>

                <button
                    type="button"
                    class="popup-action"
                    id="copy-letter"
                >
                    Copiar minha carta
                </button>

                <p class="interaction-feedback" id="copy-feedback">
                    Guarde essa mensagem para reler no próximo Natal!
                </p>

                <button
                    type="button"
                    class="popup-secondary"
                    id="edit-letter"
                >
                    Editar carta
                </button>
            </div>
        `;

        preview.querySelector('.letter-text').textContent = letter;

        preview.querySelector('#copy-letter')
            .addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(letter);

                    preview.querySelector('#copy-feedback').textContent =
                        'Sua carta foi copiada! Guarde-a com carinho.';
                } catch (error) {
                    preview.querySelector('#copy-feedback').textContent =
                        'Não foi possível copiar automaticamente. Você pode selecionar e copiar o texto da carta.';
                }
            });

        preview.querySelector('#edit-letter')
            .addEventListener('click', () => {
                preview.hidden = true;
                form.hidden = false;
            });
    });
}

let currentQuestion = 0;
let quizScore = 0;

function showQuiz() {
    currentQuestion = 0;
    quizScore = 0;

    renderQuestion();
}

function renderQuestion() {
    const questionData = quizQuestions[currentQuestion];

    const answersHTML = questionData.answers.map((answer, index) => `
        <button
            type="button"
            class="quiz-option"
            data-answer="${index}"
        >
            ${answer}
        </button>
    `).join('');

    openPopup(
        'Desafio de Natal',
        `
            <p class="quiz-progress">
                Pergunta ${currentQuestion + 1} de ${quizQuestions.length}
            </p>

            <h3 class="quiz-question">
                ${questionData.question}
            </h3>

            <div class="quiz-answers">
                ${answersHTML}
            </div>

            <p class="interaction-feedback" id="quiz-feedback">
                Escolha uma resposta!
            </p>

            <button
                type="button"
                class="popup-action"
                id="next-question"
                hidden
            >
                Próxima pergunta
            </button>
        `
    );

    const answerButtons = popup.querySelectorAll('.quiz-option');
    const feedback = popup.querySelector('#quiz-feedback');
    const nextButton = popup.querySelector('#next-question');

    answerButtons.forEach((button) => {
        button.addEventListener('click', () => {
            if (nextButton.hidden === false) {
                return;
            }

            const selectedAnswer = Number(button.dataset.answer);

            const isCorrect = selectedAnswer === questionData.correct;

            if (isCorrect) {
                quizScore++;
                feedback.textContent = 'Muito bem! Resposta correta!';
                button.classList.add('correct');
            } else {
                feedback.textContent = questionData.explanation;
                button.classList.add('incorrect');

                answerButtons[questionData.correct]
                    .classList.add('correct');
            }

            answerButtons.forEach((option) => {
                option.disabled = true;
            });

            nextButton.hidden = false;

            nextButton.textContent =
                currentQuestion === quizQuestions.length - 1
                    ? 'Ver resultado'
                    : 'Próxima pergunta';
        });
    });

    nextButton.addEventListener('click', () => {
        currentQuestion++;

        if (currentQuestion < quizQuestions.length) {
            renderQuestion();
        } else {
            showQuizResult();
        }
    });
}

function showQuizResult() {
    let resultMessage;

    if (quizScore === 6) {
        resultMessage = 'Incrível! Você conhece muito bem o Natal!';
    } else if (quizScore === 4) {
        resultMessage = 'Muito bem! Você acertou a maioria!';
    } else {
        resultMessage = 'Continue descobrindo curiosidades natalinas!';
    }

    openPopup(
        'Seu resultado',
        `
            <div class="quiz-result">
                <span class="success-icon">✦</span>

                <h3>${quizScore} de ${quizQuestions.length} acertos!</h3>

                <p>${resultMessage}</p>

                <button
                    type="button"
                    class="popup-action"
                    id="restart-quiz"
                >
                    Tentar novamente
                </button>
            </div>
        `
    );

    popup.querySelector('#restart-quiz')
        .addEventListener('click', showQuiz);
}


function showAuthorMessage() {
    openPopup(
        'O Espírito do Natal',
        `
            <div class="author-message">
                <p class="author-text"></p>

                <h3>Henry Van Dyke</h3>

                <p class="author-credit">
                    Texto adaptado de "The Spirit of Christmas".
                </p>
            </div>
        `
    );

    popup.querySelector('.author-text').textContent =
        authorMessage.trim();
}

presentButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
        const present = presents[index];

        if (!present) {
            return;
        }

        switch (present.type) {
            case 'mission':
                showMission();
                break;

            case 'letter':
                showLetter();
                break;

            case 'quiz':
                showQuiz();
                break;

            case 'message':
                showAuthorMessage();
                break;

            case 'page':
                window.location.href = present.url;
                break;
        }
    });
});

const popupStyles = document.createElement('style');

popupStyles.textContent = `
    .present-popup {
        width: calc(100% - 36px);
        max-width: 430px;
        max-height: 85vh;
        margin: auto;
        padding: 0;
        overflow: auto;
        border: 1px solid #c9ad7d;
        border-radius: 8px;
        background: #f2e4c8;
        color: #30271c;
        box-shadow: 0 12px 35px rgba(0, 0, 0, 0.45);
    }

    .present-popup::backdrop {
        background: rgba(0, 0, 0, 0.75);
        backdrop-filter: blur(3px);
    }

    .popup-content {
        position: relative;
        padding: 38px 22px 28px;
        text-align: center;
        font-family: "Cormorant Garamond", serif;
    }

    .popup-close {
        position: absolute;
        top: 8px;
        right: 14px;
        border: none;
        background: transparent;
        color: #a32930;
        font-size: 32px;
        cursor: pointer;
    }

    .popup-decoration {
        display: block;
        margin-bottom: 12px;
        color: #a77b32;
        font-size: 25px;
    }

    .popup-title {
        margin-bottom: 18px;
        color: #244332;
        font-size: 29px;
        font-style: italic;
    }

    .popup-description {
        margin-bottom: 20px;
        font-size: 18px;
        line-height: 1.5;
    }

    .popup-footer {
        display: block;
        margin-top: 24px;
        color: #244332;
        font-size: 16px;
        font-style: italic;
    }

    .popup-action,
    .popup-secondary {
        width: 100%;
        min-height: 46px;
        margin-top: 16px;
        padding: 10px 16px;
        border: 1px solid #c9ad7d;
        border-radius: 6px;
        background: #a32930;
        color: #fff4dc;
        font-family: "Cormorant Garamond", serif;
        font-size: 18px;
        font-weight: 700;
        cursor: pointer;
    }

    .popup-action:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }

    .popup-secondary {
        background: transparent;
        color: #244332;
    }

    .interaction-feedback {
        margin-top: 16px;
        color: #244332;
        font-size: 17px;
        font-style: italic;
    }

    /* MISSÃO */

    .mission-list {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .mission-option {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 14px;
        border: 1px solid #c9ad7d;
        border-radius: 6px;
        background: #fffaf0;
        color: #30271c;
        font-family: "Cormorant Garamond", serif;
        text-align: left;
        cursor: pointer;
    }

    .mission-option strong {
        color: #244332;
        font-size: 19px;
    }

    .mission-option span {
        font-size: 16px;
        line-height: 1.4;
    }

    .mission-option.selected {
        border: 2px solid #a32930;
        background: #f8ead0;
    }

    /* CARTA */

    #future-letter-form {
        display: flex;
        flex-direction: column;
        gap: 9px;
        text-align: left;
    }

    #future-letter-form label {
        margin-top: 8px;
        color: #244332;
        font-size: 18px;
        font-weight: 700;
    }

    #future-letter-form textarea {
        width: 100%;
        min-height: 80px;
        padding: 10px;
        resize: vertical;
        border: 1px solid #c9ad7d;
        border-radius: 5px;
        background: #fffaf0;
        color: #30271c;
        font-family: "Cormorant Garamond", serif;
        font-size: 16px;
    }

    .letter-result {
        text-align: left;
    }

    .letter-result h3 {
        margin-bottom: 14px;
        color: #244332;
        font-size: 22px;
        text-align: center;
    }

    .letter-text {
        padding: 14px;
        white-space: pre-wrap;
        overflow-wrap: break-word;
        background: #fffaf0;
        border: 1px solid #c9ad7d;
        border-radius: 5px;
        color: #30271c;
        font-family: "Cormorant Garamond", serif;
        font-size: 17px;
        line-height: 1.5;
    }

    /* QUIZ */

    .quiz-progress {
        margin-bottom: 12px;
        color: #a32930;
        font-size: 16px;
        font-weight: 700;
    }

    .quiz-question {
        margin-bottom: 18px;
        color: #244332;
        font-size: 22px;
    }

    .quiz-answers {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .quiz-option {
        min-height: 44px;
        padding: 10px;
        border: 1px solid #c9ad7d;
        border-radius: 5px;
        background: #fffaf0;
        color: #30271c;
        font-family: "Cormorant Garamond", serif;
        font-size: 18px;
        cursor: pointer;
    }

    .quiz-option:disabled {
        cursor: default;
        opacity: 1;
    }

    .quiz-option.correct {
        border-color: #326b43;
        background: #dcebdc;
    }

    .quiz-option.incorrect {
        border-color: #a32930;
        background: #f3dddd;
    }

    .quiz-result,
    .success-message {
        text-align: center;
    }

    .quiz-result h3,
    .success-message h3 {
        color: #244332;
        font-size: 25px;
        margin: 12px 0;
    }

    .quiz-result p,
    .success-message p {
        font-size: 18px;
        line-height: 1.5;
    }

    .success-icon {
        color: #a77b32;
        font-size: 36px;
    }

    /* MENSAGEM DO AUTOR */

    .author-text {
        white-space: pre-line;
        font-size: 18px;
        line-height: 1.65;
        text-align: left;
    }

    .author-message h3 {
        margin-top: 22px;
        color: #244332;
        font-size: 21px;
        text-align: center;
    }

    .author-credit {
        margin-top: 5px;
        color: #66533c;
        font-size: 15px;
        font-style: italic;
        text-align: center;
    }

    .present-popup button:focus-visible,
    .present-popup textarea:focus-visible {
        outline: 3px solid #a77b32;
        outline-offset: 3px;
    }
`;

document.head.appendChild(popupStyles);
