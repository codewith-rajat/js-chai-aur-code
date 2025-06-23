let btn = document.querySelector("button")
btn.addEventListener("click",function() {
    let height = +(document.querySelector("#height").value)
    let weight = +(document.querySelector("#weight").value)
    let result = document.querySelector("#result")
    if(height===0 || weight===0){
        result.innerHTML="Please enter valid height and weight"
        return;
    }
    
    let ans = weight/(height/100)**2
    ans = ans.toFixed(2);
    if(ans<18.5){
        result.innerHTML = `Your BMI is ${ans} and you are underweight`
    }
    else if(ans>=18.5 && ans<=24.99){
        result.innerHTML = `Congratulations!! You are healthy and your BMi is ${ans}`
    }
    else if(ans>=25 && ans<=29.99){
        result.innerHTML = `You are overweight and your BMI is ${ans}`
    }
    else{
        result.innerHTML = `You are obese and your BMI is ${ans}` 
    }
});