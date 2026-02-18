// ================= LOGIN CODE =================
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const user = document.getElementById("username").value.trim();
            const pass = document.getElementById("password").value.trim();

            // Hardcoded login credentials
            if (user === "charitha" && pass === "1234") {
                alert("Login Successful");
                window.location.href = "index.html"; // redirect after login
            } else {
                alert("Invalid username or password");
            }
        });
    }

    loadCart(); // load cart only if cart page exists
});

// ================= CART CODE =================

// Add item to cart
function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: Number(price)
    });

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart");
}

// Load cart items
function loadCart() {
    const cartTable = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    if (!cartTable || !totalElement) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartTable.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        cartTable.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>₹${item.price}</td>
                <td>
                    <button onclick="removeItem(${index})">Remove</button>
                </td>
            </tr>
        `;
    });

    totalElement.innerText = "Total: ₹" + total;
}

// Remove item
function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}
