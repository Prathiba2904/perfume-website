// Dark/Light Mode Toggle
document.getElementById("modeToggle").addEventListener("click", function() {
    document.body.classList.toggle("dark");
    this.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Wishlist toggle
let wishlistItems = [];
document.querySelectorAll(".wishlist").forEach(function(heart) {
    heart.addEventListener("click", function() {
        const product = this.parentElement.getAttribute("data-name");
        if (this.textContent === "♡") {
            this.textContent = "❤️";
            wishlistItems.push(product);
        } else {
            this.textContent = "♡";
            wishlistItems = wishlistItems.filter(item => item !== product);
        }
        updateWishlistMenu();
    });
});

// Cart button click
let cartItems = [];
document.querySelectorAll(".cart-btn").forEach(function(btn) {
    btn.addEventListener("click", function() {
        const product = this.parentElement.getAttribute("data-name");
        cartItems.push(product);
        updateCartMenu();
        alert("Item added to cart!");
    });
});

// Update Wishlist dropdown
function updateWishlistMenu() {
    const list = document.getElementById("wishlistList");
    list.innerHTML = "";
    if(wishlistItems.length === 0){
        list.innerHTML = "<li>No items in wishlist</li>";
    } else {
        wishlistItems.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            list.appendChild(li);
        });
    }
}

// Update Cart dropdown
function updateCartMenu() {
    const list = document.getElementById("cartList");
    list.innerHTML = "";
    if(cartItems.length === 0){
        list.innerHTML = "<li>No items in cart</li>";
    } else {
        cartItems.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            list.appendChild(li);
        });
    }
}

// Toggle dropdown visibility
document.getElementById("wishlistBtn").addEventListener("click", function() {
    const menu = document.getElementById("wishlistMenu");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
    document.getElementById("cartMenu").style.display = "none";
});

document.getElementById("cartBtn").addEventListener("click", function() {
    const menu = document.getElementById("cartMenu");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
    document.getElementById("wishlistMenu").style.display = "none";
});

// Close dropdown if clicked outside
window.addEventListener("click", function(e) {
    if (!e.target.matches('#wishlistBtn') && !e.target.matches('#cartBtn')) {
        document.getElementById("wishlistMenu").style.display = "none";
        document.getElementById("cartMenu").style.display = "none";
    }
});

// Subscribe button functionality
document.getElementById("subscribeBtn").addEventListener("click", function() {
    const email = document.getElementById("newsletterEmail").value.trim();
    if(email) {
        alert("Subscribed successfully with: " + email);
        document.getElementById("newsletterEmail").value = "";
    } else {
        alert("Please enter a valid email.");
    }
});
