let countNumber = document.querySelector('.number');
let buttons = document.querySelectorAll('button');
let currentNumber = 0;

for (const button of buttons) {
    button.addEventListener('click', () => {
        let clickedButton = button.textContent.toLowerCase();

        if (clickedButton.includes("increase")) {
            currentNumber++;
        } else if (clickedButton.includes("decrease")) {
            currentNumber--;
        } else {
            currentNumber = 0;
        }

        if (currentNumber > 0) {
            countNumber.style.color = "darkgreen";
        } else if (currentNumber < 0) {
            countNumber.style.color = "red";
        } else {
            countNumber.style.color = "black";
        }

        countNumber.textContent = currentNumber;
    });
}
