function updateCartquantity(){
    let cartQuantity = 0

    cart.forEach(() => {
        cartQuantity += cartItem.quantity
    });

    document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
}