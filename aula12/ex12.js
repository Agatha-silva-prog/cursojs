var agora = new Date()
var hora = agora.getHours()
var minuto = agora.getMinutes()
if (hora >= 0 && hora <= 12) {
    console.log(`Agora são ${hora}:${minuto} horas, Bom dia`)
    } else if(hora >= 12.01 && hora <= 17.00  )  {
        console.log(`Agora são ${hora}:${minuto} horas, Boa tarde`)
    }  else{
    console.log(`Agora são ${hora}:${minuto} horas, Boa noite`)
    }
