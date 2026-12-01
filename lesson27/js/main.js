function pesdhjet(){
    console.log("Pershendetje")
}

pesdhjet()
pesdhjet()
pesdhjet()
pesdhjet()
pesdhjet()


function sayHello(name){
    console.log(name + "Pershendetje")
}

sayHello("Rioni")
sayHello("Diari")
sayHello("Arti")

function mbledhidynumra(number1,number2){
    return number1+number2
}
function zbritidynumra(number1,number2){
    return number1-number2
}


console.log(
    mbledhidynumra(1,4)
)
console.log(
    zbritidynumra(5,1)
)

function toSeconds(minutes){
    return minutes * 60
}

console.log(toSeconds(46))

var kerri = {
  name:"Mercedes",
  color:"White",
  Year:2018,
  Kilometrat:88000
}

console.log(kerri.name)
console.log(kerri.color)
console.log(kerri.Year)
console.log(kerri.Kilometrat)


var kerri = new Object()
    kerri.name = "Audi"
    kerri.color = "Black"
    kerri.Year = 2024
    kerri.Kilometrat = 130000

console.log(kerri)

console.log(kerri.name)
