// 1. Hàm đảo ngược trạng thái (Toggle)
function toggleMenu() {
    const menu = document.getElementById("subMenu");
    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}

function toggleSearch() {
    const box = document.getElementById("searchBox");
    if (box.style.display === "block") {
        box.style.display = "none";
    } else {
        box.style.display = "block";
    }
}

// 2. Logic "Bấm ra ngoài để đóng" - Quan trọng nhất ở đây
window.addEventListener('click', function(e) {
    const menu = document.getElementById("subMenu");
    const searchBox = document.getElementById("searchBox");
    
    // Lấy các nút bấm để loại trừ (không đóng khi bấm vào chính nó)
    const menuBtn = document.querySelector(".header-icons span:nth-child(1)");
    const searchBtn = document.querySelector(".header-icons span:nth-child(2)");

    // Nếu Menu đang mở VÀ click không trúng menu, cũng không trúng nút mở menu
    if (menu.style.display === "block" && !menu.contains(e.target) && !menuBtn.contains(e.target)) {
        menu.style.display = "none";
    }

    // Tương tự với ô tìm kiếm
    if (searchBox.style.display === "block" && !searchBox.contains(e.target) && !searchBtn.contains(e.target)) {
        searchBox.style.display = "none";
    }
});

// 3. Giữ nguyên logic Form đăng ký của bạn
document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("subscribeForm");
    if (form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault();
            const emailInput = document.getElementById("emailInput");
            const email = emailInput.value.trim();

            if (!email.includes("@") || !email.includes(".")) {
                alert("Email không hợp lệ!");
                return;
            }

            let list = JSON.parse(localStorage.getItem("subscribers")) || [];
            if (list.includes(email)) {
                alert("Email này đã đăng ký rồi!");
                return;
            }

            list.push(email);
            localStorage.setItem("subscribers", JSON.stringify(list));
            alert("Đăng ký thành công!");
            emailInput.value = "";
        });
    }
});