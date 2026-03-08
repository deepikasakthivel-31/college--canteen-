// Global variables
let cart = [];
let currentUser = null;

// Check login status on page load
document.addEventListener('DOMContentLoaded', function() {
    checkLoginStatus();
    loadPopularItems();
    updateCartDisplay();
    setupEventListeners();
    
    // Load menu if on menu page
    if (window.location.pathname.includes('menu.html')) {
        loadMenuItems();
    }
    
    // Load order summary if on payment page
    if (window.location.pathname.includes('payment.html')) {
        loadOrderSummary();
    }
});

// Check if user is logged in
function checkLoginStatus() {
    const user = localStorage.getItem('currentUser');
    if (user) {
        currentUser = JSON.parse(user);
        updateNavForLoggedInUser();
    }
}

// Update navigation for logged in user
function updateNavForLoggedInUser() {
    const loginLink = document.getElementById('login-link');
    const registerLink = document.getElementById('register-link');
    const logoutLink = document.getElementById('logout-link');
    
    if (loginLink && registerLink && logoutLink) {
        loginLink.style.display = 'none';
        registerLink.style.display = 'none';
        logoutLink.style.display = 'block';
    }
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    window.location.href = 'index.html';
}

// Setup event listeners
function setupEventListeners() {
    // Hamburger menu
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('show');
        });
    }
    
    // Logout link
    const logoutLink = document.getElementById('logout-link');
    if (logoutLink) {
        logoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }
    
    // Cart icon
    const cartIcon = document.querySelector('.cart-icon');
    const cartSidebar = document.getElementById('cart-sidebar');
    const closeCart = document.querySelector('.close-cart');
    
    if (cartIcon && cartSidebar) {
        cartIcon.addEventListener('click', () => {
            cartSidebar.classList.add('open');
        });
    }
    
    if (closeCart && cartSidebar) {
        closeCart.addEventListener('click', () => {
            cartSidebar.classList.remove('open');
        });
    }
    
    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Register form
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    // Payment method selection
    const paymentMethods = document.querySelectorAll('input[name="payment-method"]');
    paymentMethods.forEach(method => {
        method.addEventListener('change', togglePaymentDetails);
    });
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        showNotification('Login successful!');
        setTimeout(() => {
            window.location.href = 'menu.html';
        }, 1500);
    } else {
        showNotification('Invalid email or password!', 'error');
    }
}

// Handle registration
function handleRegister(e) {
    e.preventDefault();
    
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        return;
    }
    
    const user = {
        firstname: document.getElementById('firstname').value,
        lastname: document.getElementById('lastname').value,
        email: document.getElementById('email').value,
        password: password,
        studentId: document.getElementById('student-id').value,
        phone: document.getElementById('phone').value
    };
    
    // Save to localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check if user already exists
    if (users.find(u => u.email === user.email)) {
        showNotification('Email already registered!', 'error');
        return;
    }
    
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
    
    showNotification('Registration successful! Please login.');
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1500);
}

