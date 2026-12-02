let cart = [];

function addToCart(name, price) {

    let existingItem = cart.find(
        item => item.name === name
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    updateCart();
}


function updateCart() {

    let cartItems = document.getElementById("cart-items");
    let totalElement = document.getElementById("total");
    let cartCount = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty.</p>';

    }

    cart.forEach((item, index) => {

        let itemTotal =
            item.price * item.quantity;

        total += itemTotal;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <span>
                    ${item.name}
                    × ${item.quantity}
                </span>

                <span>
                    ₹${itemTotal}
                </span>

            </div>
        `;

    });

    totalElement.innerText = total;
    cartCount.innerText = count;
}


function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }

    let total = 0;

    cart.forEach(item => {

        total +=
            item.price * item.quantity;

    });

    alert(
        "Order placed successfully!\n\n" +
        "Total Bill: ₹" + total
    );
}
