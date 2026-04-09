/* =============================================
   FOODIFY – APP JAVASCRIPT
   Interactive Logic, Cart, Filters, Modals
   ============================================= */

// ========== DATA ==========
const restaurants = [
  {
    id: 1,
    name: "Biryani Bros",
    cuisine: "Biryani • Mughlai • North Indian",
    rating: 4.9,
    time: "22 min",
    price: "₹200 for two",
    emoji: "🍛",
    offer: "40% OFF up to ₹80",
    isVeg: false,
    category: "biryani",
    menu: [
      { name: "Chicken Biryani", desc: "Fragrant rice with tender chicken", price: 249, emoji: "🍛" },
      { name: "Mutton Biryani", desc: "Slow-cooked mutton with spices", price: 319, emoji: "🥘" },
      { name: "Paneer Biryani", desc: "Aromatic veg biryani", price: 199, emoji: "🍚" },
      { name: "Raita", desc: "Fresh cucumber mint raita", price: 49, emoji: "🥛" },
    ]
  },
  {
    id: 2,
    name: "Pizza Palace",
    cuisine: "Pizza • Italian • Fast Food",
    rating: 4.8,
    time: "18 min",
    price: "₹350 for two",
    emoji: "🍕",
    offer: "FREE delivery",
    isVeg: false,
    category: "pizza",
    menu: [
      { name: "Margherita", desc: "Classic tomato, mozzarella, basil", price: 199, emoji: "🍕" },
      { name: "Pepperoni", desc: "Loaded with pepperoni slices", price: 279, emoji: "🍕" },
      { name: "BBQ Chicken", desc: "Smoky BBQ with grilled chicken", price: 299, emoji: "🍕" },
      { name: "Garlic Bread", desc: "Buttery garlic toast", price: 89, emoji: "🥖" },
    ]
  },
  {
    id: 3,
    name: "Burger Barn",
    cuisine: "Burgers • Grills • Shakes",
    rating: 4.7,
    time: "20 min",
    price: "₹250 for two",
    emoji: "🍔",
    offer: "20% OFF",
    isVeg: false,
    category: "burger",
    menu: [
      { name: "Classic Cheeseburger", desc: "Beef patty, cheese, pickles", price: 179, emoji: "🍔" },
      { name: "Crispy Chicken", desc: "Fried chicken with slaw", price: 199, emoji: "🍗" },
      { name: "Veggie Supreme", desc: "Plant-based patty, fresh veggies", price: 159, emoji: "🥦" },
      { name: "Fries + Shake Combo", desc: "Golden fries + milkshake", price: 129, emoji: "🍟" },
    ]
  },
  {
    id: 4,
    name: "Dragon Noodles",
    cuisine: "Chinese • Thai • Pan-Asian",
    rating: 4.6,
    time: "25 min",
    price: "₹300 for two",
    emoji: "🍜",
    offer: "50% OFF first order",
    isVeg: false,
    category: "chinese",
    menu: [
      { name: "Hakka Noodles", desc: "Stir-fried noodles with veggies", price: 149, emoji: "🍜" },
      { name: "Dim Sum (6pcs)", desc: "Steamed dumplings", price: 169, emoji: "🥟" },
      { name: "Kung Pao Chicken", desc: "Spicy Chinese-style chicken", price: 229, emoji: "🍲" },
      { name: "Spring Rolls", desc: "Crispy veg spring rolls", price: 99, emoji: "🌯" },
    ]
  },
  {
    id: 5,
    name: "Desi Dhaba",
    cuisine: "Indian • Punjabi • Dal Makhani",
    rating: 4.8,
    time: "30 min",
    price: "₹180 for two",
    emoji: "🫓",
    offer: "Combo deals",
    isVeg: true,
    category: "indian",
    menu: [
      { name: "Dal Makhani", desc: "Creamy black lentil dal", price: 149, emoji: "🍲" },
      { name: "Butter Naan", desc: "Soft, buttered naan", price: 39, emoji: "🫓" },
      { name: "Paneer Butter Masala", desc: "Rich tomato-based curry", price: 179, emoji: "🍛" },
      { name: "Lassi", desc: "Sweet or salted mango lassi", price: 59, emoji: "🥛" },
    ]
  },
  {
    id: 6,
    name: "Sushi Sakura",
    cuisine: "Japanese • Sushi • Ramen",
    rating: 4.9,
    time: "35 min",
    price: "₹600 for two",
    emoji: "🍣",
    offer: "Chef Specials",
    isVeg: false,
    category: "sushi",
    menu: [
      { name: "Salmon Nigiri (4pcs)", desc: "Fresh Atlantic salmon", price: 349, emoji: "🍣" },
      { name: "Spicy Tuna Roll", desc: "Tuna, cucumber, sriracha mayo", price: 299, emoji: "🍱" },
      { name: "Ramen Bowl", desc: "Rich tonkotsu broth", price: 279, emoji: "🍜" },
      { name: "Edamame", desc: "Salted steamed soybeans", price: 99, emoji: "🫘" },
    ]
  },
  {
    id: 7,
    name: "Sweet Tooth",
    cuisine: "Desserts • Cakes • Ice Cream",
    rating: 4.7,
    time: "15 min",
    price: "₹150 for two",
    emoji: "🍰",
    offer: "Buy 2 Get 1",
    isVeg: true,
    category: "dessert",
    menu: [
      { name: "Chocolate Lava Cake", desc: "Warm molten chocolate center", price: 129, emoji: "🎂" },
      { name: "Cheesecake Slice", desc: "New York style cheesecake", price: 109, emoji: "🍰" },
      { name: "Brownie Sundae", desc: "Warm brownie with vanilla ice cream", price: 149, emoji: "🍫" },
      { name: "Fruit Tart", desc: "Fresh seasonal fruit tart", price: 99, emoji: "🥧" },
    ]
  },
  {
    id: 8,
    name: "Green Bowl",
    cuisine: "Healthy • Salads • Smoothies",
    rating: 4.6,
    time: "20 min",
    price: "₹280 for two",
    emoji: "🥗",
    offer: "Calorie-counted meals",
    isVeg: true,
    category: "healthy",
    menu: [
      { name: "Caesar Salad", desc: "Romaine, parmesan, croutons", price: 169, emoji: "🥗" },
      { name: "Acai Smoothie Bowl", desc: "Blended acai with fresh fruits", price: 199, emoji: "🫐" },
      { name: "Quinoa Bowl", desc: "Protein-rich quinoa, roasted veggies", price: 219, emoji: "🥙" },
      { name: "Green Detox Juice", desc: "Spinach, cucumber, ginger", price: 89, emoji: "🥤" },
    ]
  }
];

