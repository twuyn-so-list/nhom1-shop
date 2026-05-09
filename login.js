function togglePass(id, el) {
    const input = document.getElementById(id);
    if (input.type === "password") {
        input.type = "text";
        el.textContent = "🙈";
    } else {
        input.type = "password";
        el.textContent = "👁️";
    }
}

function updateNavigation() {
    const currentUser = localStorage.getItem("currentUser");
    const loginLink = document.getElementById("login-link");

    if (currentUser && loginLink) {
        loginLink.textContent = "Chào, " + currentUser;
        loginLink.href = "javascript:void(0)";
        loginLink.onclick = function () {
            if (confirm("Bạn có muốn đăng xuất tài khoản này không?")) {
                logout();
            }
        };
        loginLink.style.color = "white";
        loginLink.style.fontWeight = "bold";
    }
}

function logout() {
    localStorage.removeItem("currentUser");
    window.location.reload();
}

function requireLogin(callback) {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
        if (confirm("Bạn cần đăng nhập để mua hàng!\nBấm OK để đến trang đăng nhập.")) {
            window.location.href = "login.html";
        }
        return; 
    }
    callback(); 
}
function quickAddToCart(name, price, img) {
    requireLogin(function () {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const existing = cart.find(item => item.name === name);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ name, price, img, qty: 1 });
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        const total = cart.reduce((sum, item) => sum + item.qty, 0);
        document.querySelectorAll(".cart-count").forEach(el => el.textContent = total);
        window.location.href = "cart.html";
    });
}

function goToProduct(name, price, img) {
    requireLogin(function () {
        window.location.href = "product.html?name=" + encodeURIComponent(name) + "&price=" + price + "&img=" + img;
    });
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const userField = document.getElementById("username");
        const passField = document.getElementById("password");
        const error = document.getElementById("loginError");

        if (error) error.textContent = "";

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const found = users.find(
            u => u.username === userField.value && u.password === passField.value
        );

        if (found) {
            const displayName = found.fullname || found.username;
            localStorage.setItem("currentUser", displayName);
            alert("Đăng nhập thành công! Chào " + displayName);
            window.location.href = "index.html";
        } else {
            if (error) error.textContent = "Sai tài khoản hoặc mật khẩu";
            userField.parentElement.style.borderColor = "red";
            passField.parentElement.style.borderColor = "red";
        }
    });
}

document.addEventListener("DOMContentLoaded", updateNavigation);