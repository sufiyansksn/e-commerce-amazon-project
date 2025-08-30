// we carating a function to format money
// iam sharing this function with checkout.js and amazon.js
// so that we can use it in both files
export function formatCurrency(priceCents){
    return (Math.round(priceCents) / 100).toFixed(2);
}

export default formatCurrency;