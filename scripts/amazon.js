import { cart } from '../data/cart.js'; //.. represents outside of folder

import {products} from '../data/products.js';

// combain this HTML together and Put it on the web page

let productsHTML = '';

// Generating HTML using JS
products.forEach((product) => {
    // Accumulator Pattern --> we loop thorugh an array, each time adding to the result
    productsHTML += `
         <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${product.rating.stars * 10}.png">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            $${(product.priceCents / 100).toFixed(2)}
          </div>

          <div class="product-quantity-container">
            <select>
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button 
          button-primary js-add-to-cart"
          data-product-id="${product.id}"> 
            Add to Cart
          </button>
        </div>`;

});



//for changing the html inside the element
document.querySelector('.js-product-grid').
innerHTML = productsHTML;

//making interactive for cart
document.querySelectorAll('.js-add-to-cart')
//loop through each of the button. 
  .forEach((button) => {            //This will give us all the AddToCart button on the page.  
    button.addEventListener('click', () => {      // click is a event that want to listen for
      const productId = button.dataset.productId; // dataset property give us all the data attributes that attaches 
      //console.log(productId);  

      // check product alread in the cart
      let matchingItem;

      cart.forEach((item) => {
        if (productId === item.productId){
          matchingItem = item;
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


      
      
      let cartQuantity = 0;

      cart.forEach((item) => {
        cartQuantity += item.quantity;
      });


      // with this we shows cart quantity interactive
      document.querySelector('.js-cart-quantity')
        .innerHTML = cartQuantity;
    });
  });




            
    
        


