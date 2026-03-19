import { salvarLocalStorage } from "./utils.js"


const upgrades = [
    {
        nome: "aumenta em 1",
        preco: 10,
        efeito: 1
    },
    {
        nome: "aumenta em 5",
        preco: 50,
        efeito: 5
    },
    {
        nome: "aumenta em 10",
        preco: 100,
        efeito: 10
    },
    {
        nome: "aumenta em 25",
        preco: 250,
        efeito: 25
    },
    {
        nome: "aumenta em 50",
        preco: 500,
        efeito: 50
    },
    {
        nome: "aumenta em 100",
        preco: 1000,
        efeito: 100
    }
]


salvarLocalStorage("upgrades", upgrades);