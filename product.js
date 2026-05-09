const productData = {
  "Nồi Cơm Điện": {
    desc: "Nồi cơm điện thông minh với công nghệ nấu nhiều tầng, giữ ấm cơm suốt 24 giờ. Phù hợp cho gia đình từ 2-6 người.",
    features: [
      "Dung tích 1.8L, phù hợp 4-6 người",
      "Công nghệ giữ ấm 24h tiết kiệm điện",
      "Nồi bên trong phủ chống dính cao cấp",
      "Có chức năng nấu cháo, hầm",
      "Bảo hành 12 tháng"
    ]
  },
  "Bếp Từ Đôi": {
    desc: "Bếp từ đôi công suất lớn, mặt kính cường lực chịu nhiệt cao, an toàn cho cả gia đình. Điều chỉnh nhiệt độ chính xác từng bước.",
    features: [
      "Mặt kính cường lực Schott Ceran",
      "2 vùng nấu độc lập, tổng công suất 3500W",
      "9 mức nhiệt độ điều chỉnh",
      "Tự động tắt khi không có nồi",
      "Bảo hành 24 tháng"
    ]
  },
  "Nồi Chiên Không Dầu": {
    desc: "Nồi chiên không dầu công nghệ tuần hoàn nhiệt 360°, giúp thức ăn chín đều, giòn ngon mà không cần dầu mỡ, bảo vệ sức khỏe gia đình.",
    features: [
      "Dung tích 5.5L, phù hợp gia đình 4-6 người",
      "Công nghệ Air Fry tuần hoàn nhiệt 360°",
      "Nhiệt độ 80°C - 200°C, thời gian 60 phút",
      "Khay chiên phủ chống dính, dễ vệ sinh",
      "Bảo hành 12 tháng"
    ]
  },
  "Máy Xay Sinh Tố": {
    desc: "Máy xay sinh tố đa năng với động cơ mạnh mẽ, xay nhuyễn mọi loại nguyên liệu từ rau củ, trái cây đến đá viên chỉ trong vài giây.",
    features: [
      "Công suất 1000W, tốc độ cao 25.000 vòng/phút",
      "Bình đựng 1.5L bằng nhựa Tritan an toàn",
      "3 chế độ xay: thấp, cao, xung",
      "Lưỡi dao inox 6 cánh siêu bén",
      "Bảo hành 12 tháng"
    ]
  },
  "Máy Khuấy Bột": {
    desc: "Máy khuấy bột chuyên nghiệp dành cho gia đình, giúp làm bánh, kem tươi, trứng đánh bông dễ dàng và nhanh chóng.",
    features: [
      "Công suất 300W, 5 tốc độ điều chỉnh",
      "Kèm 2 que đánh trứng + 2 que khuấy bột",
      "Tay cầm ergonomic chống trượt",
      "Thiết kế nhỏ gọn, dễ cất giữ",
      "Bảo hành 12 tháng"
    ]
  },
  "Kệ Đựng Gia Vị": {
    desc: "Kệ đựng gia vị thông minh với thiết kế nhiều tầng, giúp sắp xếp ngăn nắp mọi loại gia vị, tối ưu không gian bếp.",
    features: [
      "Chất liệu inox 304 cao cấp, chống gỉ",
      "Thiết kế 3 tầng, chứa 12-15 lọ gia vị",
      "Đế chống trượt an toàn",
      "Dễ lắp ráp, không cần dụng cụ",
      "Bảo hành 6 tháng"
    ]
  },
  "Robot Hút Bụi": {
    desc: "Robot hút bụi thông minh tự động lập bản đồ phòng, tránh vật cản và tự về sạc pin. Làm sạch nhà cửa hoàn toàn tự động.",
    features: [
      "Công nghệ điều hướng LiDAR thông minh",
      "Lực hút 2700Pa mạnh mẽ",
      "Pin 2600mAh, hoạt động 120 phút",
      "Kết nối WiFi, điều khiển qua app",
      "Bảo hành 12 tháng"
    ]
  },
  "Máy Hút Bụi Cầm Tay": {
    desc: "Máy hút bụi cầm tay không dây, nhỏ gọn tiện lợi, dễ dàng vệ sinh sofa, xe hơi, cầu thang và các góc khuất khó tiếp cận.",
    features: [
      "Công suất 120W, lực hút 8000Pa",
      "Pin lithium 2200mAh, sạc nhanh 2h",
      "Trọng lượng chỉ 0.8kg, cầm nhẹ tay",
      "Kèm 3 đầu hút đa năng",
      "Bảo hành 12 tháng"
    ]
  },
  "Bộ Lau Nhà Thông Minh": {
    desc: "Bộ lau nhà thông minh với cây lau xoay 360°, bình nước tích hợp, giúp lau sạch sàn nhà nhanh chóng mà không cần cúi người.",
    features: [
      "Đầu lau xoay 360° linh hoạt mọi góc cạnh",
      "Bình chứa nước 1.2L tích hợp sẵn",
      "Vải lau siêu thấm, giặt được nhiều lần",
      "Tay cầm điều chỉnh độ cao 90-130cm",
      "Bảo hành 6 tháng"
    ]
  },
  "Quạt Điều Hòa": {
    desc: "Quạt điều hòa không khí làm mát bằng hơi nước, tiết kiệm điện gấp 10 lần máy lạnh thông thường, phù hợp cho phòng đến 20m².",
    features: [
      "Công suất chỉ 60W, tiết kiệm điện tối đa",
      "Bể chứa nước 7.5L, hoạt động 8-10h",
      "3 tốc độ gió + chế độ dao động tự động",
      "Điều khiển từ xa tiện lợi",
      "Bảo hành 12 tháng"
    ]
  },
  "Máy Lọc Không Khí": {
    desc: "Máy lọc không khí với bộ lọc HEPA 3 lớp, loại bỏ 99.97% bụi mịn PM2.5, vi khuẩn, phấn hoa - bảo vệ sức khỏe cả gia đình.",
    features: [
      "Bộ lọc HEPA H13 + lọc than hoạt tính + lọc sơ cấp",
      "Lọc sạch không khí phòng 30m² trong 20 phút",
      "Cảm biến chất lượng không khí thời gian thực",
      "Chế độ ngủ siêu yên tĩnh 25dB",
      "Bảo hành 24 tháng"
    ]
  },
  "Hộp Đựng Thực Phẩm": {
    desc: "Hộp đựng thực phẩm cao cấp với nắp khóa 4 chiều, giữ thức ăn tươi lâu hơn, an toàn dùng trong lò vi sóng và máy rửa bát.",
    features: [
      "Nhựa PP cao cấp, không BPA an toàn cho sức khỏe",
      "Nắp khóa 4 chiều chống tràn, chống rò rỉ",
      "An toàn lò vi sóng, tủ đông, máy rửa bát",
      "Bộ 3 hộp kích thước 500ml / 1L / 1.5L",
      "Bảo hành 6 tháng"
    ]
  }
};

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll("#cart-count, .cart-count").forEach(el => {
    el.textContent = total;
  });
}

