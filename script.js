// UTILITIES
const $ = (sel, ctx=document) =>
    ctx.querySelector(sel);
const $$ = (sel,ctx = document) =>
    Array.from(ctx.querySelectorAll(sel));
const formatNGN = n => new
Intl.NumberFormat('en-NG',{
    style:'currency',currency:'NGN',maximumFractionDigits:0
}).format(n)

// NAVBAR
const navbar = $('.navbar');
window.addEventListener('scroll',()=>{
    navbar.classList.toggle('scrolled',window.scrollY > 6)
});

// HAMBURGER
const hamburger = $('#hmburger');
const navLinks = $('#navLinks');
hamburger.addEventListener('click',() =>{
    const open =
    navLinks.classList.toggle('open');

    hamburger.setAttribute('aria-expanded',open)
});

// YEAR
$('#year').textContent = newDate().getFullYear();

function updateCart() {
    cartCount.textContent = cart.length;
    cartItems.innerHTML = cart
    .map((items, index) =>
    <div class="cart=it em">
            <span>${items.name}  - $${items.price}</span>
        </div>
)
.join("");
const total = cart.reduce((sum,item) => sum + item.price,0);
 cartTotal.textContent = '$$ {total.toFixed(2)}';
}

function addToCart(name,price){
    cart.push({name,price});
    updateCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart()
}

// Attach event listeners to Add-To-Cart


// Select the button element
const toggleButton = document.getElementById("toggleButton")

// Add a click event listener to the button
toggleButton.addEventListener("click", function(){
    document.body.classList.toggle('darkmode')

    // Check the current background color
    if (document.body.style.backgroundColor === "black"){
        // Switch to light mode
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";

}else {
    // Switch to dark mode
    document.body.style.backgroundColor = "black"
    document.body.style.color = "white"
}
});
    