
    //  Завдання 1 
    function startTask1() {
      let count = 0;
      const intervalId = setInterval(() => {
        count++;
        console.log(`Повідомлення №${count}`);

        if (count === 5) {
          clearInterval(intervalId);
          console.log("Інтервал зупинено!");
          alert("Інтервал зупинено після 5 повідомлень!");
        }
      }, 1000);
    }

    //  Завдання 2 
    function startTask2() {
      const box = document.getElementById('box');
      let position = 0;

      const moveBox = setInterval(() => {
        position += 10;
        box.style.left = position + 'px';
        box.style.width = 50 + Math.sin(position / 20) * 20 + 'px';

        if (position > 300) {
          clearInterval(moveBox);
          console.log("Анімацію завершено!");
          alert("Анімацію завершено!");
        }
      }, 100);
    }

    // Завдання 3 
    let score = 0;
    let timeLeft = 10;
    let gameActive = false;
    let gameInterval;

    function clickTarget() {
      if (!gameActive) return;
      score++;
      document.getElementById('score').textContent = score;

      const button = document.getElementById('target');
      button.style.left = Math.random() * 500 + 'px';
      button.style.top = Math.random() * 300 + 'px';
    }

    function startGame() {
      score = 0;
      timeLeft = 10;
      gameActive = true;
      document.getElementById('score').textContent = 0;
      document.getElementById('target').disabled = false;

      gameInterval = setInterval(() => {
        timeLeft--;
        console.log(`Залишилось часу: ${timeLeft}s`);

        if (timeLeft <= 0) {
          clearInterval(gameInterval);
          gameActive = false;
          document.getElementById('target').disabled = true;
          alert(`Гру завершено! Ваш результат: ${score}`);
        }
      }, 1000);
    }

  
    startGame();
