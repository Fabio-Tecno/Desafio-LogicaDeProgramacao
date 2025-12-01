const prompt = require ("prompt-sync")();

const nome = prompt("Digite o nome do heroi ")
const entrada = prompt("Digite sua pontuação ")
const XP = Number(entrada)

let nivel = ""

    if(XP < 1000){
        nivel = "Ferro"
    }
    else if((XP >= 1000) && (XP <= 2000)){
        nivel = "Bronze"
    }
     else if((XP >= 2001) && (XP <= 5000)){
        nivel = "Prata"
    }
     else if((XP >= 5001) && (XP <= 7000)){
        nivel = "Ouro"
    }
     else if((XP >= 7001) && (XP <= 8000)){
        nivel = "Platina"
    }
     else if((XP >= 8001) && (XP <= 9000)){
        nivel = "Ascendente"
    }
     else if((XP >= 9001) && (XP <= 10000)){
        nivel = "Imortal"
     }
     else if (XP >= 10001){
        nivel = "Radiante"
     } else {
        console.log("XP inválido")
     }

     console.log(`O heroi de nome ${nome} está no nivel ${nivel}`)