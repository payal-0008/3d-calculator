let display = document.querySelector("input");
let btn = document.querySelectorAll("button");

btn.forEach( (button)=>{
    button.addEventListener('click',  function (e){
        let input = e.target.innerText
        if(input === '='){
            display.value = eval(display.value)
         }
         else if(input === 'AC'){
            display.value = ""
         }
        else if(input === '%'){
            display.value = parseFloat(eval(display.value)) / 100
        } 
        else{
            display.value += input
        }
    })
})