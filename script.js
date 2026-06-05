document.addEventListener("DOMContentLoaded", () => {
    let natija = document.querySelector(".natija")
    function check_time() {
        let sana = new Date()
        let soat = sana.getHours().toString().padStart(2, "0")
        let minut = sana.getMinutes().toString().padStart(2, "0")
        let second = sana.getSeconds().toString().padStart(2, "0")
        let millisecond = sana.getMilliseconds().toString().padStart(3, "0")
        let resulte = `${soat}:${minut}:${second}:${millisecond}`
        natija.innerText = resulte
    }
    setInterval(check_time, 0.1)

})



function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    alarm.textContent = `${hours}:${minutes}`;

    if (alarmTime === `${hours}:${minutes}`) {
        alarmSound.play();
    }
}



setInterval(updateClock, 1000);
updateClock();


