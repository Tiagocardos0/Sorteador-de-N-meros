const sortButton = document.getElementById('sort-button');
const inputs = document.querySelectorAll('input[type="text"]');
const form = document.querySelector('form');
const allowRepeat = document.getElementById('allow-repeat');

let drawCounter = 0

inputs.forEach(input => {
    input.value = '0';
    input.addEventListener('input', () => {
        input.value = input.value.replace(/\D/g, '');
        if (input.value === '') {
            input.value = '0';
        }
    });
});

sortButton.addEventListener('click', (e) => {
    e.preventDefault();
    const numberOne = parseInt(document.getElementById('number-one').value, 10);
    const numberTwo = parseInt(document.getElementById('number-two').value, 10);
    const numberThree = parseInt(document.getElementById('number-three').value, 10);
    const formContainer = document.querySelector('.form-container');
    const result = document.createElement('div');
    result.id = 'result'


    if (isNaN(numberOne) || isNaN(numberTwo) || isNaN(numberThree) || numberTwo >= numberThree || numberOne <= 0) {
        alert('Por favor, insira valores válidos. Certifique-se de que "DE" seja menor que "ATÉ" e a quantidade seja positiva.');
        return;
    }

    const numbers = [];

    if (!allowRepeat.checked) {
        for (let i = 0; i < numberOne; i++) {
            const n = Math.floor(Math.random() * (numberThree - numberTwo + 1)) + numberTwo;
            numbers.push(n);
        }
    } else {
        const totalNumeros = numberThree - numberTwo + 1;
        if (numberOne > totalNumeros) {
            alert('A quantidade de números solicitada é maior que o intervalo disponível!');
            return;
        }

        while (numbers.length < numberOne) {
            const n = Math.floor(Math.random() * (numberThree - numberTwo + 1)) + numberTwo;
            if (!numbers.includes(n)) {
                numbers.push(n);
            }
        }
    }

    drawCounter++;

    result.innerHTML = `
        <div class="result-title">
            <h2>RESULTADO DO SORTEIO</h2>
            <span>${drawCounter}ª resultado</span>
        </div>
        <div class="result-numbers"></div>
        <button id="reset-button">SORTEAR NOVAMENTE<img src="./assets/icons/play.svg" alt="play"></button>
    `

    formContainer.replaceWith(result);

    const resultNumbers = document.querySelector('.result-numbers');

    function showNumbersSequentially(numbers) {
        if (!resultNumbers) return;

        let index = 0;

        function insertNext() {
            if (index >= numbers.length) return;

            const span = document.createElement('span');
            span.textContent = numbers[index];
            span.classList.add('animate')
            resultNumbers.append(span);
            resultNumbers.scrollTop = resultNumbers.scrollHeight;

            index++;

            // Quando a animação terminar, chama o próximo
            span.addEventListener('animationend', () => {
                span.style.color='white'
                span.style.transition= '1s'
                insertNext()
            }, { once: true });
        }

        insertNext();
    }

    showNumbersSequentially(numbers);


    const resetButton = document.querySelector('#reset-button');


    if (resetButton) {
        resetButton.addEventListener('click', () => {
            console.log('reset clicked' + drawCounter);
            if (form) form.reset();

            inputs.forEach(input => input.value = '0');

            if (allowRepeat) allowRepeat.checked = false;

            if (result && formContainer) result.replaceWith(formContainer);
        });
    }
});


