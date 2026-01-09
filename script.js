const addToCartBtns = document.querySelectorAll('.add-to-cart');
const cartCount = document.getElementById('cart-count');
let count = 0
addToCartBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        count++;
        cartCount.textContent = count;
        cartCount.style.display = "inline-block"
    })
})

// For Teting
// btn.addEventListener('click',()=>{
//     alert('Good Btn')
// })