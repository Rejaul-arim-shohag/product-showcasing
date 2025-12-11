// Load cart from LocalStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("cart-container");
const totalBox = document.getElementById("cart-total");
const cartSummary = document.getElementById("cart-summary");

function updateCartUI() {
    container.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartSummary.style.display = "none"; // hide summary
        container.innerHTML = `
            <div class="empty-cart">
                <img src="images/empty-cart.png" alt="Empty Cart">
                <h2>Your Cart is Empty</h2>
                <p>Looks like you haven't added anything to your cart yet.</p>
                <a href="index.html">Start Shopping</a>
            </div>
        `;
        return;
    }

    cartSummary.style.display = "block"; // show summary

    cart.forEach((item, index) => {
        const discountPrice = item.price - (item.price * item.discount) / 100;
        const itemTotal = discountPrice * item.quantity;
        total += itemTotal;

        container.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="item-info">
                    <h3>${item.name}</h3>
                    <p>Price: ${discountPrice} TK</p>
                    <div class="qty-controls">
                        <button onclick="decreaseQty(${index})">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="increaseQty(${index})">+</button>
                    </div>
                    <p>Total: ${itemTotal} TK</p>
                </div>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    totalBox.textContent = total;
}

// Initial UI render
updateCartUI();

// Quantity functions
function increaseQty(index) {
    cart[index].quantity++;
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartUI();
}

function decreaseQty(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartUI();
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartUI();
}

// Clear cart
document.getElementById("clear-cart").onclick = () => {
    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartUI();
};
