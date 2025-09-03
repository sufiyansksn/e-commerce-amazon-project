import { cart, removeFromCart, updateDeliveryOption } from '../../data/cart.js';
import { products, getProduct } from '../../data/products.js';
import { formatCurrency } from '../utils/money.js';
import { hello } from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js'
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'
import { deliveryOptions, getDeliveryOption } from '../../data/deliveryOptions.js'
import { renderPaymentSummary } from './paymentSummary.js'


export function renderOrderSummary(){
    // combaine html together
    let cartSummaryHTML = '';

    // loop throught the cart to generate html
    cart.forEach((cartItem) => {
        //if productId matches to cart in product id we generate all the details of that file
        const productId = cartItem.productId;

        //create a variable to save the results
        const matchingProduct = getProduct(productId); // from cart id matches in the product id

        console.log(matchingProduct);

        const deliveryOptionId = cartItem.deliveryOptionId;

        const deliveryOption = getDeliveryOption(deliveryOptionId);

        const today = dayjs(); //So today now stores the current date
        const deliveryDate = today.add(deliveryOption.deliveryDays,
            'days' //The .add(7,4,1 'days') method tells Day.js to add 7,4,1 days to the today date.
        );
        const dateString = deliveryDate.format(
            'dddd, MMMM D'
        );

        
        cartSummaryHTML += `
            <div class="cart-item-container
                js-cart-item-container
                js-cart-item-container-${matchingProduct.id}">
                <div class="delivery-date">
                Delivery date: ${dateString}
                </div>

                <div class="cart-item-details-grid">
                <img class="product-image"
                    src="${matchingProduct.image}">

                <div class="cart-item-details">
                    <div class="product-name">
                    ${matchingProduct.name}
                    </div>
                    <div class="product-price">
                    $${formatCurrency(matchingProduct.priceCents)}
                    </div>
                    <div class="product-quantity
                    js-product-quantity-${matchingProduct.id}">
                    <span>
                        Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                    </span>
                    <span class="update-quantity-link link-primary">
                        Update
                    </span>
                    <span class="delete-quantity-link link-primary js-delete-link
                        js-delete-link-${matchingProduct.id}"
                        data-product-id="${matchingProduct.id}">
                        Delete
                    </span>
                    </div>
                </div>

                <div class="delivery-options">
                    <div class="delivery-options-title">
                    Choose a delivery option:
                    </div>
                    ${deliveryOptionsHTML(matchingProduct, cartItem)}
                </div>
                </div>
            </div>
            `;
        });

    function deliveryOptionsHTML(matchingProduct, cartItem) {
        let html = '';

        deliveryOptions.forEach((deliveryOption) => {
            const today = dayjs();
            const deliveryDate = today.add(
                deliveryOption.deliveryDays,
                'days'
            );
            const dateString = deliveryDate.format(
                'dddd, MMMM D'
            );                      //To create a human-readable date string (e.g., “Friday, September 5”).

            const priceString = deliveryOption.priceCents 
            === 0
                ? 'FREE'
                : `$${formatCurrency(deliveryOption.priceCents)} - `;

            const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

            html +=`
                <div class="delivery-option js-delivery-option"
                    data-product-id ="${matchingProduct.id}"
                    data-delivery-option-id = "${deliveryOption.id}">
                    <input type="radio"
                        ${isChecked ? 'checked' : ''}
                        class="delivery-option-input"
                        name="delivery-option-${matchingProduct.id}">
                    <div>
                    <div class="delivery-option-date">
                        ${dateString}
                    </div>
                    <div class="delivery-option-price">
                        ${priceString}
                    </div>
                    </div>
                </div>
            `
        });

        return html;

    }

    document.querySelector('.js-order-summary')
        .innerHTML = cartSummaryHTML;


    //select all the delete links on page
    document.querySelectorAll('.js-delete-link')
        .forEach((link) => {
            link.addEventListener('click', () => {
                const productId = link.dataset.productId;
                removeFromCart(productId);

                // we created a string that will get a specific element that wwe want to remove
                const container = document.querySelector(
                    `.js-cart-item-container-${productId}`
                );
                container.remove();

                // MVC (Model View Container)
                renderPaymentSummary()

            });
        });

    //Updating the data and Re-Generating HTML for OrderSummary and for PaymentSummary
    document.querySelectorAll('.js-delivery-option')
        .forEach((element) => {
            element.addEventListener('click', () => {
                const {productId, deliveryOptionId} = element.dataset
                updateDeliveryOption(productId, deliveryOptionId);
                renderOrderSummary();
                renderPaymentSummary();
            }); 
        });

}

