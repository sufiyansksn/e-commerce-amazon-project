import { cart, addToCart} from '../data/cart.js'; //.. represents outside of folder
import {products, loadProducts} from '../data/products.js';
import { formatCurrency } from './utils/money.js'; //for modules we wanna strt from current folder we start with ./

loadProducts(renderProductsGrid); 

function renderProductsGrid() {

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
                src="${product.getStarsUrl()}">
              <div class="product-rating-count link-primary">
                ${product.rating.count}
              </div>
            </div>

            <div class="product-price">
              ${product.getPrice()}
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

            ${product.extraInfoHTML()}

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
  document.querySelector('.js-product-grid').innerHTML = productsHTML;

  function updateCartQuantity(){
    let cartQuantity = 0;

    cart.forEach((cartItem) => {
      cartQuantity += cartItem.quantity;
    });


    // with this we shows cart quantity interactive
    document.querySelector('.js-cart-quantity')
      .innerHTML = cartQuantity;
  }

  //making interactive for cart
  document.querySelectorAll('.js-add-to-cart')
  //loop through each of the button. 
    .forEach((button) => {            //This will give us all the AddToCart button on the page.  
      button.addEventListener('click', () => {      // click is a event that want to listen for
        const productId = button.dataset.productId; // dataset property give us all the data attributes that attaches, The attribute name after data- (e.g., product-id) is converted to camelCase in dataset. Hyphens are removed, and each word after a hyphen is capitalized:
        addToCart(productId); // Add a product to our cart
        updateCartQuantity(); // And Then update Cart Quantity
      });
    });
}



              
    
        


