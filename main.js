
let Cart_items = document.querySelector(".cart_items");
let cart = document.querySelector("#cart");
let cards = document.querySelectorAll(".card");
let Total = document.querySelector(".totl");
const ItemsContainer = document.querySelector('.items-container'); 
const checkout = document.querySelector(".btn_check_out");

checkout.addEventListener("click" , () => {

    if(ItemsContainer.children.length === 0){

        alert("Cart-kaagu waa faaruq! Fadlan ku dar alaab.");
        return;

    }else{

          ItemsContainer.innerHTML = '';
          
          Total.textContent = "$0.00";

        alert("Hambalyo! Dalabkaaga waa la sameeyay. Waad ku mahadsantahay!");

    }
})


cart.addEventListener("click", () => {

    Cart_items.classList.toggle("show");
})

const CalculateTotal = () => {

    let totals = Cart_items.querySelectorAll(".cart_item .price");
    let total = 0;

    totals.forEach(tootal => {

        const totalText = tootal.textContent.replace( "$", "");

        total += parseFloat(totalText);
    })

    Total.textContent =`$${total.toFixed(2)}`;

}
const goDom = (course) => {



    ItemsContainer.innerHTML += `

     <div class="cart_item">
                <img src="images/Diploma-Icon.svg" alt="" width="40">
                <h4 class="Name">${course}</h4>
                <p class="price">300$</p>
                <button class="btn">Remove</button>
            </div>
                 
       
     
    `

    CalculateTotal();

}

cards.forEach(card => {

    card.addEventListener("click", () => {
    
    const courseName = card.querySelector(".islamic").textContent.trim();
    let existing =  Cart_items.querySelectorAll(".cart_item .Name");

    let itsdublicate = false;

    existing.forEach( exist => {

        if(exist.textContent.trim() === courseName){

            itsdublicate = true;
        }
})
        if(itsdublicate){

            alert(`${courseName} horey ayey uku jirtey cartka`);
            return;
        }else{
 
        goDom(courseName);


        }


    
 


    

    })

});

Cart_items.addEventListener("click" , (event) => {

    if(event.target.classList.contains("btn")){


        let removeitem = event.target.closest(".cart_item")

        removeitem.remove();
    }

    CalculateTotal();
    
})