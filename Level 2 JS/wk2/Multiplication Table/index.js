function generateTables() {

  let firstNumber = Number(document.querySelector('#firstNumber').value);
  let secondNumber = Number(document.querySelector('#secondNumber').value);
  let result = document.querySelector('#result');

  if (firstNumber >= secondNumber) {
    alert('The first number must be lower than the second number.');
    return;
  }

  result.innerHTML = '';

  for (let a = firstNumber; a <= secondNumber; a++) {

    let table = `<div class="table-card">`;
    table += `<h3>Table of ${a}</h3>`;

    for (let b = 1; b <= 12; b++) {
      table += `${a} × ${b} = ${a * b}<br>`;
    }

    table += `</div>`;

    result.innerHTML += table;
  }
}