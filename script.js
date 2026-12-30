
// SHOPPING CART
function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("shopifyCart")) || [];
    let item = cart.find(p => p.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({ name, price, quantity: 1 });
    }

    localStorage.setItem("shopifyCart", JSON.stringify(cart));
    alert("🛍️ Added to your cart!");
}

// WISHLIST
function addToWishlist(name, price, image) {
    let wishlist = JSON.parse(localStorage.getItem("shopifyWishlist")) || [];

    if (wishlist.some(p => p.name === name)) {
        alert("Already in your wishlist ❤️");
        return;
    }

    wishlist.push({ name, price, image });
    localStorage.setItem("shopifyWishlist", JSON.stringify(wishlist));

    displayWishlist();
    alert("Added to Wishlist ❤️");
}

function removeWishlist(index) {
    let wishlist = JSON.parse(localStorage.getItem("shopifyWishlist")) || [];
    wishlist.splice(index, 1);
    localStorage.setItem("shopifyWishlist", JSON.stringify(wishlist));
    displayWishlist();
}

// LOGIN
function registerUser(event) {
    event.preventDefault();

    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;

    let users = JSON.parse(localStorage.getItem("shopifyUsers")) || [];

    if (users.some(u => u.email === email)) {
        alert("Email already registered!");
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem("shopifyUsers", JSON.stringify(users));

    alert("Registration successful!");
    location.href = "login.html";
}

function loginUser(event) {
    event.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let users = JSON.parse(localStorage.getItem("shopifyUsers")) || [];
    let user = users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem("shopifyLoggedIn", JSON.stringify(user));
        alert("Welcome " + user.name + "!");
        location.href = "index.html";
    } else {
        alert("Invalid email or password!");
    }
}

// CART DISPLAY
function displayCart() {
    let cart = JSON.parse(localStorage.getItem("shopifyCart")) || [];
    let container = document.getElementById("cartItems");

    if (!container) return;

    container.innerHTML = "";
    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        container.innerHTML = "<h3>Your cart is empty 🛒</h3>";
    }

    cart.forEach((item, index) => {
        item.quantity = item.quantity || 1;
        total += item.price * item.quantity;
        count += item.quantity;

        container.innerHTML += `
        <div class="cart-item">
            <div>
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
                <div class="quantity-control">
                    <button onclick="changeQuantity(${index},-1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${index},1)">+</button>
                </div>
            </div>
            <button class="remove-btn" onclick="removeItem(${index})">🗑️</button>
        </div>`;
    });

    document.getElementById("totalPrice").innerText =
        "Total: ₹" + total.toLocaleString("en-IN");

    localStorage.setItem("shopifyCart", JSON.stringify(cart));
}

function changeQuantity(index, change) {
    let cart = JSON.parse(localStorage.getItem("shopifyCart")) || [];

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    localStorage.setItem("shopifyCart", JSON.stringify(cart));
    displayCart();
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("shopifyCart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("shopifyCart", JSON.stringify(cart));
    displayCart();
}

// WISHLIST DISPLAY
function displayWishlist() {
    let section = document.getElementById("wishlistItems");
    if (!section) return;

    let wishlist = JSON.parse(localStorage.getItem("shopifyWishlist")) || [];

    section.innerHTML = "";

    if (wishlist.length === 0) {
        section.innerHTML = "<p>Your wishlist is waiting for some love! ❤️</p>";
        return;
    }

    wishlist.forEach((item, index) => {
        section.innerHTML += `
        <div class="product">
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
            <button onclick="addToCart('${item.name}',${item.price})">
                Add to Cart 🛒
            </button>
            <button class="remove-btn" onclick="removeWishlist(${index})">
                Remove ❤️
            </button>
        </div>`;
    });
}

// ADD WISHLIST BUTTONS AUTOMATICALLY

function setupWishlist() {
    let products = document.querySelectorAll("#products .product");

    products.forEach(product => {
        if (product.querySelector(".wishlist-btn")) return;

        let button = document.createElement("button");
        button.className = "wishlist-btn";
        
        let name = product.querySelector("h3").innerText;
        let price = Number(
            product.querySelector("p").innerText.replace(/[^\d]/g, "")
        );
        let image = product.querySelector("img").src;

        let wishlist = JSON.parse(
            localStorage.getItem("shopifyWishlist")
        ) || [];

        button.innerHTML = wishlist.some(p => p.name === name) ? "♥" : "♡";

        button.onclick = () => {
            let wishlist = JSON.parse(
                localStorage.getItem("shopifyWishlist")
            ) || [];

            let index = wishlist.findIndex(p => p.name === name);

            if (index >= 0) {
                wishlist.splice(index, 1);
                button.innerHTML = "♡";
            } else {
                wishlist.push({ name, price, image });
                button.innerHTML = "♥";
            }

            localStorage.setItem(
                "shopifyWishlist",
                JSON.stringify(wishlist)
            );

            displayWishlist();
        };

        product.appendChild(button);
    });

    if (!document.getElementById("wishlistSection")) {
        let section = document.createElement("section");
        section.id = "wishlistSection";
        section.innerHTML = `
            <h2>❤️ My Wishlist</h2>
            <div id="wishlistItems" class="product-container"></div>
        `;
        document.getElementById("products").after(section);
    }

    displayWishlist();
}


// CHECKOUT
function placeOrder(event) {
    event.preventDefault();

    let cart = JSON.parse(localStorage.getItem("shopifyCart")) || [];

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("🎉 Your order has been placed successfully!");

    localStorage.removeItem("shopifyCart");
    location.href = "index.html";
}

document.addEventListener("DOMContentLoaded", () => {
    displayCart();
    setupWishlist();
});


function searchProducts() {
    let search = document.getElementById("searchInput").value.toLowerCase();

    document.querySelectorAll("#products .product").forEach(product => {
        let name = product.querySelector("h3").innerText.toLowerCase();
        product.style.display = name.includes(search) ? "" : "none";
    });
}

function filterProducts() {
    let category = document.getElementById("categoryFilter").value;

    document.querySelectorAll("#products .product").forEach(product => {
        let name = product.querySelector("h3").innerText.toLowerCase();

        let match =
            category === "all" ||
            (category === "shoes" && name.includes("shoe", "sneaker")) ||
            (category === "fashion" && /outfit|top|t-shirt|denim/.test(name)) ||
            (category === "accessories" && /bag|purse|watch|glass|sunglass|backpack/.test(name)) ||
            (category === "electronics" && /camera|headphone/.test(name));

        product.style.display = match ? "" : "none";
    });
}
