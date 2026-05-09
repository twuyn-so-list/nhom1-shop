function formatMoney(n) {
  return Number(n).toLocaleString("vi-VN") + "đ";
}

function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let total = cart.reduce((sum, item) => sum + (item.qty || 0), 0);
  const el = document.querySelector(".cart-count");
  if (el) el.innerText = total;
}

function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let html = "";
  let total = 0;

  if (cart.length === 0) {
    html = `
      <tr>
        <td colspan="6" style="padding:60px; text-align:center; color:#bbb;">
          <div style="font-size:48px; margin-bottom:12px;">🛒</div>
          <div style="font-size:16px; font-weight:600; color:#aaa;">Giỏ hàng của bạn đang trống</div>
          <div style="font-size:13px; color:#ccc; margin-top:6px;">Hãy chọn thêm sản phẩm nhé!</div>
        </td>
      </tr>`;
  }

  cart.forEach((item, i) => {
    let qty = item.qty || 0;
    let price = Number(item.price) || 0;
    let t = price * qty;
    total += t;

    html += `
    <tr>
      <td><img src="../jpg/${item.img}" width="65" style="border-radius:10px; object-fit:cover;"></td>
      <td style="text-align:left; font-weight:600; color:#2c2c2c;">${formatName(item.name)}</td>
      <td style="color:#c47a4a; font-weight:600;">${formatMoney(price)}</td>
      <td>
        <div class="qty-box">
          <button class="qty-btn" onclick="changeQty(${i}, -1)">−</button>
          <span class="qty-value">${qty}</span>
          <button class="qty-btn" onclick="changeQty(${i}, 1)">+</button>
        </div>
      </td>
      <td style="color:#c47a4a; font-weight:600;">${formatMoney(t)}</td>
      <td><button class="delete-btn" onclick="removeItem(${i})">Xóa</button></td>
    </tr>`;
  });

  document.getElementById("cart-body").innerHTML = html;

  const totalEl = document.getElementById("total-price");
  if (totalEl) totalEl.innerText = formatMoney(total);

  updateCartCount();
}

function changeQty(i, change) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[i].qty += change;
  if (cart[i].qty <= 0) cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

function removeItem(i) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

function openPopup() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (!cart.length) return alert("Giỏ hàng trống!");
  document.getElementById("popup").style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

function checkout() {
  alert("Thanh toán thành công! Cảm ơn bạn đã mua hàng tại HOMI 🎉");
  localStorage.removeItem("cart");
  location.reload();
}

function formatName(name) {
  const map = {
  };
  return map[name] || name;
}

loadCart();