// ========== STATE ==========
let cart = [];
let currentFilter = "all";
let currentSort = "rating";
let cartOpen = false;

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', () => {
  renderRestaurants(restaurants);
  setupNavbar();
  updateCartBadge();
});

// ========== NAVBAR ==========
function setupNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  document.getElementById('cartBtn').addEventListener('click', toggleCart);

  // Search functionality
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (query === '') {
      renderRestaurants(restaurants);
      return;
    }
    const filtered = restaurants.filter(r =>
      r.name.toLowerCase().includes(query) ||
      r.cuisine.toLowerCase().includes(query) ||
      r.category.toLowerCase().includes(query)
    );
    renderRestaurants(filtered);
    scrollToSection('restaurants');
  });
}

// ========== RENDER RESTAURANTS ==========
function renderRestaurants(list) {
  const grid = document.getElementById('restaurantsGrid');
  if (list.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 0; color: var(--text-muted);">
        <div style="font-size:3rem;margin-bottom:12px;">🔍</div>
        <p style="font-size:1.1rem;font-weight:600;">No restaurants found</p>
        <p>Try a different search or category</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map(r => `
    <div class="restaurant-card" onclick="openRestaurant(${r.id})" id="rest-${r.id}">
      <div class="restaurant-img">
        ${r.emoji}
        <div class="restaurant-offer-badge">${r.offer}</div>
        ${r.isVeg ? '' : ''}
      </div>
      <div class="restaurant-info">
        <div class="restaurant-name">${r.name}</div>
        <div class="restaurant-cuisine">${r.cuisine}</div>
        <div class="restaurant-meta">
          <div class="rating ${r.rating >= 4.8 ? '' : 'yellow'}">
            ★ ${r.rating}
          </div>
          <div class="delivery-time">⏱ ${r.time}</div>
          <div class="price-range">${r.price}</div>
        </div>
      </div>
    </div>
  `).join('');
}

// ========== FILTER BY CATEGORY ==========
function filterCategory(cat) {
  currentFilter = cat;

  // Update chips UI
  document.querySelectorAll('.cat-chip').forEach(chip => chip.classList.remove('active'));
  event.target.classList.add('active');

  const filtered = cat === 'all' ? restaurants : restaurants.filter(r => r.category === cat);
  renderRestaurants(filtered);
  scrollToSection('restaurants');
}

// ========== SORT RESTAURANTS ==========
function sortRestaurants(key) {
  currentSort = key;

  // Update tab UI
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  event.target.classList.add('active');

  let list = [...restaurants];
  if (currentFilter !== 'all') {
    list = list.filter(r => r.category === currentFilter);
  }

  if (key === 'rating') {
    list.sort((a, b) => b.rating - a.rating);
  } else if (key === 'delivery') {
    list.sort((a, b) => parseInt(a.time) - parseInt(b.time));
  } else if (key === 'price') {
    list.sort((a, b) => parseInt(a.price.replace(/\D/g, '')) - parseInt(b.price.replace(/\D/g, '')));
  }

  renderRestaurants(list);
}

// ========== OPEN RESTAURANT MODAL ==========
function openRestaurant(id) {
  const r = restaurants.find(x => x.id === id);
  if (!r) return;

  const modal = document.getElementById('restaurantModal');
  const content = document.getElementById('modalContent');

  content.innerHTML = `
    <div class="modal-header-img">
      ${r.emoji}
      <button class="modal-close-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="modal-body">
      <div class="modal-restaurant-name">${r.name}</div>
      <div class="modal-meta">
        <span>★ ${r.rating} (2.3k reviews)</span>
        <span>⏱ ${r.time} delivery</span>
        <span>${r.price}</span>
        <span>${r.cuisine}</span>
      </div>
      <div class="modal-menu-title">🍽️ Popular Dishes</div>
      <div class="menu-grid">
        ${r.menu.map(item => `
          <div class="menu-item">
            <div class="menu-item-left">
              <span class="menu-emoji">${item.emoji}</span>
              <div>
                <div class="menu-item-name">${item.name}</div>
                <div class="menu-item-desc">${item.desc}</div>
              </div>
            </div>
            <div class="menu-item-right">
              <div class="menu-price">₹${item.price}</div>
              <button class="add-btn" onclick="addToCart('${r.name}', '${item.name}', ${item.price}, '${item.emoji}', event)">+ ADD</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('restaurantModal');
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

// Close modal on overlay click
document.getElementById('restaurantModal').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeModal();
});

