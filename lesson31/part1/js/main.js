for(var i=0; i<5; i++){
    console.log("Hello")
}

var emrat = ["Arti",'Rioni',"Getorai","Diari","Mati"]
for(var i=0; i<emrat.length; i++){
    console.log(emrat[i])
}

var numrat = [4,9,9,3,1]
var count = 0

for(var e=0;e<numrat.length; e++){
    if(numrat[e] == 9){
        count = count+1;
        console.log(count)
    }
}


var p = 0

while(p<10){
    console.log("hello");
    p = p +3
}

var t = 0

do{
    t = t+1
    console.log(t)
}while(t<5)

var emri = Artazemi

for(l of emri){
    console.log(l)
}