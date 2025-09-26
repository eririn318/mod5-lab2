
//Form
const formInput = document.getElementById('registrationForm')

// Inside Form
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');


const emailErrorInput = document.getElementById('emailError')
const comfirmPasswordErrorInput = document.getElementById('confirmPasswordError')
const usernameErrorInput = document.getElementById('usernameError')


//to get saved username from localstorage
document.addEventListener('DOMContentLoaded', function(){
    const usernameFromLocalStorage = localStorage.getItem("username");

    if(usernameFromLocalStorage) {
        usernameInput.value= usernameFromLocalStorage
    }
})

console.log(document);

//username validation
usernameInput.addEventListener('input', function(event){
    console.log(event.target.validity);

    if(usernameInput.validity.valueMissing) {
        usernameInput.setCustomValidity('Please enter your name.')
    }else{
        usernameInput.setCustomValidity('')
    }

    //To display error
    usernameErrorInput.textContent = usernameInput.validationMessage
});

//email validation
emailInput.addEventListener('input', function(event){
    if(emailInput.validity.typeMismatch) {
        emailInput.setCustomValidity('Please enter a valid email address, ex name@example.com');
    }else{
        emailInput.setCustomValidity('');
    }
    
    //To display error
    emailErrorInput.textContent= emailInput.validationMessage
    });

//password comfirm validation
confirmPasswordInput.addEventListener('input', function(event){
    if(passwordInput.value !== confirmPasswordInput.value){
        confirmPasswordInput.setCustomValidity('Please confirm valid password')
    } else{
        confirmPasswordInput.setCustomValidity('')
    }

    //To display error
    comfirmPasswordErrorInput.textContent = confirmPasswordInput.validationMessage

})

//To verify all information in the form is valid and submit
formInput.addEventListener('submit', function(event){
    event.preventDefault();
    if(!formInput.checkValidity()) {
       alert("form is invalid");
    }

    //save username in localstorage
    localStorage.setItem('username', usernameInput.value)
    alert("form is valid");
})