import { products } from '../data/products.js';

export let cart;

loadFromStorage()

export function loadFromStorage(){
  cart = JSON.parse(localStorage.getItem('cart'));

  if (!cart) {
    cart = [{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 2,
      deliveryOptionId: '1'
    }, {
      productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity: 1,
      deliveryOptionId: '2'
    }]; 
  }
}

function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

export function addToCart(productId){
  // check product alread in the cart
    let matchingItem;

    cart.forEach((cartItem) => {
      if (productId === cartItem.productId){
        matchingItem = cartItem;
      }
    });

    //if it is in the cart, increase the quantity
    if (matchingItem){
      matchingItem.quantity +=1
    }
    // if it's not in the cart, add it to the cart
    else{
      cart.push({
        productId: productId,
        quantity: 1,
        deliveryOptionId: '1'
        /*we first attaches the product name to the button 
        using data attribute and we click the buttton we got product name outerHeight. and then we add the product to cart */
      });
    }
    saveToStorage()
}

/* how do we remove a product from the cart
  1) Create anew Array
  2) Loop through the cart
  3) Add each product to the new array, except for this product */
export function removeFromCart(productId){
  const newCart = [];

  cart.forEach((cartItem) => {
    if (cartItem.productId !== productId){
      newCart.push(cartItem);
    } 
  });
  //take a new cart and replace 
  cart = newCart;

  saveToStorage()
}

export function updateDeliveryOption(productId, deliveryOptionId){
  let matchingItem;

  cart.forEach((cartItem) => {
      if (productId === cartItem.productId){
        matchingItem = cartItem;
      }
    });

    matchingItem.deliveryOptionId = deliveryOptionId;

    saveToStorage()
}

export function loadCart(fun) {
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load', () => {
    console.log(xhr.response);
    fun();
  });

  xhr.open('GEt', 'https:/supersimplebackend.dev/cart');
  xhr.send();
}