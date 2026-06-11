function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ name, price, quantity: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Đã thêm vào giỏ hàng');
}

function loadCart() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let cartItemsDiv = document.getElementById('cart-items');
    let totalAmount = 0;

    cartItemsDiv.innerHTML = '';

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p>Giỏ hàng của bạn đang trống</p>';
    } else {
        cart.forEach((item, index) => {
            let itemTotal = item.price * item.quantity;
            totalAmount += itemTotal;

            cartItemsDiv.innerHTML += `
                <div class="cart-item">
                    <div class="cart-product">
                        <input type="checkbox" class="select-item" onclick="updateTotalAmount()">
                        <img src="https://static.nike.com/a/images/q_auto:eco/t_product_v1/f_auto/dpr_1.3/h_450,c_limit/a43a0292-b616-4d5c-9ee6-9a2bcc118db1/air-jordan-1-low-shoes-459b4T.png" alt="Product Image">
                        <div class="product-info">
                            <h2>${item.name}</h2>
                        </div>
                    </div>
                    <div class="cart-price">₫${item.price.toLocaleString()}</div>
                    <div class="cart-quantity">
                        <button onclick="updateQuantity(${index}, -1)">-</button>
                        <input type="number" value="${item.quantity}" readonly>
                        <button onclick="updateQuantity(${index}, 1)">+</button>
                    </div>
                    <div class="cart-total">₫${itemTotal.toLocaleString()}</div>
                    <div class="cart-actions">
                        <a href="#" onclick="removeItem(${index})">Xóa</a>
                    </div>
                </div>
            `;
        });
    }

    document.getElementById('total-amount').innerText = `₫${totalAmount.toLocaleString()}`;
}

function updateQuantity(index, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart[index].quantity += change;

    if (cart[index].quantity < 1) {
        cart[index].quantity = 1;
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
}

function toggleSelectAll(checkbox) {
    let checkboxes = document.querySelectorAll('.select-item');
    checkboxes.forEach(cb => cb.checked = checkbox.checked);
    updateTotalAmount();
}

function updateTotalAmount() {
    let totalAmount = 0;
    let checkboxes = document.querySelectorAll('.select-item');
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    checkboxes.forEach((cb, index) => {
        if (cb.checked) {
            totalAmount += cart[index].price * cart[index].quantity;
        }
    });

    document.getElementById('total-amount').innerText = `₫${totalAmount.toLocaleString()}`;
}

function removeSelectedItems() {
    let checkboxes = document.querySelectorAll('.select-item');
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    cart = cart.filter((item, index) => !checkboxes[index].checked);

    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
}

window.onload = loadCart;