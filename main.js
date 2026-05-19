document.addEventListener('DOMContentLoaded', () => {
    const numbersContainer = document.getElementById('numbers');
    const bonusNumberContainer = document.getElementById('bonus-number');
    const generateBtn = document.getElementById('generate-btn');

    const getNumberColor = (number) => {
        if (number <= 10) return '#fbc400'; // Yellow
        if (number <= 20) return '#69c8f2'; // Blue
        if (number <= 30) return '#ff7272'; // Red
        if (number <= 40) return '#aaa';    // Gray
        return '#b0d840';               // Green
    };

    const generateNumbers = () => {
        const numbers = new Set();
        while (numbers.size < 7) { // Generate 7 unique numbers
            numbers.add(Math.floor(Math.random() * 45) + 1);
        }

        const allNumbers = Array.from(numbers).sort((a, b) => a - b);
        const mainNumbers = allNumbers.slice(0, 6);
        const bonusNumber = allNumbers[6];

        displayMainNumbers(mainNumbers);
        displayBonusNumber(bonusNumber);
    };

    const displayMainNumbers = (numbers) => {
        numbersContainer.innerHTML = '';
        numbers.forEach(number => {
            const ball = document.createElement('div');
            ball.className = 'number';
            ball.textContent = number;
            ball.style.backgroundColor = getNumberColor(number);
            ball.style.boxShadow = `0 0 15px ${getNumberColor(number)}, 0 0 25px ${getNumberColor(number)} inset`;
            numbersContainer.appendChild(ball);
        });
    };

    const displayBonusNumber = (number) => {
        bonusNumberContainer.textContent = number;
        const color = getNumberColor(number);
        bonusNumberContainer.style.backgroundColor = color;
        bonusNumberContainer.style.boxShadow = `0 0 15px ${color}, 0 0 25px ${color} inset`;
    };

    generateBtn.addEventListener('click', generateNumbers);

    // Initial generation
    generateNumbers();
});
