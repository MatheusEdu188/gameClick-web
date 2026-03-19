
import { salvarLocalStorage, salvarVariavel } from "./utils.js";

const monkeyImg = document.getElementById("macacoClick");
const clicks = document.getElementById("clicks");

const valorClick = Number(localStorage.getItem("upgradeClick")) || 1; 

clicks.innerHTML = Number(localStorage.getItem("quantidadeClicks")) || 0;


let quantidadeClicks = Number(localStorage.getItem("quantidadeClicks")) || 0;

monkeyImg.addEventListener("click", ()=>{
    quantidadeClicks += valorClick;
    clicks.innerHTML = quantidadeClicks
    console.log(quantidadeClicks);
    salvarVariavel("quantidadeClicks", quantidadeClicks);
    
})