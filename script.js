// let number = document.getElementById('number')

// let numders = [2, 4, 7, 10]
// number.innerHTML = numders.map((dastan) => dastan *2).join(" - ")

// let mirhat = [10, 20, 30, 40]
// let kvadrat = document.getElementById('kvadrat')
// kvadrat.innerHTML = mirhat.map ((m) =>m*2).join("")



// let body = ["Ыйманбек", "Дастан", "Арсен", "Залкар", "Бека", "Иман"]
// let yiman = document.getElementById('boys')
// yiman.innerHTML = boys.map((boy) => {
//     return` <h1>${boy}</h1>`
// }) .join(" - ")


// let count = 0;
// let span = document.getElementById('count');
// let message = document.getElementById('message');

// document.addEventListener('keydown', function(event) {
//   if (event.keyCode === 13) {
    
//     count++
// span. = '';
//   }  if (event.keyCode === 65) {
    
//     count--
//     message.textContent = '';
//   }  if (event.keyCode === 67) {
    


//     message.textContent = 'Введите число';
//   }

//   span.textContent = count;
// });



// Keydown
// let count = 0
// let span = document.getElementById('count')
// let result = document.getElementById('result')
// document.addEventListener('keydown', function(event) {
//     if(event.keyCode == 13) {
//         count++
//         span.innerHTML = count
//     }
//     if (event.keyCode == 65) {
//         count --
//         span.innerHTML = count
//     }
//     if (event.keyCode == 67){
//         let num = +prompt("Введите число")
//         let result = num * count
//         let h1 = document.activeElement('h1')
//         h1.textContent = "Результат:" +(num * count)
//         result.appendChild(h1)

//         // ctrl -Ведите число:
//         // промпттагы санга +
//     }


//     if (event.keyCode == 17){
//         let num = +prompt("Введите число")
//         let result = num * count
//         let span = document.activeElement('span')
//         span.textContent = "Результат:" +(num + count)
//         result.appendChild(h1)

//         // ctrl -Ведите число:
//         // промпттагы санга +
//     }
// })





    
  



// let score = 0;
//     const scoreEl = document.getElementById('score');
//     const resultEl = document.getElementById('result');
//     const messageEl = document.getElementById('message');

//     document.addEventListener('keydown', function(event) {
//       if (event.keyCode === 13) {
//         score += 5;
//       } else if (event.keyCode === 65) { 
//         score -= 3;
//       } else if (event.keyCode === 67) { 
//         resultEl.textContent = `Ваш результат: ${score}`;
//       } else if (event.keyCode === 82) { 
//         score = 0;
//         resultEl.textContent = '';
//         messageEl.textContent = '';
//       }
//       scoreEl.textContent = score;
//     });

    
//     setTimeout(() => {
//       messageEl.textContent = `⏰ Время вышло! Ваш результат: ${score}`;
//     }, 10000);
  

    
    // const resultDiv = document.getElementById('result');

    // document.addEventListener('keydown', (event) => {
    //   if (event.keyCode === 49) { 
    //     let a = +prompt("Введите первое число:");
    //     let b = +prompt("Введите второе число:");
    //     let sum = a + b;
    //     resultDiv.innerHTML += `<p class="sum">Сумма: ${a} + ${b} = ${sum}</p>`;
    //   }

    //   else if (event.keyCode === 50) { 
    //     let a = +prompt("Введите первое число:");
    //     let b = +prompt("Введите второе число:");
    //     let diff = a - b;
    //     resultDiv.innerHTML += `<p class="diff">Разность: ${a} - ${b} = ${diff}</p>`;
    //   }

    //   else if (event.keyCode === 51) { 
    //     let a = +prompt("Введите первое число:");
    //     let b = +prompt("Введите второе число:");
    //     let mult = a * b;
    //     resultDiv.innerHTML += `<p class="mult">Произведение: ${a} × ${b} = ${mult}</p>`;
    //   }

    //   else if (event.keyCode === 52) { 
    //     resultDiv.innerHTML = "";
    //   }
    // });
  










    