import {renderOrderSummary} from './checkout/orderSummary.js';
import { renderPaymentSummary } from './checkout/paymentSummary.js';
//import '../data/cart-class.js';
// import '../data/backend-practice.js'
import { loadProducts,loadProductsFetch } from '../data/products.js';
import {loadCart} from '../data/cart.js'


async function loadPage() {

    try{
        //throw 'error1'

        await loadProductsFetch(); // we load the products and then we wait for finish

        const value = await new Promise((resolve) => { // and we load the cart and also wait for it finish
            // throw 'error2';
            loadCart(() => {
                //reject('error3'); // creating errors in future
                resolve('value3');
            });
        });

    } catch (error){
        console.log('Unexpected error. Please Try again Later.');
    }

            // after run rest of the code
    renderOrderSummary();
    renderPaymentSummary();

}
loadPage();


/*
Promise.all([
    loadProductsFetch(),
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
*/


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




