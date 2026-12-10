var x = 5
if(x>2){
    console.log("X is greater than two")
}else{
    console.log("X is less than two")
}

var input  = document.getElementById("input_id")
var button =  document.getElementById("btn_id")
var text = document.getElementById("text_id")


button.onclick = function(){
    text.innerHTML = input.value
}

var numri1 =  document.getElementById("input1_id")
var numri2 =  document.getElementById("input2_id")
var button1 =  document.getElementById("btn1_id")
var answer = document.getElementById("answer_id")

button1.onclick = function(){
    var sum = parseInt(numri1.value) + parseInt(numri2.value)
    answer.innerHTML = sum
}

var numri3 = document.getElementById("input3_id")
var numri4 = document.getElementById("input4_id")
var button2 = document.getElementById("btn2_id")
var answer1 = document.getElementById("answer1_id")

button2.onclick = function(){
    var sum = parseInt(numri3.value) - parseInt(numri4.value)
    answer1.innerHTML = sum
}