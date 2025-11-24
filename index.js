 const one = document.querySelector("#one")
const section1 = document.querySelector("#section1")
const calculator = document.querySelector("#calculator")

const calculator2 = document.querySelector("#calculator2")
const calculator3 = document.querySelector("#calculator3")
const problemAndSolution = document.querySelector("#problemAndSolution")
const problem = document.querySelector("#problem")
const solution = document.querySelector("#solution")
const buttonSection = document.querySelector("#buttonsection")
const cto = document.querySelector("#cto")
const clearAll = document.querySelector("#clearAll")
const brackect = document.querySelector("#bracket")
const percent = document.querySelector("#percent")
const splash = document.querySelector("#splash")
const seven  = document.querySelector("#seven")
const eight  = document.querySelector("#eight")
const nine  = document.querySelector("#nine")
const multiply  = document.querySelector("#multiply")
const four  = document.querySelector("#four")
const five  = document.querySelector("#five")
const six  = document.querySelector("#six")
const substract = document.querySelector("#substract")

const two= document.querySelector("#two")
const three = document.querySelector("#three")
const add = document.querySelector("#add")
const clear = document.querySelector("#clear")
const zero = document.querySelector("#zero")
const dot= document.querySelector("#dot")
const equal = document.querySelector("#equal")

const arrayNum =[];


 
     function emptyArray(){
        arrayNum.length =0;
     }
    

one.addEventListener('click',(e)=>{
        e.preventDefault();
        arrayNum.push(1)
        const num =arrayNum.join("")
        problem.innerHTML=num
    })
two.addEventListener('click',(e)=>{
        e.preventDefault();
        arrayNum.push(2)
        const num =arrayNum.join("")
        problem.innerHTML=num
    })
three.addEventListener('click',(e)=>{
        e.preventDefault();
        arrayNum.push(3)
        const num =arrayNum.join("")
        problem.innerHTML=num
    })
four.addEventListener('click',(e)=>{
        e.preventDefault();
        arrayNum.push(4)
        const num =arrayNum.join("")
        problem.innerHTML=num
    })
five.addEventListener('click',(e)=>{
        e.preventDefault();
        arrayNum.push(5)
        const num =arrayNum.join("")
        problem.innerHTML=num
})
    six.addEventListener('click', (e) => {
        e.preventDefault();
        arrayNum.push(6)
        const num =arrayNum.join("")
        problem.innerHTML=num
    })
seven.addEventListener('click',(e)=>{
        e.preventDefault();
        arrayNum.push(7)
        const num =arrayNum.join("")
        problem.innerHTML=num
    })
eight.addEventListener('click',(e)=>{
        e.preventDefault();
        arrayNum.push(8)
        const num =arrayNum.join("")
        problem.innerHTML=num
    })
nine.addEventListener('click',(e)=>{
        e.preventDefault();
        arrayNum.push(9)
        const num =arrayNum.join("")
        problem.innerHTML=num
})
    

zero.addEventListener('click',(e)=>{
        e.preventDefault();
        arrayNum.push(0)
        const num =arrayNum.join("")
        problem.innerHTML=num
    })
     
add.addEventListener('click',(e)=>{
        e.preventDefault();
        arrayNum.push("+")
        const num =arrayNum.join("")
        problem.innerHTML=num
    })
     
substract.addEventListener('click',(e)=>{
        e.preventDefault();
        arrayNum.push("-")
        const num =arrayNum.join("")
        problem.innerHTML=num
    })
     
multiply.addEventListener('click',(e)=>{
        e.preventDefault();
        arrayNum.push("*")
        const num =arrayNum.join("")
        problem.innerHTML=num
    })
     
dot.addEventListener('click',(e)=>{
        e.preventDefault();
        arrayNum.push(".")
        const num =arrayNum.join("")
        problem.innerHTML=num
    })
splash.addEventListener('click',(e)=>{
        e.preventDefault();
        arrayNum.push("/")
        const num =arrayNum.join("")
        problem.innerHTML=num
    })
     
percent.addEventListener('click',(e)=>{
        e.preventDefault();
        arrayNum.push("%")
        const num =arrayNum.join("")
        problem.innerHTML= arrayNum.join("")
    })
     
const bracket = document.querySelector("#bracket");

let open = true;  // toggle state

bracket.addEventListener("click", (e) => {
    e.preventDefault();

    if (open) {
        arrayNum.push("(");
    } else {
        arrayNum.push(")");
    }

    open = !open; // switch toggle

    problem.innerHTML = arrayNum.join("");
});

     
clear.addEventListener('click',(e)=>{
        e.preventDefault();
        arrayNum.pop();
        const popped =arrayNum.join("")
        problem.innerHTML = arrayNum.length ? arrayNum.join("") : "0"; 
    })
clearAll.addEventListener('click',(e)=>{
        e.preventDefault();
        emptyArray();
       arrayNum.length = 0;
    problem.innerHTML = "0";
    solution.innerHTML = "0";
})
equal.addEventListener('click',(e)=>{
    e.preventDefault();

    if (!arrayNum.length) return;

    const calc = arrayNum.join("");
    const result = eval(calc);

    solution.innerHTML = result;
});

     