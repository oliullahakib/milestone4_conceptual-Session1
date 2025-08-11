function canPay(changeArray, totalDue) {
    if(changeArray.length === 0 ){
        return "Invalid Input"
    }
    let sum = 0;
    for (const element of changeArray) {
        sum = sum + element;
    }
    if (sum >= totalDue) {
        return true
    } else {
        return false
    }
}

console.log(canPay([1], 10));