// ========== CART LOGIC ==========
function addToCart(restaurant, name, price, emoji, event) {
  if (event) event.stopPropagation();

  const existing = cart.find(i => i.name === name && i.restaurant === restaurant);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ restaurant, name, price, emoji, qty: 1 });
  }

  updateCart();
  showToast(`${emoji} ${name} added to cart!`);
}

function removeFromCart(name) {
  const idx = cart.findIndex(i => i.name === name);
  if (idx === -1) return;
  if (cart[idx].qty > 1) {
    cart[idx].qty--;
  } else {
    cart.splice(idx, 1);
  }
  updateCart();
}

function updateCart() {
  updateCartBadge();
  renderCartItems();
}

function updateCartBadge() {
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  const badge = document.getElementById('cartBadge');
  badge.textContent = total;
  badge.style.display = total > 0 ? 'flex' : 'none';
}

function renderCartItems() {
  const itemsEl = document.getElementById('cartItems');
  const emptyEl = document.getElementById('cartEmpty');
  const footerEl = document.getElementById('cartFooter');
  const subtotalEl = document.getElementById('cartSubtotal');
  const totalEl = document.getElementById('cartTotal');

  if (cart.length === 0) {
    emptyEl.style.display = 'block';
    footerEl.style.display = 'none';
    itemsEl.innerHTML = '';
    itemsEl.appendChild(emptyEl);
    return;
  }

  emptyEl.style.display = 'none';
  footerEl.style.display = 'block';

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  subtotalEl.textContent = `₹${subtotal}`;
  totalEl.textContent = `₹${subtotal}`;

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-emoji">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${item.price * item.qty}</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="removeFromCart('${item.name}')">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="addToCart('${item.restaurant}', '${item.name}', ${item.price}, '${item.emoji}', null)">+</button>
      </div>
    </div>
  `).join('');
}

function toggleCart() {
  cartOpen = !cartOpen;
  const panel = document.getElementById('cartPanel');
  if (cartOpen) {
    panel.classList.add('open');
    document.body.style.overflow = 'hidden';
    renderCartItems();
  } else {
    panel.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function checkout() {
  showToast('🎉 Order placed! Your food is on the way!');
  cart = [];
  updateCart();
  toggleCart();
}

// ========== TOAST ==========
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ========== SCROLL UTILITY ==========
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    const offset = 80;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

// ========== KEYBOARD ==========
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    if (cartOpen) toggleCart();
  }
});

// ========== INTERSECTION OBSERVER (animations) ==========
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.why-card, .step-card, .testimonial-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
