export const cart = []; // with export access the cart outside of cart.js

export function addToCart(productId){
  // check product alread in the cart
    let matchingItem;

    cart.forEach((cartitem) => {
      if (productId === cartitem.productId){
        matchingItem = cartitem;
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