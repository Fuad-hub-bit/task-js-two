let easyNumber = Math.floor(Math.random() * 10);
let easyTries = 3;
let hardNumber = Math.floor(Math.random() * 25);
let hardTries = 3;

function checkEasy() {
    if (easyTries === 0) return;

    let guess = Number(document.getElementById("easy").value);

    if (guess < 0 || guess > 10) {
        alert("0 ilə 10 arasında rəqəm yazın!");
    } else if (guess < easyNumber) {
        easyTries--;
        if (easyTries > 0) {
            alert("Daha böyük ədəd daxil edin. Qalan cəhd: " + easyTries);
        } else {
            alert("Cəhdlər bitdi! Cavab: " + easyNumber);
        }
    } else if (guess > easyNumber) {
        easyTries--;
        if (easyTries > 0) {
            alert("Daha kiçik ədəd daxil edin. Qalan cəhd: " + easyTries);
        } else {
            alert("Cəhdlər bitdi! Cavab: " + easyNumber);
        }
    } else {
        alert("Düz tapdınız! ");
        easyTries = 0;
    }

    document.getElementById("easy").value = "";
}

function checkHard() {
    if (hardTries === 0) return; 

    let guess = Number(document.getElementById("hard").value);

    if (guess < 0 || guess > 25) {
        alert("0 ilə 25 arasında rəqəm yazın!");
    } else if (guess < hardNumber) {
        hardTries--;
        if (hardTries > 0) {
            alert("Daha böyük ədəd daxil edin. Qalan cəhd: " + hardTries);
        } else {
            alert("Cəhdlər bitdi! Cavab: " + hardNumber);
        }
    } else if (guess > hardNumber) {
        hardTries--;
        if (hardTries > 0) {
            alert("Daha kiçik ədəd daxil edin. Qalan cəhd: " + hardTries);
        } else {
            alert("Cəhdlər bitdi! Cavab: " + hardNumber);
        }
    } else {
        alert("Düz tapdınız! ");
        hardTries = 0;
    }

    document.getElementById("hard").value = "";
}