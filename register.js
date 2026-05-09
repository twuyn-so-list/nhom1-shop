document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

document.getElementById("email").addEventListener("input", function() {
    const email = this.value.trim();
    const emailError = document.getElementById("emailError");
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

    if (email === "") {
        emailError.textContent = "Email không được để trống";
    } else if (!emailRegex.test(email)) {
        emailError.textContent = "Định dạng email không hợp lệ (ví dụ: abc@gmail.com)";
    } else {
        emailError.textContent = ""; // Xóa lỗi ngay khi người dùng sửa đúng
    }
});

document.getElementById("phone").addEventListener("input", function() {
    const phone = this.value.trim();
    const phoneError = document.getElementById("phoneError");
    const phoneRegex = /^0[0-9]{9}$/;

    if (!phoneRegex.test(phone)) {
        phoneError.textContent = "SĐT phải gồm 10 số và bắt đầu bằng số 0";
    } else {
        phoneError.textContent = "";
    }
});

document.getElementById("password").addEventListener("input", function() {
    const password = this.value;
    const passError = document.getElementById("passError");
    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

    if (!passRegex.test(password)) {
        passError.textContent = "Mật khẩu phải từ 8 ký tự, có chữ hoa, chữ thường, số và ký tự đặc biệt";
    } else {
        passError.textContent = "";
    }
});

  try {
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");
    const passError = document.getElementById("passError");
    const confirmError = document.getElementById("confirmError");

    emailError.textContent = "";
    phoneError.textContent = "";
    passError.textContent = "";
    confirmError.textContent = "";

    let isValid = true;

    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailRegex.test(email)) {
      emailError.textContent = "Định dạng email không hợp lệ (ví dụ: abc@gmail.com)";
      isValid = false;
    }

    const phoneRegex = /^0[0-9]{9}$/;
    if (!phoneRegex.test(phone)) {
      phoneError.textContent = "SĐT phải gồm 10 số và bắt đầu bằng số 0";
      isValid = false;
    }

    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    if (!passRegex.test(password)) {
    passError.textContent = "Mật khẩu phải từ 8 ký tự, có chữ hoa, chữ thường, số và ký tự đặc biệt";
    isValid = false;
  }

    if (password !== confirmPassword) {
      confirmError.textContent = "Mật khẩu không khớp";
      isValid = false;
    }

    if (!isValid) return;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.find(u => u.username === username)) {
      alert("Tên đăng nhập đã tồn tại!");
      return;
    }

    users.push({
      username,
      email,
      phone,
      password
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Đăng ký thành công!");

    setTimeout(() => {
      window.location.href = "login.html";
    }, 500);

  } catch (err) {
    console.error("Lỗi:", err);
    alert("Có lỗi xảy ra!");
  }
});