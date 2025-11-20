const sortButton = document.getElementById('sort-button');
const inputs = document.querySelectorAll('input[type="text"]');
const result = document.getElementById('result');
const allowRepeat = document.getElementById('allow-repeat');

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

    result.textContent = numbers.join(', ');
});
