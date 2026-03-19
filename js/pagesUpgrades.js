const upgradesUl = document.getElementById("ul-itens");

import { salvarVariavel } from "./utils.js";



const upgrade = JSON.parse(localStorage.getItem("upgrades")) || []

let upgradeclick = Number(localStorage.getItem("upgradeClick")) || 1;



console.log(upgrade);

upgrade.forEach((upg, index) => {
    const div = document.createElement("div");
    div.innerHTML = `
        <li data-index="${index}" class="item-upgrade">${upg.nome}</li>

    `
    upgradesUl.appendChild(div)
    
});


function aumentarUpgrade(valor){
    
    upgradeclick+=valor;
    console.log(upgradeclick);
    salvarVariavel("upgradeClick", upgradeclick);
    
}




upgradesUl.addEventListener("click", (event)=>{
    const btnCompra = event.target.closest(".item-upgrade");
    console.log(btnCompra);
    if(btnCompra){
        const index = btnCompra.dataset.index;
        const upgradeExpecifico = upgrade[index];

        aumentarUpgrade(upgradeExpecifico.efeito);


    }
    
})