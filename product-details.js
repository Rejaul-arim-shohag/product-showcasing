const productsData = {
    products: [
        {
            id: 1,
            name: "Dell 24-inch Monitor",
            category: "Monitor",
            price: 14500,
            discount: 10,
            rating: 4.5,
            image: "images/products/monitor2.jpg",
        },
        {
            id: 2,
            name: "Samsung 27-inch Curved Monitor",
            category: "Monitor",
            price: 26500,
            discount: 15,
            rating: 4.7,
            image: "images/products/monitor1.jpg",
        },
        {
            id: 3,
            name: "Logitech K380 Keyboard",
            category: "Keyboard",
            price: 3200,
            discount: 5,
            rating: 4.3,
            image: "images/products/monitor3.jpg",
        },
        {
            id: 4,
            name: "Redragon Mechanical Keyboard",
            category: "Keyboard",
            price: 4500,
            discount: 12,
            rating: 4.6,
            image: "images/products/monitor4.jpg",
        },
        {
            id: 5,
            name: "Ergonomic Computer Chair",
            category: "Chair",
            price: 8500,
            discount: 20,
            rating: 4.4,
            image: "images/products/monitor5.jpg",
        },
        {
            id: 6,
            name: "Gaming Recliner Chair",
            category: "Chair",
            price: 16500,
            discount: 18,
            rating: 4.8,
            image: "images/products/monitor6.jpg",
        },
        {
            id: 7,
            name: "HP Pavilion Laptop 15",
            category: "Laptop",
            price: 65500,
            discount: 10,
            rating: 4.5,
            image: "images/products/monitor7.jpg",
        },
        {
            id: 8,
            name: "Dell Inspiron 14",
            category: "Laptop",
            price: 72500,
            discount: 8,
            rating: 4.4,
            image: "images/products/monitor8.jpg",
        },
        {
            id: 9,
            name: "Apple MacBook Air M1",
            category: "MacBook",
            price: 112000,
            discount: 5,
            rating: 4.9,
            image: "images/products/monitor9.jpg",
        },
        {
            id: 10,
            name: "Apple MacBook Pro M2",
            category: "MacBook",
            price: 185000,
            discount: 7,
            rating: 5,
            image: "images/products/monitor10.jpg",
        },
        {
            id: 11,
            name: "Apple MacBook Air M1",
            category: "MacBook",
            price: 112000,
            discount: 5,
            rating: 4.9,
            image: "images/products/monitor11.jpg",
        },
        {
            id: 12,
            name: "Apple MacBook Pro M2",
            category: "MacBook",
            price: 185000,
            discount: 7,
            rating: 5,
            image: "images/products/monitor12.jpg",
        },
        {
            id: 13,
            name: "Dell 24-inch Monitor",
            category: "Monitor",
            price: 14500,
            discount: 10,
            rating: 4.5,
            image: "images/products/monitor2.jpg",
        },
        {
            id: 14,
            name: "Redragon Mechanical Keyboard",
            category: "Keyboard",
            price: 4500,
            discount: 12,
            rating: 4.6,
            image: "images/products/monitor4.jpg",
        },
        {
            id: 15,
            name: "Ergonomic Computer Chair",
            category: "Chair",
            price: 8500,
            discount: 20,
            rating: 4.4,
            image: "images/products/monitor5.jpg",
        },
        {
            id: 16,
            name: "Gaming Recliner Chair",
            category: "Chair",
            price: 16500,
            discount: 18,
            rating: 4.8,
            image: "images/products/monitor6.jpg",
        },
    ],
};

// Get product ID from URL
const urlParams = new URLSearchParams(window.location.search);
const productId = parseInt(urlParams.get("id"));

// Find product
const product = productsData.products.find((p) => p.id === productId);

if (!product) {
    document.getElementById("product-card").innerHTML =
        "<h2>Product Not Found</h2>";
    throw new Error("Invalid product ID");
}

// Fill product details
document.getElementById("product-image").src = product.image;
document.getElementById("product-name").textContent = product.name;
document.getElementById("product-category").textContent =
    "Category • " + product.category;

const discountedPrice =
    product.price - (product.price * product.discount) / 100;
document.getElementById("product-price").textContent = "৳" + discountedPrice;
document.getElementById("product-old-price").textContent = "৳" + product.price;
document.getElementById("product-discount").textContent =
    product.discount + "% OFF";

document.getElementById("product-rating-value").textContent = product.rating;
document.getElementById("product-stars").textContent = "★".repeat(
    Math.floor(product.rating)
);

// Quantity buttons
const qtyInput = document.getElementById("qty-input");
document.getElementById("qty-incr").onclick = () => {
    qtyInput.value = parseInt(qtyInput.value) + 1;
};
document.getElementById("qty-decr").onclick = () => {
    if (qtyInput.value > 1) qtyInput.value = parseInt(qtyInput.value) - 1;
};

// --- CART SYSTEM ---

// Load cart from LocalStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart badge
function updateCartCount() {
    const countElem = document.getElementById("cart-count");
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    countElem.textContent = totalItems;
}
updateCartCount();

// Add to Cart button
document.getElementById("add-to-cart").onclick = () => {
    const quantity = parseInt(qtyInput.value);

    // Check if item already exists
    const existingIndex = cart.findIndex((item) => item.id === product.id);
    if (existingIndex !== -1) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            discount: product.discount,
            quantity: quantity,
            image: product.image,
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(quantity + " item(s) added to cart!");
};

// Navigate to cart page on cart icon click
document.getElementById("cart-icon").onclick = () => {
    window.location.href = "cart.html";
};
