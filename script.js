// Перевірка таблички множення.

// Введення числа для перевірки знань. 

let number;

// Змінна для лічильника правильних відповідей.

let correctAnswers = 0;

// Змінна для лічильника не правильних відповідей.

let unCorrectAnswers = 0;

// Змінна для лічильника прикладів.

let totalAsked = 0;

// Лічильник коректного вводу числа в змінній "number"

let correctValue = 5;

const correctExemples = [];

const uncorrectExemples = [];

do {
	number = parseInt(prompt('Введи число на яке хочеш перевірити табличку множення', ''));
	if (isNaN(number)) {
		alert('Це не число, спробуй ще раз');
		correctValue--;
	}
} while (isNaN(number) && correctValue > 0)

if (correctValue === 0) {
	alert('Багато не правильних спроб');
}
else {
	alert(`Чудово давай перевіримо табличку множення на ${number}`);

	for (let i = 0; i < 10; i++) {
		const exemple = parseInt(prompt(`Скільки буде ${i} * ${number}`, ''));
		const verification = i * number;
		totalAsked++;

		if (exemple === verification) {
			alert('✅ Правильна відповідь ✅');
			correctAnswers++;
			correctExemples.push(`${i} * ${number} = ${exemple}`)
		}
		else {
			alert(`❌ Не правильна відповідь. ${i} * ${number} буде ${verification} ❌`);
			unCorrectAnswers++;
			uncorrectExemples.push(`${i} * ${number} ≠ ${exemple} Правильна відповідь ${verification}`)
		}

		const continueCheck = confirm('Продовжити ? 🙄');
		if (!continueCheck) {
			alert('Перевірку перервано Дмитриком');
			break;
		}
	}
}

document.writeln(`<h2>Перевірка завершена.</h2>
									<p>Кількість прикладів ${totalAsked}</p>
								  <p>Правильних відповідей ${correctAnswers} із ${totalAsked} &#128077;</p>
								  <p>Не правильних відповідей ${unCorrectAnswers} із ${totalAsked} &#128078;</p>`);

document.writeln(`<div class="answers">`);

document.writeln(`<div class="answers__correct-block">`);
document.writeln(`<h3 class="answers__correct-title">Правильні відповіді :</h3><ul class="answers__correct-list">`)
correctExemples.forEach(element => {
	document.writeln(`<li class="answers__correct-item">${element}</li>`)
});
document.writeln(`</ul>`);
document.writeln(`</div>`);

document.writeln(`<div class="answers__uncorrect-block">`);
document.writeln(`<h3 class="answers__uncorrect-title">Не правильні відповіді :</h3><ul class="answers__uncorrect-list">`)
uncorrectExemples.forEach((element) => {
document.writeln(`<li class="answers__uncorrect-item">${element}</li>`)
});
document.writeln(`</ul>`);
document.writeln(`</div>`);

document.writeln(`</div>`);

// функція введення числа для перевірки знань.

// function getNumber() {
// 	let attemptCount = 5;
// 	let number;
// 	while (attemptCount > 0) {
// 		number = parseInt(prompt('Введи число від "2" до "9" на яке хочеш перевірити табличку множення', ''));
// 		if (isNaN(number)) {
// 			alert('Це не число, спробуй ще раз');
// 		}
// 		attemptCount--;
// 	}
// 	alert('Спроби вичерпано, Дмитрику тобі потрібно ввести число');
// 	return number;
// }

// const s = getNumber();

// document.writeln(`${s}`)