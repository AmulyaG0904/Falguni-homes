function validate(){
    var num=document.myform.number.value;
    if (isNaN(num)){
    document.getElementById("numloc").innerHTML="Enter Numeric value only";
    
    return false;
    }
    else{
    return true;
    }
    }
    function pass_Validate() {
        var password = document.getElementById("Password").value;
        var confirmPassword = document.getElementById("ConfirmPassword").value; 
        if (password != confirmPassword) 
        {
        document.getElementById("wor").innerHTML="Password is not matching";
         return false;
        }
        else
        {
        return true;
        }
        }
            