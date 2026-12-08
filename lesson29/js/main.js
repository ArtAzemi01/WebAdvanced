var emrat = ["Arti","Rioni","Getoari"];
console.log(emrat);

console.log(emrat[0]);
console.log(emrat[2]);

 //Kjo metod shton emrin ne fund

emrat.push("Diari");
console.log(emrat);
//kjo metod largon emrin e fundit
emrat.pop();
console.log(emrat);
//Kjo metod shton emrin perpara
emrat.unshift("Denati");
console.log(emrat);
//kjo metod largon emrin e par
emrat.shift()
console.log(emrat)

//kjo metod tregon gjatsin e elementeve
console.log(emrat.length);


console.log(emrat.indexOf("Getoari"))

console.log(emrat.includes("Arti"))
console.log(emrat.includes("mati"))


var number = [22,12,45,16,12];

console.log(number);

console.log(number.reverse());

number.sort();
console.log(number);

var list1 = [25,35,45];

var list2 = [255,344,455,54,32];

var rezultati = list1.concat(list2);

console.log(rezultati);

console.log(Math.floor(Math.random()*5));