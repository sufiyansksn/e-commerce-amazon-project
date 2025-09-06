import {renderOrderSummary} from './checkout/orderSummary.js';
import { renderPaymentSummary } from './checkout/paymentSummary.js';
//import '../data/cart-class.js';
// import '../data/backend-practice.js'
import { loadProducts,loadProductsFetch } from '../data/products.js';
import {loadCart} from '../data/cart.js'

Promise.all([
    loadProductsFetch(),
    /*
    new Promise((resolve) => {
        loadProducts(() => { //1.Load the products
            resolve();
        });
    }),*/
    new Promise((resolve) => {
        loadCart(() => {
            resolve();
        });
    })

]).then((value) => {
    console.log(value);
    renderOrderSummary();
    renderPaymentSummary();
});

/*
new Promise((resolve) => {
    loadProducts(() => { //1.Load the products
        resolve();
    });
    
}).then(() => {             
    return new Promise((resolve) => {
        loadCart(() => {
            resolve();
        });
    });
}).then(() => {             //3.render 
    renderOrderSummary();
    renderPaymentSummary();
})
*/

/*
loadProducts(() => {
    loadCart(() => {
    renderOrderSummary();
    renderPaymentSummary();
    });
});
*/