// Load popular items on home page
function loadPopularItems() {
    const popularContainer = document.getElementById('popular-items');
    if (!popularContainer) return;
    
    // Sample popular items
    const popularItems = [
        { id: 1, name: 'Veg Burger', price: 45, image: 'assets/bargar.jpeg', category: 'Fast Food' },
        { id: 2, name: 'Masala Dosa', price: 50, image: 'assets/pexels-photo-5560763.jpeg', category: 'South Indian' },
        { id: 3, name: 'Cold Coffee', price: 30, image: 'assets/pexels-photo-312418.jpeg', category: 'Beverages' },
        { id: 4, name: 'French Fries', price: 40, image: 'assets/pexels-photo-1583884.jpeg', category: 'Snacks' }
    ];
    
    popularContainer.innerHTML = popularItems.map(item => `
        <div class="menu-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="menu-item-content">
                <h3>${item.name}</h3>
                <div class="category">${item.category}</div>
                <div class="price">₹${item.price}</div>
                <button class="add-to-cart" onclick="addToCart(${item.id}, '${item.name}', ${item.price})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Load menu items
function loadMenuItems() {
    const menuGrid = document.getElementById('menu-grid');
    if (!menuGrid) return;
    
    // Sample menu data (in real app, fetch from database)
    const menuItems = [
        { id: 1, name: 'Veg Burger', category: 'Fast Food', price: 45, description: 'Delicious veg patty with fresh veggies', image: 'assets/bargar.jpeg' },
        { id: 2, name: 'Chicken Burger', category: 'Fast Food', price: 65, description: 'Juicy chicken patty with cheese', image: 'assets/Screenshot 2026-03-08 091138.png' },
        { id: 3, name: 'Masala Dosa', category: 'South Indian', price: 50, description: 'Crispy dosa with potato filling', image: 'assets/pexels-photo-5560763.jpeg' },
        { id: 4, name: 'Cold Coffee', category: 'Beverages', price: 30, description: 'Refreshing cold coffee with icecream', image: 'assets/pexels-photo-312418.jpeg' },
        { id: 5, name: 'French Fries', category: 'Snacks', price: 40, description: 'Crispy golden fries', image: 'assets/pexels-photo-1583884.jpeg' },
        { id: 6, name: 'Idli Sambhar', category: 'South Indian', price: 35, description: 'Soft idlis with sambhar', image: 'assets/Screenshot 2026-03-08 085236.png' },
        { id: 7, name: 'Pasta', category: 'Fast Food', price: 55, description: 'Creamy white sauce pasta', image: 'assets/pexels-photo-1437267.jpeg' },
        { id: 8, name: 'Brownie', category: 'Desserts', price: 40, description: 'Chocolate brownie with icecream', image: 'assets/brownie-dessert-cake-sweet-45202.jpeg' }
    ];
    
    menuGrid.innerHTML = menuItems.map(item => `
        <div class="menu-item" data-category="${item.category.toLowerCase()}">
            <img src="${item.image}" alt="${item.name}">
            <div class="menu-item-content">
                <h3>${item.name}</h3>
                <div class="category">${item.category}</div>
                <div class="description">${item.description}</div>
                <div class="price">₹${item.price}</div>
                <button class="add-to-cart" onclick="addToCart(${item.id}, '${item.name}', ${item.price})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
    
    setupMenuFilters();
    setupSearch();
}

// Setup menu filters
function setupMenuFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter items
            const category = this.dataset.category;
            const items = document.querySelectorAll('.menu-item');
            
            items.forEach(item => {
                if (category === 'all' || item.dataset.category === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Setup search functionality
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const items = document.querySelectorAll('.menu-item');
        
        items.forEach(item => {
            const name = item.querySelector('h3').textContent.toLowerCase();
            const category = item.querySelector('.category').textContent.toLowerCase();
            
            if (name.includes(searchTerm) || category.includes(searchTerm)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
}

// Cart functions
function addToCart(id, name, price) {
    // Check if user is logged in
    if (!currentUser) {
        showNotification('Please login to add items to cart!', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
        return;
    }
    
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    showNotification(`${name} added to cart!`);
}

function updateCartDisplay() {
    const cartCount = document.querySelector('.cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.querySelector('.total-amount');
    
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
    
    if (cartItems) {
        cartItems.innerHTML = '';
        let total = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>₹${item.price} x ${item.quantity}</p>
                </div>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            
            cartItems.appendChild(cartItem);
        });
        
        if (cartTotal) {
            cartTotal.textContent = `₹${total.toFixed(2)}`;
        }
    }
}

function updateQuantity(id, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(id);
        return;
    }
    
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity = newQuantity;
        updateCartDisplay();
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartDisplay();
    showNotification('Item removed from cart');
}

function proceedToPayment() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    if (!currentUser) {
        showNotification('Please login to proceed!', 'error');
        window.location.href = 'login.html';
        return;
    }
    
    // Save cart to session storage for payment page
    sessionStorage.setItem('checkoutCart', JSON.stringify(cart));
    window.location.href = 'payment.html';
}

// Load order summary on payment page
function loadOrderSummary() {
    const orderItems = document.getElementById('order-items');
    if (!orderItems) return;
    
    // Get cart from session storage
    const checkoutCart = JSON.parse(sessionStorage.getItem('checkoutCart')) || [];
    
    if (checkoutCart.length === 0) {
        window.location.href = 'menu.html';
        return;
    }
    
    let subtotal = 0;
    orderItems.innerHTML = checkoutCart.map(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        return `
            <div class="order-item">
                <span>${item.name} x${item.quantity}</span>
                <span>₹${itemTotal}</span>
            </div>
        `;
    }).join('');
    
    const tax = subtotal * 0.05;
    const delivery = 20;
    const grandTotal = subtotal + tax + delivery;
    
    document.getElementById('subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('tax').textContent = tax.toFixed(2);
    document.getElementById('delivery').textContent = delivery.toFixed(2);
    document.getElementById('grand-total').textContent = grandTotal.toFixed(2);
}

// Toggle payment details based on selected method
function togglePaymentDetails() {
    const method = document.querySelector('input[name="payment-method"]:checked').value;
    const cardDetails = document.getElementById('card-details');
    const upiDetails = document.getElementById('upi-details');
    
    if (cardDetails && upiDetails) {
        cardDetails.style.display = method === 'card' ? 'block' : 'none';
        upiDetails.style.display = method === 'upi' ? 'block' : 'none';
    }
}

// Process payment
function processPayment() {
    // Validate form based on payment method
    const method = document.querySelector('input[name="payment-method"]:checked').value;
    
    // In real app, you would validate and process payment here
    
    // Show success modal
    const modal = document.getElementById('payment-modal');
    const orderId = 'ORD' + Date.now();
    document.getElementById('order-id').textContent = orderId;
    
    modal.classList.add('show');
    
    // Clear cart
    cart = [];
    sessionStorage.removeItem('checkoutCart');
    updateCartDisplay();
    
    // Close modal after 5 seconds
    setTimeout(() => {
        modal.classList.remove('show');
    }, 5000);
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.backgroundColor = type === 'success' ? '#27ae60' : '#e74c3c';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}