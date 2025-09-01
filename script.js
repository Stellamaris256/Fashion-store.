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

// CART STATE
let cart = [];
    const cartBtn = $('#cartBtn');
    const cartCount = $('#cartCount');
    const cartModal = $('#cartModal');
    const cartItems = $('#cartItems');
    const cartTotal = $('#cartTotal');

    const openModal = m =>
        m.classList.add('open');
    const closeModal = m =>
        m.classList.remove('open');

    $
    ('#closeCart').addEventListener('click',() => closeModal(cartModal));
    $
    ('#clearCart').addEventListener('click',() => {cart = [];renderCart();});

    $
    ('#checkoutBtn').addEventListener('click',() =>{
        if(cart.length === 0) return alert('Your cart is empty.');
        alert('Mock checkout complete!');
        cart = []; renderCart()
    })
    
    cartBtn.addEventListener('click',() => openModal(cartModal));

    // ADD TO CART buttons
    function bindAddToCart(scope=document){
        $$('.add-to-cart',scope).forEach(btn  => {
            btn.addEventListener('click',e =>{
                const card = e.target.closet('.card');
                const item = { 
                    id:card.database.id,
                    name:card.database.name,
                    price:
                    Number(card.dataset.price),category:card.dataset.category,
                    img:$('img',card)?.src ||"" 
                };
                card.push(item);
                renderCart();
            });
        });
    }
    bindAddToCart(document);

    function renderCart(){
        cartCount.textContent = cart.length;
        cartItems.innerHTML = "";
        let total = 0;
        cart.forEach((item,idx) =>{
            total += item.price;
            const row = document.createElement('div');
            row.className = 'cart-row';
            row.innerHTML = 
            '<div class="meta">
                <img src="${item.img}" alt="${item-name}">
                <div>
                    <strong>${item.name}</strong>
                    <div>${formatNGN(item.price)}</div>
                </div>
            </div>

            <button class="icon-btn" data-index="${idx}">Remove</button>';
            $('button',row).addEventListener('click',(e) =>{
                const i = Number(e.current.Target.dataset.index);
                cart.splice(i, 1);
                renderCart();
            });
            cartItems.appendChild(row);
        })
        cartTotal.textContent = formatNGN(total);
    }

    // FILTERING
    const filterChips = $$('chip');
    const productCards = $$('#productGrid.card');
    filterChips.forEach(chip => chip.addEventListener('click',() =>{
        filterChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const cat = chip.dataset.filter;
        productCards.forEach(card =>{
            const show = (cat ==='All') || (card.dataset.category === cat)
            card.style.display = show ? 'flex' : 'none'
        });
    }));

    // FEATURED CAROUSEL - auto-play + arrows using scroll snapping
    const track = $('#carousel|Track');
    const viewport = $('#carousel|viewport');
    const prev = $('#prevSlide');
    const next= $('#nextSlide');

    function slideBy(dir=1){
        const slide = document.querySelector('.slide');
        const step = slide?.clientWidth + 14 || 300; // card width +gap
        viewport.scrollBy({left: dir * step,behaviour: 'smooth'})
    }
    prev.addEventListener('click',() => slideBy(-1));
    next.addEventListener('click',() => slideBy(1));

    let auto = setInterval(() =>
)

)

)
    