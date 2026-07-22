// ============================================
//    GRACE NAMBELA - 23133449
//  Week 9 & 10 Lab Combined
// Imports Product class from product.js
// ============================================

import { Product, calculateTotalWithTax } from './product.js';

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // WEEK 9 TASKS
  // ==========================================

  // ----- Task 1: Grab & Change -----
  const heading = document.querySelector('h1');
  if (heading) heading.textContent = 'Welcome, Grace Nambela!';

  const firstP = document.querySelector('p');
  if (firstP) {
    firstP.style.color = '#7b2d8b';
    firstP.style.fontWeight = '600';
  }

  // ----- Task 2: Click Counter -----
  const countBtn = document.querySelector('#countBtn');
  const countDisplay = document.querySelector('#countDisplay');
  let count = 0;
  if (countBtn && countDisplay) {
    countBtn.addEventListener('click', () => {
      count++;
      countDisplay.textContent = count;
    });
  }

  // ----- Task 3: Dark Mode Toggle -----
  const themeBtn = document.querySelector('#themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      themeBtn.textContent = document.body.classList.contains('dark-mode')
        ? '☀️ Light Mode'
        : '🌙 Dark Mode';
    });
  }

  // ----- Task 4 & 5: Course List with Search -----
  const allCourses = [
    'CS361 Web Programming',
    'CS353 Database Systems',
    'CS370 Software Engineering',
    'CS320 Data Communication',
    'MA320 Discrete Mathematics'
  ];
  let displayedCourses = [...allCourses];
  const courseList = document.querySelector('#courseList');
  const searchInput = document.querySelector('#searchInput');

  function renderCourses() {
    if (courseList) {
      courseList.innerHTML = displayedCourses.map(c => `<li>${c}</li>`).join('');
    }
  }
  renderCourses();

  if (searchInput) {
    searchInput.addEventListener('input', function() {
      const term = this.value.toLowerCase().trim();
      displayedCourses = term === ''
        ? [...allCourses]
        : allCourses.filter(c => c.toLowerCase().includes(term));
      renderCourses();
    });
  }

  const addBtn = document.querySelector('#addCourseBtn');
  let courseNum = 1;
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      const newCourse = `CS38${courseNum} New Course`;
      allCourses.push(newCourse);
      const term = searchInput ? searchInput.value.toLowerCase().trim() : '';
      if (term === '' || newCourse.toLowerCase().includes(term)) {
        displayedCourses.push(newCourse);
      }
      courseNum++;
      renderCourses();
    });
  }

  // ----- Task 6: Form Validation -----
  const form = document.querySelector('#signupForm');
  const nameInput = document.querySelector('#nameInput');
  const emailInput = document.querySelector('#emailInput');
  const formMsg = document.querySelector('#formMessage');

  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';

      if (formMsg) {
        formMsg.textContent = '';
        formMsg.style.color = '';
      }

      if (name === '') {
        if (formMsg) { formMsg.textContent = '❌ Name is required'; formMsg.style.color = 'red'; }
        if (nameInput) nameInput.focus();
        return;
      }
      if (name.length < 2) {
        if (formMsg) { formMsg.textContent = '❌ Name must be at least 2 characters'; formMsg.style.color = 'red'; }
        if (nameInput) nameInput.focus();
        return;
      }
      if (email === '') {
        if (formMsg) { formMsg.textContent = '❌ Email is required'; formMsg.style.color = 'red'; }
        if (emailInput) emailInput.focus();
        return;
      }
      if (!email.includes('@')) {
        if (formMsg) { formMsg.textContent = '❌ Please enter a valid email (must contain @)'; formMsg.style.color = 'red'; }
        if (emailInput) emailInput.focus();
        return;
      }
      const domain = email.split('@')[1];
      if (!domain || domain === '') {
        if (formMsg) { formMsg.textContent = '❌ Please enter a valid email domain'; formMsg.style.color = 'red'; }
        if (emailInput) emailInput.focus();
        return;
      }

      // all good
      if (formMsg) {
        formMsg.textContent = `✅ Sign up successful! Welcome, ${name}!`;
        formMsg.style.color = 'green';
      }
      console.log('Form submitted:', { name, email });
    });
  }

  // ==========================================
  // WEEK 10 TASKS
  // ==========================================

  // ----- Task 1 & 2: Fetch Users with Loading/Error States -----
  const loadUsersBtn = document.querySelector('#loadUsersBtn');
  const userList = document.querySelector('#userList');

  async function fetchUsers() {
    if (userList) {
      userList.innerHTML = `<p class="loading">⏳ Loading users...</p>`;
    }
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const users = await res.json();

      if (userList) {
        userList.innerHTML = users.map(u => `
          <div class="user-card">
            <h4>${u.name}</h4>
            <p>📧 ${u.email}</p>
            <p>🏢 ${u.company.name}</p>
          </div>
        `).join('');
      }
    } catch (err) {
      if (userList) {
        userList.innerHTML = `
          <div class="error-msg">
            ❌ Could not load users.<br>
            <span class="error-detail">${err.message}</span>
            <button onclick="location.reload()">🔄 Try Again</button>
          </div>
        `;
      }
    }
  }

  if (loadUsersBtn) loadUsersBtn.addEventListener('click', fetchUsers);

  // ----- Task 3, 5, 6: Products with Class, Persistent Cart, Combined -----
  const loadProductsBtn = document.querySelector('#loadProductsBtn');
  const productList = document.querySelector('#productList');
  const cartSummary = document.querySelector('#cartSummary');
  const feedbackEl = document.querySelector('#feedbackMessage');

  // Cart array
  let cart = [];

  // Load cart from localStorage
  function loadCart() {
    const saved = localStorage.getItem('shoppingCart');
    if (saved) {
      try { cart = JSON.parse(saved); } catch { cart = []; }
    }
    renderCart();
  }

  // Save cart to localStorage
  function saveCart() {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
  }

  // Global functions for onclick in HTML
  window.addToCart = function(productIndex) {
    const product = window.fetchedProducts[productIndex];
    if (!product) return;
    const existing = cart.find(item => item.name === product.name);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        name: product.name,
        price: product.price,
        quantity: 1
      });
    }
    saveCart();
    renderCart();
    showFeedback(`✅ ${product.name} added to cart!`);
  };

  window.removeFromCart = function(index) {
    const removed = cart[index];
    cart.splice(index, 1);
    saveCart();
    renderCart();
    showFeedback(`🗑️ ${removed.name} removed`);
  };

  window.clearCart = function() {
    if (confirm('Clear your cart?')) {
      cart = [];
      saveCart();
      renderCart();
      showFeedback('Cart cleared');
    }
  };

  // Render the cart summary
  function renderCart() {
    if (!cartSummary) return;
    if (cart.length === 0) {
      cartSummary.innerHTML = `<p class="empty-cart">🛒 Your cart is empty</p>`;
      return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalWithTax = total * 1.16;
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    cartSummary.innerHTML = `
      <h4>🛒 Shopping Cart (${itemCount} items)</h4>
      ${cart.map((item, idx) => `
        <div class="cart-item">
          <span><strong>${item.name}</strong> x${item.quantity}</span>
          <span>K${(item.price * item.quantity).toFixed(2)}</span>
          <button onclick="window.removeFromCart(${idx})">✕</button>
        </div>
      `).join('')}
      <div class="cart-totals">
        <div>Subtotal: K${total.toFixed(2)}</div>
        <div>Tax (16%): K${(total * 0.16).toFixed(2)}</div>
        <div class="grand-total">Total: K${totalWithTax.toFixed(2)}</div>
      </div>
      <button onclick="window.clearCart()" class="clear-btn">🗑️ Clear Cart</button>
    `;
  }

  // Fetch products from the FakeStore API
  async function fetchProducts() {
    if (productList) {
      productList.innerHTML = `<p class="loading">⏳ Loading products...</p>`;
    }
    try {
      const res = await fetch('https://fakestoreapi.com/products');
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();

      // Map to Product class instances
      const products = data.map(item => new Product(item.title, item.price));
      window.fetchedProducts = products; // store globally for addToCart

      if (productList) {
        productList.innerHTML = products.map((product, index) => `
          <div class="product-card">
            <h4>${product.name}</h4>
            <p class="price">${product.formattedPrice()}</p>
            <p class="tax-price">with 16% tax: ${product.formattedTaxPrice()}</p>
            <button onclick="window.addToCart(${index})">🛒 Add to Cart</button>
          </div>
        `).join('');
      }
    } catch (err) {
      if (productList) {
        productList.innerHTML = `
          <div class="error-msg">
            ❌ Could not load products.<br>
            <span class="error-detail">${err.message}</span>
            <button onclick="location.reload()">🔄 Try Again</button>
          </div>
        `;
      }
    }
  }

  if (loadProductsBtn) loadProductsBtn.addEventListener('click', fetchProducts);

  // Feedback toast helper
  function showFeedback(msg) {
    if (feedbackEl) {
      feedbackEl.textContent = msg;
      feedbackEl.style.opacity = 1;
      clearTimeout(feedbackEl._timeout);
      feedbackEl._timeout = setTimeout(() => {
        feedbackEl.style.opacity = 0;
      }, 2000);
    }
  }

  // ----- Initialise cart on page load -----
  loadCart();

  console.log('✅ Week 9 & 10 Lab ready!');
});