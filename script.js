function checkLottery(){

    let userNum =
    document.getElementById("userNumber").value;

    let result =
    document.getElementById("result");

    // Validation

    if(userNum === ""){

        result.innerHTML =
        "⚠ Please Enter a Number";

        result.style.color = "orange";

        return;
    }

    if(userNum < 0 || userNum > 9){

        result.innerHTML =
        "❌ Number must be between 0 and 9";

        result.style.color = "red";

        return;
    }

    // Random Lottery Number

    let lotteryNum =
    Math.floor(Math.random() * 10);

    // Win Condition

    if(userNum == lotteryNum){

        result.innerHTML =
        "🎉 YOU WON! Number was " + lotteryNum;

        result.style.color = "#00ff99";
    }

    // Lose Condition

    else{

        result.innerHTML =
        "😢 Try Again! Number was " + lotteryNum;

        result.style.color = "#ff4444";
    }
}