function changeQty(delta) {
  const input = document.getElementById("quantity");
  if (!input) return;
  const val = parseInt(input.value) + delta;
  if (val >= 1) input.value = val;
}

function buildThumbnails(imgSrc) {
  const col = document.getElementById("thumbnail-col");
  if (!col) return;
  col.innerHTML = "";
  for (let i = 0; i < 3; i++) {
    const thumb = document.createElement("img");
    thumb.src = imgSrc;
    thumb.className = i === 0 ? "active" : "";
    thumb.addEventListener("click", function () {
      document.querySelectorAll(".thumbnail-col img").forEach(t => t.classList.remove("active"));
      this.classList.add("active");
      document.getElementById("product-img").src = this.src;
    });
    col.appendChild(thumb);
  }
}

function toggleAccordion(btn) {
  const body = btn.nextElementSibling;
  const icon = btn.querySelector(".icon");
  const isOpen = body.classList.contains("open");

  document.querySelectorAll(".accordion-body").forEach(b => b.classList.remove("open"));
  document.querySelectorAll(".accordion-header").forEach(h => {
    h.classList.remove("open");
    const ic = h.querySelector(".icon");
    if (ic) ic.style.transform = "rotate(0deg)";
  });

  if (!isOpen) {
    body.classList.add("open");
    btn.classList.add("open");
    if (icon) icon.style.transform = "rotate(45deg)";
  }
}

function toggleWishlist(btn) {
  const isActive = btn.dataset.active === "1";
  btn.dataset.active = isActive ? "0" : "1";
  btn.innerHTML = isActive
    ? "<span>♡</span> YÊU THÍCH"
    : '<span style="color:#e74c3c">♥</span> ĐÃ YÊU THÍCH';
  btn.style.borderColor = isActive ? "#ccc" : "#e74c3c";
  btn.style.color       = isActive ? "#555" : "#e74c3c";
}

function initProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const name  = params.get("name")  || "";
  const price = parseInt(params.get("price")) || 0;
  const img   = params.get("img")   || "no-image.jpg";

  const nameEl  = document.getElementById("product-name");
  const priceEl = document.getElementById("product-price");
  const imgEl   = document.getElementById("product-img");
  const skuEl   = document.getElementById("product-sku");

  if (nameEl)  nameEl.textContent  = name;
  if (priceEl) priceEl.textContent = price.toLocaleString("vi-VN") + "đ";
  if (imgEl) {
    imgEl.src = "../jpg/" + img;
    imgEl.alt = name;
  }

  if (skuEl) {
    const sku = "HOMI-" + name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/gi, "d")
      .replace(/\s+/g, "")
      .toUpperCase()
      .slice(0, 8);
    skuEl.textContent = sku;
  }

  const data       = productData[name];
  const descEl     = document.getElementById("product-desc");
  const accDescEl  = document.getElementById("product-desc-accordion");
  const featuresEl = document.getElementById("product-features");

  if (data) {
    if (descEl)     descEl.textContent    = data.desc;
    if (accDescEl)  accDescEl.textContent = data.desc;
    if (featuresEl) {
      featuresEl.innerHTML = data.features
        .map(f => `<li>${f}</li>`)
        .join("");
    }
  } else {
    if (descEl)     descEl.textContent    = "Sản phẩm chất lượng cao từ HOMI.";
    if (accDescEl)  accDescEl.textContent = "Bảo quản nơi khô ráo, tránh ánh nắng trực tiếp.";
    if (featuresEl) featuresEl.innerHTML  = "<li>Bảo hành theo chính sách HOMI</li>";
  }

  buildThumbnails("../jpg/" + img);
  updateCartCount();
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

function addToCart() {
  requireLogin(function () {
    const params = new URLSearchParams(window.location.search);
    const name  = params.get("name")  || "";
    const price = parseInt(params.get("price")) || 0;
    const img   = params.get("img")   || "no-image.jpg";
    const qty   = parseInt(document.getElementById("quantity")?.value) || 1;

    if (!name) return;

    const cart     = getCart();
    const existing = cart.find(item => item.name === name);

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ name, price, img, qty });
    }

    saveCart(cart);
    updateCartCount();
    window.location.href = "cart.html";
  });
}

function buyNow() {
  requireLogin(function () {
    addToCart();
  });
}

document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("product-name")) {
    initProductDetail();
  } else {
    updateCartCount();
  }
});