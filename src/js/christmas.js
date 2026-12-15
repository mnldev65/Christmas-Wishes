
const STORAGE_KEY = 'christmasCodeUser';
const selectionSection = document.querySelector('#tree-selection');
const revealSection = document.querySelector('#tree-reveal');
const treeOptions = document.querySelectorAll('.tree-option');
const visitorNameElement = document.querySelector('#visitor-name');
const asciiTreeElement = document.querySelector('#ascii-tree');
const backButton = document.querySelector('#back-to-selection');

const trees = [
    {
        name: 'Modelo 1',
        file: './asciiart/04.html'
    },

    {
        name: 'Modelo 2',
        file: './asciiart/ascii-image02.html'
    },

    {
        name: 'Modelo 3',
        file: './asciiart/ascii-image.html'
    }
];

function loadVisitorName() {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) {
        window.location.href = './create-character.html';
        return false;
    }

    try {
        const userData = JSON.parse(savedData);

        if (
            !userData.name ||
            typeof userData.name !== 'string' ||
            !userData.name.trim()
        ) {
            window.location.href = './create-character.html';
            return false;
        }

        visitorNameElement.textContent = userData.name;

        return true;

    } catch (error) {
        console.error('Erro ao carregar os dados:', error);

        window.location.href = './create-character.html';
        return false;
    }
}

function revealTree(index) {
    const selectedTree = trees[index];

    if (!selectedTree) {
        console.error('Modelo de árvore não encontrado.');
        return;
    }

    asciiTreeElement.onload = function () {
        adjustTreeSize();
    };

    asciiTreeElement.src = selectedTree.file;

    asciiTreeElement.title = selectedTree.name;

    selectionSection.hidden = true;

    revealSection.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function backToSelection() {
    revealSection.hidden = true;

    selectionSection.hidden = false;

    asciiTreeElement.removeAttribute('src');

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

treeOptions.forEach((button) => {

    button.addEventListener('click', () => {

        const selectedIndex = Number(button.dataset.tree);

        revealTree(selectedIndex);

    });

});

backButton.addEventListener('click', backToSelection);

if (loadVisitorName()) {
    console.log('Christmas Wishes carregado com sucesso!');
}



function adjustTreeSize() {
    const treeDocument = asciiTreeElement.contentDocument;

    if (!treeDocument || !treeDocument.body) {
        return;
    }

    const treeBody = treeDocument.body;
    const treeHTML = treeDocument.documentElement;

    const wrapper = treeDocument.createElement('div');
    wrapper.id = 'tree-wrapper';

    while (treeBody.firstChild) {
        wrapper.appendChild(treeBody.firstChild);
    }

    treeBody.appendChild(wrapper);

    treeHTML.style.cssText = `
        width: 100%;
        height: 100%;
        overflow: hidden;
    `;

    treeBody.style.cssText = `
        width: 100%;
        height: 100%;
        margin: 0;
        padding: 0;
        overflow: hidden;
        display: flex;
        justify-content: center;
        align-items: center;
    `;

    wrapper.style.width = 'max-content';
    wrapper.style.height = 'max-content';

    const contentWidth = wrapper.scrollWidth;
    const contentHeight = wrapper.scrollHeight;

    const availableWidth = asciiTreeElement.clientWidth;
    const availableHeight = asciiTreeElement.clientHeight;

    if (
        !contentWidth ||
        !contentHeight ||
        !availableWidth ||
        !availableHeight
    ) {
        return;
    }

    const scale = Math.min(
        availableWidth / contentWidth,
        availableHeight / contentHeight,
        1
    );

    wrapper.style.transform = `scale(${scale})`;
    wrapper.style.transformOrigin = 'center center';
    wrapper.style.flexShrink = '0';
}
