let email = document.querySelector("#email");
let password = document.querySelector("#password");
let submit = document.querySelector(".btn");

let Email = "axmedclaahi800@gmail.com";
let Password = "1234";

const showerror = (input, message) => {

    let parentElement = input.parentElement;
    parentElement.classList.add("error");
    parentElement.classList.remove("success");
    parentElement.querySelector("small").innerText = message;

    let erroricon = parentElement.querySelector(".fa-close");
    let succesicon = parentElement.querySelector(".fa-check");

    erroricon.style.visibility = "visible";
    succesicon.style.visibility = "hidden";


}
const showsucces = (input) => {

    let parentElement = input.parentElement;
    parentElement.classList.add("success");
    parentElement.classList.remove("error");

    let erroricon = parentElement.querySelector(".fa-close");
    let succesicon = parentElement.querySelector(".fa-check");

    erroricon.style.visibility = "hidden";
    succesicon.style.visibility = "visible";


}

submit.addEventListener( "click", (e) => {

    e.preventDefault();
    
    function isValidEmail(email) {
      // regex fudud oo demo u ah; production isticmaal server-side validation
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    if(email.value.trim() === ''){

        showerror(email, "Fadlan geli emailka")
    }
    else if(!isValidEmail(email.value)){
        showerror(email, "Emailkaan ma uusan buuxin shuruudaha emailka")
    }

    else{
        showsucces(email);
    }

    if(password.value.trim() === '' && password.value.length < 6 ){

        showerror(password, "Fadlan geli password sax ah ama ka weyn 6")
    }

    else{
     showsucces(password);
        
    }

    if( email.value === Email && password.value === Password){

        alert("Loginka waa guuleystay — waxaad u gudbi doontaa bogga hore...")
        setTimeout(() => {
            
            window.location.href = "index.html";
        }, 1000);


    }else{

        alert("Email ama Password khaldan — fadlan isku day mar kale.");
    }
})


