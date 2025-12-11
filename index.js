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
// Select required elements
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.querySelector(".dots");

let currentIndex = 0;

// Create dots dynamically
slides.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    if (index === 0) dot.classList.add("active");
    dot.setAttribute("data-index", index);
    dotsContainer.appendChild(dot);
});

// Dot click event
const dots = document.querySelectorAll(".dot");
dots.forEach((dot) => {
    dot.addEventListener("click", () => {
        currentIndex = parseInt(dot.getAttribute("data-index"));
        updateSlider();
    });
});

// Function to update slider
function updateSlider() {
    slides.forEach((slide, i) => {
        slide.classList.remove("active");
        dots[i].classList.remove("active");

        if (i === currentIndex) {
            slide.classList.add("active");
            dots[i].classList.add("active");
        }
    });
}

// Auto-slide every 4 seconds
setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
}, 4000);

// 1. Select all product cards container
const container = document.getElementById("product-list");

// 2. Render products
productsData.products.forEach((product) => {
    const priceAfterDiscount =
        product.price - (product.price * product.discount) / 100;

    container.innerHTML += `
        <div class="product-card">
            <div class="badge">${product.discount}% OFF</div>
            <img src="${product.image}" alt="${product.name}" />
            <h3>${product.name}</h3>
            <div class="rating">⭐ ${product.rating}</div>
            <p class="price">
                <span class="new-price">${priceAfterDiscount} TK</span>
                <span class="old-price">${product.price} TK</span>
            </p>
            <button class="add-cart" data-id="${product.id}">Add to Cart</button>
        </div>
    `;
});


const productCardsClickable = document.querySelectorAll(".product-card img, .product-card h3");

productCardsClickable.forEach(el => {
    el.addEventListener("click", (e) => {
        const card = e.target.closest(".product-card");
        const productId = parseInt(card.querySelector(".add-cart").getAttribute("data-id"));
        window.location.href = `product-details.html?id=${productId}`;
    });
});

// 3. Add event listener AFTER rendering
// Function to update cart count
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cart-count").textContent = totalCount;
}

// Call this on page load
updateCartCount();

// Update count after adding a product
const addCartButtons = document.querySelectorAll(".add-cart");

addCartButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.stopPropagation();

        const productId = parseInt(button.getAttribute("data-id"));
        const product = productsData.products.find(p => p.id === productId);

        if (!product) return;

        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        let existing = cart.find(item => item.id === product.id);

        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                discount: product.discount,
                image: product.image,
                quantity: 1
            });
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        alert(`${product.name} added to cart!`);

        // Update the cart count badge
        updateCartCount();
    });
});


document.getElementById("cart-icon").addEventListener("click", () => {
    window.location.href = "cart.html";
});
