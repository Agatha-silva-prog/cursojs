var idade = 67

console.log('------------------------------')
 if (idade < 16){
    console.log(` ${idade} ,Não vota`)
 } else if (idade < 18 || idade > 65){
    console.log(` ${idade} ,Voto opicional`)
 } else {
    console.log(` ${idade} ,Voto obrigatório`)
 }