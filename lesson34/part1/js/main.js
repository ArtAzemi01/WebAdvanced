// function printNames(){

//     document.write("Denati");
//     document.write("Mati");
//     setTimeout(function (){document.write("Donjeta");},3000);
//     document.write("Rioni")

// }


// printNames()


var colors =["red","green","blue","purple"]

var names =["Arti","Blerti","Denati","Nina"]


function ndryshoBackground(){
    document.querySelector('body').style.background=colors[Math.floor(Math.random()*colors.length)]

}
ndryshoBackground()


function ndryshoEMRIN(){
    document.querySelector('p').innerHTML=names[Math.floor(Math.random()*colors.length)]

}

ndryshoEMRIN()