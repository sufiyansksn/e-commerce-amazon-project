import {formatCurrency } from '../../scripts/utils/money.js'

// Manual Testing
console.log('test suite: formatCurrency')

console.log('converts into Cents')

if (formatCurrency(2095) === '20.95'){ // Basic test case
    console.log("passed");
}else{
    console.log("failed");
}

console.log('works with 0')

if (formatCurrency(0) === '0.00'){ // Edge cases
    console.log('Passed')
}else{
    console.log('Failed')
}

console.log('rounds up to the nearest cent')

if (formatCurrency(2000.5) === '20.01'){ // Edge cases
    console.log('Passed');
}else{
    console.log('Failed');
}