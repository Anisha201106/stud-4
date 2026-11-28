
let cart = [];

function addCart(name, price) {

    let item = cart.find(food => food.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    showCart();
}

function showCart() {

    let cartItems = document.getElementById("cart-items");
    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach((food, index) => {

        let amount = food.price * food.quantity;
        total += amount;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${food.name} - ₹${food.price}</span>

                <div>
                    <button onclick="changeQty(${index},-1)">-</button>
                    ${food.quantity}
                    <button onclick="changeQty(${index},1)">+</button>
                    <button onclick="removeItem(${index})">Remove</button>
                </div>

                <span>₹${amount}</span>
            </div>
        `;
    });

    document.getElementById("total").innerText = total;
}

function changeQty(index, value) {

    cart[index].quantity += value;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    showCart();
}

function removeItem(index) {

    cart.splice(index, 1);
    showCart();
}

function placeOrder() {

    if (cart.length === 0) {
        alert("Please add some food to your cart!");
        return;
    }

    alert("Your order has been placed successfully! Thank you.");

    cart = [];
    showCart();
}
