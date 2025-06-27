import { products } from '../data/products.js';

// with export access the cart outside of cart.js
export const cart = [{
    productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
    quantity: 2
}, {
    productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
    quantity: 1
}]; 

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
        quantity: 1
        /*we first attaches the product name to the button 
        using data attribute and we click the buttton we got product name outerHeight. and then we add the product to cart */
      });
    }
}