const logContainer = document.getElementById('log-container');

const phrases = [
  "Запуск алгоритмов анализа влияния массовой культуры на геополитические сдвиги XX-XXI веков.",
  "Загрузка базы данных... OK",
  "Анализ резонанса среды... 89%",
  "Формирование прогнозных сценариев... В ПРОЦЕССЕ"
];

let currentIndex = 0;

function addLog() {
  if (currentIndex < phrases.length) {
    const newLog = document.createElement('p');
    newLog.className = 'terminal__line';
    newLog.textContent = `> ${phrases[currentIndex]}`;
    
    logContainer.appendChild(newLog);
    logContainer.scrollTop = logContainer.scrollHeight;

    currentIndex++;
  } else {
    clearInterval(logInterval);
    
    const finalLog = document.createElement('p');
    finalLog.className = 'terminal__line';
    finalLog.style.color = 'white';
    finalLog.textContent = "> [SYSTEM READY]";
    logContainer.appendChild(finalLog);
  }
}

let logInterval;

setTimeout(() => {
  logInterval = setInterval(addLog, 1000);
}, 3200);


function currentTime () {
  const now = new Date()
  document.getElementById('clock').textContent = now.getHours().toString().padStart(2, '0') + ':' + 
  now.getMinutes().toString().padStart(2, '0') + ':' + now.getSeconds().toString().padStart(2, '0')
}
setInterval(currentTime, 1000)
currentTime()
