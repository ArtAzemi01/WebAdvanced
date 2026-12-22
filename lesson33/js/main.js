function validation(){

    var name = document.getElementById("name").value; 
    var age = document.getElementById("age").value;    
    var city = document.getElementById("city").value; 
    
    var validName = checkField("name",/^[A-Za-z]+$/.test(name))
    var validAge = checkField("age",/^[0-9]/.test(age))
    var validCity = checkField("city", city !=="")

    return validName&& validAge && validCity
}

function checkField(id, isValid){


    if(isValid){
        document.getElementById(id+"_error").style.visibility="hidden";
        document.getElementById(id).style.borderColor = "black";
    }else{
        document.getElementById(id+"_error").style.visibility = "visible";
        document.getElementById(id).style.borderColor = "red";
    }
    return isValid
}
    


