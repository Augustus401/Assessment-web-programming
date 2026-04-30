// setting up the IDs
const Price = document.getElementById('price');
const Liters = document.getElementById('liters');
const button = document.getElementById('calculate');
const total = document.getElementById('total');

// the calculatetor function
function  calculateTotal() {
    const currentPrice = parseFloat(Price.value);
    const currentLiters = parseFloat(Liters.value);

    if (!isNaN(currentLiters) && !isNaN(currentLiters)) {
        const result = currentPrice * currentLiters;

        total.innerText = `Cost: £${result.toFixed(2)}`;
    } else {
        total.innerText = 'Error: Invalid';
    }
}
button.addEventListener('click', calculateTotal);