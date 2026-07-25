/* ==========================================================================
   SAVORIA KITCHEN - APPLICATION LOGIC & STATE ENGINE
   ========================================================================== */

const DISHES_DATABASE = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "pizza",
    diet: "veg",
    price: 299,
    rating: 4.8,
    reviewsCount: 340,
    bestseller: true,
    image: "assets/images/margherita_pizza.png",
    description: "Classic woodfired Italian pizza topped with fresh mozzarella, crushed San Marzano tomato sauce & basil leaves.",
    ingredients: ["Mozzarella Cheese", "Fresh Basil", "San Marzano Tomato Sauce", "Extra Virgin Olive Oil"]
  },
  {
    id: 2,
    name: "Paneer Tikka Pizza",
    category: "pizza",
    diet: "veg",
    price: 399,
    rating: 4.9,
    reviewsCount: 512,
    bestseller: true,
    image: "assets/images/paneer_tikka_pizza.png",
    description: "Spiced tandoori paneer cubes, crunchy bell peppers, red onions, mint mayo drizzle and stretchy mozzarella.",
    ingredients: ["Tandoori Paneer", "Capsicum", "Onions", "Mint Mayo", "Mozzarella"]
  },
  {
    id: 3,
    name: "Gourmet Veg Burger",
    category: "burger",
    diet: "veg",
    price: 199,
    rating: 4.7,
    reviewsCount: 215,
    bestseller: false,
    image: "assets/images/gourmet_burger.png",
    description: "Crispy herb potato patty, melted cheddar slice, farm lettuce, tomato, gherkins & house special thousand island sauce.",
    ingredients: ["Herb Potato Patty", "Cheddar Cheese", "Lettuce", "Tomatoes", "Special Sauce"]
  },
  {
    id: 4,
    name: "Crispy Chicken Burger",
    category: "burger",
    diet: "non-veg",
    price: 249,
    rating: 4.8,
    reviewsCount: 420,
    bestseller: true,
    image: "assets/images/gourmet_burger.png",
    description: "Juicy buttermilk fried chicken fillet, double melted cheddar, spicy jalapenos & smoky BBQ mayo on brioche bun.",
    ingredients: ["Crispy Chicken Fillet", "Smoky BBQ Mayo", "Jalapenos", "Cheddar Cheese"]
  },
  {
    id: 5,
    name: "White Sauce Creamy Pasta",
    category: "pasta",
    diet: "veg",
    price: 329,
    rating: 4.8,
    reviewsCount: 180,
    bestseller: false,
    image: "assets/images/white_sauce_pasta.png",
    description: "Al dente penne cooked in rich creamy parmesan garlic sauce with sautéed mushrooms, broccoli & chili flakes.",
    ingredients: ["Penne Pasta", "Heavy Cream", "Parmesan Cheese", "Button Mushrooms", "Garlic"]
  },
  {
    id: 6,
    name: "Royal Butter Chicken",
    category: "indian",
    diet: "non-veg",
    price: 429,
    rating: 4.9,
    reviewsCount: 890,
    bestseller: true,
    image: "assets/images/butter_chicken.png",
    description: "Succulent tandoori chicken pieces simmered in rich buttery tomato & cashew gravy, finished with fresh cream.",
    ingredients: ["Tandoori Chicken", "Cashew Gravy", "Butter", "Kasuri Methi", "Fresh Cream"]
  },
  {
    id: 7,
    name: "Hyderabadi Chicken Biryani",
    category: "indian",
    diet: "non-veg",
    price: 349,
    rating: 4.9,
    reviewsCount: 740,
    bestseller: true,
    image: "assets/images/chicken_biryani.png",
    description: "Long-grain aromatic basmati rice dum cooked with spiced marinated chicken, saffron & caramelised onions.",
    ingredients: ["Basmati Rice", "Chicken", "Saffron", "Fried Onions", "Whole Spices"]
  },
  {
    id: 8,
    name: "Paneer Butter Masala",
    category: "indian",
    diet: "veg",
    price: 289,
    rating: 4.7,
    reviewsCount: 310,
    bestseller: false,
    image: "assets/images/butter_chicken.png",
    description: "Fresh cottage cheese cubes folded into a fragrant tomato, onion & cashew nut gravy with butter.",
    ingredients: ["Fresh Paneer", "Tomato Puree", "Butter", "Garam Masala"]
  },
  {
    id: 9,
    name: "Signature Cold Coffee",
    category: "drinks",
    diet: "veg",
    price: 149,
    rating: 4.8,
    reviewsCount: 290,
    bestseller: false,
    image: "assets/images/cold_coffee.png",
    description: "Thick espresso blend whipped with chilled whole milk, vanilla ice cream scoop & dark chocolate drizzle.",
    ingredients: ["Espresso Coffee", "Chilled Milk", "Vanilla Ice Cream", "Chocolate Sauce"]
  },
  {
    id: 10,
    name: "Belgian Chocolate Shake",
    category: "drinks",
    diet: "veg",
    price: 199,
    rating: 4.9,
    reviewsCount: 410,
    bestseller: true,
    image: "assets/images/cold_coffee.png",
    description: "Indulgent rich shake made with imported Belgian dark cocoa, whipped cream & chocolate chip shavings.",
    ingredients: ["Belgian Dark Cocoa", "Whole Milk", "Whipped Cream", "Choco Chips"]
  },
  {
    id: 11,
    name: "Fresh Mango Smoothie",
    category: "drinks",
    diet: "veg",
    price: 179,
    rating: 4.8,
    reviewsCount: 230,
    bestseller: true,
    image: "assets/images/mango_smoothie.png",
    description: "Refreshing Alphonso mango pulp blended with Greek yogurt, honey & fresh mint leaves.",
    ingredients: ["Alphonso Mango", "Greek Yogurt", "Organic Honey", "Mint Leaves"]
  },
  {
    id: 12,
    name: "Steamed Veg Momos (8 Pcs)",
    category: "chinese",
    diet: "veg",
    price: 159,
    rating: 4.7,
    reviewsCount: 380,
    bestseller: false,
    image: "assets/images/veg_momos.png",
    description: "Traditional Himalayan dumplings stuffed with finely chopped cabbage, carrots, spring onions & spicy fiery red chutney.",
    ingredients: ["Minced Vegetables", "Spring Onion", "Fiery Red Chili Chutney"]
  }
];

const CATEGORIES_DATA = [
  { id: "pizza", name: "Pizza", icon: "🍕" },
  { id: "burger", name: "Burgers", icon: "🍔" },
  { id: "pasta", name: "Pasta", icon: "🍝" },
  { id: "indian", name: "Indian", icon: "🍛" },
  { id: "drinks", name: "Drinks", icon: "🥤" },
  { id: "dessert", name: "Desserts", icon: "🍰" },
  { id: "chinese", name: "Momos", icon: "🥟" },
  { id: "wraps", name: "Wraps", icon: "🌮" },
  { id: "chicken", name: "Chicken", icon: "🍗" }
];

const REVIEWS_DATA = [
  {
    quote: "The woodfired Margherita pizza and Butter Chicken were unbelievable! Delivery was super fast (20 mins), hot, and impeccably packaged. Savoria is now our top weekend dining spot!",
    name: "Priya Sharma",
    location: "Bandra, Mumbai",
    rating: 5,
    avatar: "assets/images/hero_chef.png"
  },
  {
    quote: "Exceptional quality & fine dining presentation right at home. The Paneer Tikka pizza has the most authentic smoky flavor. Highly recommend the SAVE25 discount code!",
    name: "Rohan Mehta",
    location: "Connaught Place, Delhi",
    rating: 5,
    avatar: "assets/images/margherita_pizza.png"
  },
  {
    quote: "White sauce pasta, Belgian Chocolate shake & Hyderabadi Biryani are pure perfection. The mobile website ordering experience feels smoother than any major food delivery app!",
    name: "Ananya Roy",
    location: "Indiranagar, Bengaluru",
    rating: 5,
    avatar: "assets/images/white_sauce_pasta.png"
  }
];

const GALLERY_DATA = [
  { img: "assets/images/margherita_pizza.png", title: "Woodfired Pizza" },
  { img: "assets/images/butter_chicken.png", title: "Royal Butter Chicken" },
  { img: "assets/images/gourmet_burger.png", title: "Gourmet Chicken Burger" },
  { img: "assets/images/white_sauce_pasta.png", title: "White Sauce Creamy Pasta" },
  { img: "assets/images/chicken_biryani.png", title: "Hyderabadi Chicken Biryani" },
  { img: "assets/images/mango_smoothie.png", title: "Fresh Mango Smoothie" }
];

/* ==========================================================================
   STATE CONTROLLER
   ========================================================================== */

class AppState {
  constructor() {
    this.cart = JSON.parse(localStorage.getItem('savoria_cart')) || [];
    this.wishlist = JSON.parse(localStorage.getItem('savoria_wishlist')) || [];
    this.activeCategory = 'all';
    this.activeDiet = 'all';
    this.appliedCoupon = null;
    this.darkTheme = localStorage.getItem('savoria_theme') === 'dark';
    
    this.init();
  }

  init() {
    if (this.darkTheme) {
      document.body.classList.add('dark-theme');
    }
    this.renderCategories();
    this.renderDishes();
    this.updateCartUI();
    this.updateWishlistUI();
    this.initReviewsSlider();
    this.initGallery();
    this.setupEventListeners();
  }

  // --- Theme Toggle ---
  toggleTheme() {
    this.darkTheme = !this.darkTheme;
    document.body.classList.toggle('dark-theme', this.darkTheme);
    localStorage.setItem('savoria_theme', this.darkTheme ? 'dark' : 'light');
    this.showToast(this.darkTheme ? "Espresso Dark Roast Mode 🌙" : "Soft Cream Light Mode ☀️");
  }

  // --- Render Categories Horizontal Scroll ---
  renderCategories() {
    const container = document.getElementById('categoryContainer');
    if (!container) return;

    let html = `
      <div class="category-card ${this.activeCategory === 'all' ? 'active' : ''}" data-cat="all">
        <div class="category-icon-wrapper">✨</div>
        <span class="category-name">All Items</span>
      </div>
    `;

    CATEGORIES_DATA.forEach(cat => {
      html += `
        <div class="category-card ${this.activeCategory === cat.id ? 'active' : ''}" data-cat="${cat.id}">
          <div class="category-icon-wrapper">${cat.icon}</div>
          <span class="category-name">${cat.name}</span>
        </div>
      `;
    });

    container.innerHTML = html;

    // Attach click listeners
    container.querySelectorAll('.category-card').forEach(card => {
      card.addEventListener('click', () => {
        const cat = card.dataset.cat;
        this.activeCategory = cat;
        this.renderCategories();
        this.renderDishes();
        
        // Synchronize chip filters
        document.querySelectorAll('.chip-btn').forEach(chip => {
          chip.classList.toggle('active', chip.dataset.cat === cat);
        });
      });
    });
  }

  // --- Render Product Grid ---
  renderDishes() {
    const grid = document.getElementById('dishesGrid');
    if (!grid) return;

    let filtered = DISHES_DATABASE.filter(dish => {
      const matchCat = this.activeCategory === 'all' || dish.category === this.activeCategory;
      const matchDiet = this.activeDiet === 'all' || dish.diet === this.activeDiet;
      return matchCat && matchDiet;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
          <div style="font-size: 3rem; margin-bottom: 12px;">🍕</div>
          <h3>No dishes found for this filter</h3>
          <p style="font-size: 0.9rem;">Try selecting a different category or dietary preference.</p>
        </div>
      `;
      return;
    }

    let html = '';
    filtered.forEach(dish => {
      const isWishlisted = this.wishlist.includes(dish.id);
      const cartItem = this.cart.find(item => item.id === dish.id);
      const inCartQty = cartItem ? cartItem.qty : 0;

      html += `
        <div class="dish-card">
          ${dish.bestseller ? '<span class="bestseller-badge">Best Seller</span>' : ''}
          <div class="dish-media">
            <img src="${dish.image}" alt="${dish.name}" loading="lazy">
            <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="app.toggleWishlist(${dish.id})">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWishlisted ? '#E53935' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.78-8.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
          </div>

          <div class="dish-content">
            <div class="dish-header-meta">
              <span class="diet-icon ${dish.diet}"></span>
              <span class="rating-badge">★ ${dish.rating}</span>
            </div>

            <h3 class="dish-title">${dish.name}</h3>
            <p class="dish-desc">${dish.description}</p>

            <div class="dish-footer">
              <span class="dish-price">₹${dish.price}</span>
              <div class="dish-actions">
                <button class="btn-secondary" style="padding: 5px 10px; font-size: 0.78rem; border-radius: var(--radius-pill);" onclick="app.openDishQuickView(${dish.id})">Details</button>
                
                ${inCartQty > 0 ? `
                  <div class="qty-control-inline">
                    <button onclick="app.addToCart(${dish.id}, -1)">-</button>
                    <span>${inCartQty}</span>
                    <button onclick="app.addToCart(${dish.id}, 1)">+</button>
                  </div>
                ` : `
                  <button class="add-cart-btn" onclick="app.addToCart(${dish.id}, 1)">Add +</button>
                `}
              </div>
            </div>
          </div>
        </div>
      `;
    });

    grid.innerHTML = html;
  }

  // --- Cart Management ---
  addToCart(dishId, delta = 1) {
    const dish = DISHES_DATABASE.find(d => d.id === dishId);
    if (!dish) return;

    let cartItem = this.cart.find(item => item.id === dishId);

    if (cartItem) {
      cartItem.qty += delta;
      if (cartItem.qty <= 0) {
        this.cart = this.cart.filter(item => item.id !== dishId);
      }
    } else if (delta > 0) {
      this.cart.push({ id: dishId, qty: delta, dish });
    }

    this.saveCart();
    this.renderDishes();
    this.updateCartUI();

    if (delta > 0) {
      this.showToast(`${dish.name} added to basket! 🍕`);
    }
  }

  saveCart() {
    localStorage.setItem('savoria_cart', JSON.stringify(this.cart));
  }

  updateCartUI() {
    const totalCount = this.cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = this.cart.reduce((sum, item) => sum + (item.dish.price * item.qty), 0);

    // Update Header Pill
    const headerCount = document.getElementById('cartHeaderCount');
    const headerPrice = document.getElementById('cartHeaderPrice');
    if (headerCount && headerPrice) {
      headerCount.textContent = `${totalCount} ${totalCount === 1 ? 'Item' : 'Items'}`;
      headerPrice.textContent = `• ₹${subtotal}`;
    }

    // Mobile Badges
    const mobileBadge = document.getElementById('cartMobileBadge');
    if (mobileBadge) mobileBadge.textContent = totalCount;

    const mobileHeaderBadge = document.getElementById('cartHeaderMobileBadge');
    if (mobileHeaderBadge) mobileHeaderBadge.textContent = totalCount;

    // Render Cart Drawer List
    const cartList = document.getElementById('cartItemsList');
    if (cartList) {
      if (this.cart.length === 0) {
        cartList.innerHTML = `
          <div style="text-align: center; padding: 40px 10px; color: var(--text-muted);">
            <div style="font-size: 3.5rem; margin-bottom: 12px;">🛒</div>
            <h4>Your Basket is Empty</h4>
            <p style="font-size: 0.88rem; margin-top: 6px;">Add delicious dishes from our menu to start your order.</p>
          </div>
        `;
      } else {
        let html = '';
        this.cart.forEach(item => {
          html += `
            <div class="cart-item">
              <img src="${item.dish.image}" alt="${item.dish.name}" class="cart-item-img">
              <div class="cart-item-info">
                <div class="cart-item-title">${item.dish.name}</div>
                <div class="cart-item-price">₹${item.dish.price} × ${item.qty} = ₹${item.dish.price * item.qty}</div>
              </div>
              <div class="qty-control-inline">
                <button onclick="app.addToCart(${item.id}, -1)">-</button>
                <span>${item.qty}</span>
                <button onclick="app.addToCart(${item.id}, 1)">+</button>
              </div>
            </div>
          `;
        });
        cartList.innerHTML = html;
      }
    }

    // Bill Calculations
    let discount = 0;
    if (this.appliedCoupon === 'SAVE25') {
      discount = Math.round(subtotal * 0.25);
    }

    const delivery = subtotal > 499 || subtotal === 0 ? 0 : 40;
    const tax = Math.round((subtotal - discount) * 0.05);
    const finalTotal = Math.max(0, subtotal - discount + delivery + tax);

    document.getElementById('billSubtotal').textContent = `₹${subtotal}`;
    document.getElementById('billDiscount').textContent = `-₹${discount}`;
    document.getElementById('billDelivery').textContent = delivery === 0 ? 'FREE' : `₹${delivery}`;
    document.getElementById('billTax').textContent = `₹${tax}`;
    document.getElementById('billTotal').textContent = `₹${finalTotal}`;
    document.getElementById('checkoutPayAmount').textContent = `₹${finalTotal}`;
  }

  applyCoupon(code) {
    if (code.toUpperCase() === 'SAVE25') {
      this.appliedCoupon = 'SAVE25';
      this.showToast('Coupon SAVE25 applied! 25% OFF 🎉');
    } else {
      this.appliedCoupon = null;
      this.showToast('Invalid Coupon Code');
    }
    this.updateCartUI();
  }

  // --- Wishlist Management ---
  toggleWishlist(dishId) {
    const idx = this.wishlist.indexOf(dishId);
    if (idx > -1) {
      this.wishlist.splice(idx, 1);
      this.showToast('Removed from Wishlist');
    } else {
      this.wishlist.push(dishId);
      this.showToast('Saved to Wishlist ❤️');
    }
    localStorage.setItem('savoria_wishlist', JSON.stringify(this.wishlist));
    this.renderDishes();
    this.updateWishlistUI();
  }

  updateWishlistUI() {
    const count = this.wishlist.length;
    document.getElementById('wishlistCount').textContent = count;
    document.getElementById('wishlistMobileBadge').textContent = count;

    const wishlistList = document.getElementById('wishlistItemsList');
    if (wishlistList) {
      if (this.wishlist.length === 0) {
        wishlistList.innerHTML = `
          <div style="text-align: center; padding: 40px 10px; color: var(--text-muted);">
            <div style="font-size: 3rem; margin-bottom: 12px;">❤️</div>
            <h4>No Wishlist Items</h4>
            <p style="font-size: 0.88rem; margin-top: 6px;">Tap the heart icon on dish cards to save your favorite meals.</p>
          </div>
        `;
      } else {
        let html = '';
        this.wishlist.forEach(id => {
          const dish = DISHES_DATABASE.find(d => d.id === id);
          if (dish) {
            html += `
              <div class="cart-item">
                <img src="${dish.image}" alt="${dish.name}" class="cart-item-img">
                <div class="cart-item-info">
                  <div class="cart-item-title">${dish.name}</div>
                  <div class="cart-item-price">₹${dish.price}</div>
                </div>
                <button class="btn btn-primary" style="padding: 6px 14px; font-size: 0.8rem;" onclick="app.addToCart(${dish.id}, 1); app.toggleWishlist(${dish.id});">Move to Cart</button>
              </div>
            `;
          }
        });
        wishlistList.innerHTML = html;
      }
    }
  }

  // --- Dish Quick View Modal ---
  openDishQuickView(dishId) {
    const dish = DISHES_DATABASE.find(d => d.id === dishId);
    if (!dish) return;

    const modalContent = document.getElementById('dishModalContent');
    modalContent.innerHTML = `
      <img src="${dish.image}" alt="${dish.name}" style="width: 100%; height: 220px; object-fit: cover; border-radius: var(--radius-md); margin-bottom: 16px;">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
        <span class="diet-icon ${dish.diet}"></span>
        <span class="rating-badge">★ ${dish.rating} (${dish.reviewsCount}+ Reviews)</span>
      </div>
      <h3 style="font-family: var(--font-heading); font-size: 1.5rem; color: var(--heading-brown); margin-bottom: 6px;">${dish.name}</h3>
      <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 16px;">${dish.description}</p>
      
      <div style="margin-bottom: 16px;">
        <h4 style="font-size: 0.88rem; font-weight: 700; color: var(--heading-brown); margin-bottom: 6px;">Fresh Ingredients:</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 6px;">
          ${dish.ingredients.map(ing => `<span style="background: var(--bg-card-subtle); padding: 4px 12px; border-radius: var(--radius-pill); font-size: 0.78rem; font-weight: 500;">${ing}</span>`).join('')}
        </div>
      </div>

      <div style="display: flex; align-items: center; justify-content: space-between; padding-top: 16px; border-top: 1px dashed var(--border-light);">
        <span style="font-size: 1.4rem; font-weight: 800; color: var(--heading-brown);">₹${dish.price}</span>
        <button class="btn btn-primary" onclick="app.addToCart(${dish.id}, 1); app.closeDishModal();">Add to Cart 🛒</button>
      </div>
    `;

    document.getElementById('dishModalBackdrop').classList.add('active');
  }

  closeDishModal() {
    document.getElementById('dishModalBackdrop').classList.remove('active');
  }

  // --- Live Search ---
  openSearchModal() {
    document.getElementById('searchBackdrop').classList.add('active');
    document.getElementById('searchInput').focus();
  }

  closeSearchModal() {
    document.getElementById('searchBackdrop').classList.remove('active');
  }

  handleSearch(query) {
    const resultsContainer = document.getElementById('searchResultsList');
    if (!query.trim()) {
      resultsContainer.innerHTML = '<p style="color: var(--text-muted); text-align: center;">Start typing to find pizzas, burgers, biryani, or coffee...</p>';
      return;
    }

    const matches = DISHES_DATABASE.filter(d => 
      d.name.toLowerCase().includes(query.toLowerCase()) || 
      d.category.toLowerCase().includes(query.toLowerCase()) ||
      d.description.toLowerCase().includes(query.toLowerCase())
    );

    if (matches.length === 0) {
      resultsContainer.innerHTML = '<p style="color: var(--text-muted); text-align: center;">No matching dishes found.</p>';
      return;
    }

    let html = '';
    matches.forEach(dish => {
      html += `
        <div class="cart-item" style="cursor: pointer;" onclick="app.closeSearchModal(); app.openDishQuickView(${dish.id});">
          <img src="${dish.image}" alt="${dish.name}" class="cart-item-img">
          <div class="cart-item-info">
            <div class="cart-item-title">${dish.name}</div>
            <div class="cart-item-price">₹${dish.price} • ★ ${dish.rating}</div>
          </div>
          <button class="btn btn-secondary" style="padding: 6px 12px; font-size: 0.8rem;">View</button>
        </div>
      `;
    });
    resultsContainer.innerHTML = html;
  }

  // --- Checkout Simulation ---
  openCheckoutModal() {
    if (this.cart.length === 0) {
      this.showToast('Add items to basket before checking out!');
      return;
    }
    document.getElementById('cartBackdrop').classList.remove('active');
    document.getElementById('checkoutFormStep').style.display = 'block';
    document.getElementById('checkoutSuccessStep').style.display = 'none';
    document.getElementById('checkoutModalBackdrop').classList.add('active');
  }

  closeCheckoutModal() {
    document.getElementById('checkoutModalBackdrop').classList.remove('active');
  }

  submitOrder(e) {
    e.preventDefault();
    document.getElementById('checkoutFormStep').style.display = 'none';
    document.getElementById('checkoutSuccessStep').style.display = 'block';
    this.cart = [];
    this.saveCart();
    this.updateCartUI();
    this.renderDishes();
    this.showToast('Order confirmed! Chef is preparing your food 👨‍🍳');
  }

  // --- Reviews Slider ---
  initReviewsSlider() {
    const track = document.getElementById('reviewsTrack');
    const dotsContainer = document.getElementById('sliderDots');
    if (!track || !dotsContainer) return;

    let trackHtml = '';
    let dotsHtml = '';

    REVIEWS_DATA.forEach((rev, index) => {
      trackHtml += `
        <div class="review-slide">
          <div class="review-quote">"${rev.quote}"</div>
          <div class="reviewer-meta">
            <img src="${rev.avatar}" alt="${rev.name}" class="reviewer-avatar">
            <div class="reviewer-info">
              <h4>${rev.name}</h4>
              <p>${rev.location} • ★★★★★</p>
            </div>
          </div>
        </div>
      `;
      dotsHtml += `<div class="dot ${index === 0 ? 'active' : ''}" onclick="app.setReviewSlide(${index})"></div>`;
    });

    track.innerHTML = trackHtml;
    dotsContainer.innerHTML = dotsHtml;
  }

  setReviewSlide(index) {
    const track = document.getElementById('reviewsTrack');
    if (!track) return;
    track.style.transform = `translateX(-${index * 100}%)`;

    document.querySelectorAll('.dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  }

  // --- Gallery ---
  initGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;

    let html = '';
    GALLERY_DATA.forEach(item => {
      html += `
        <div class="gallery-item" onclick="app.openLightbox('${item.img}')">
          <img src="${item.img}" alt="${item.title}">
          <div class="gallery-overlay">🔍</div>
        </div>
      `;
    });
    grid.innerHTML = html;
  }

  openLightbox(src) {
    document.getElementById('lightboxImg').src = src;
    document.getElementById('lightboxBackdrop').classList.add('active');
  }

  closeLightbox() {
    document.getElementById('lightboxBackdrop').classList.remove('active');
  }

  // --- Toast Manager ---
  showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>✨</span> <span>${message}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }

  // --- Login Modal ---
  openLoginModal() {
    document.getElementById('loginBackdrop').classList.add('active');
  }

  closeLoginModal() {
    document.getElementById('loginBackdrop').classList.remove('active');
  }

  // --- Event Listeners Attachment ---
  setupEventListeners() {
    // Theme Toggle Button
    document.getElementById('themeToggleBtn')?.addEventListener('click', () => this.toggleTheme());

    // Cart Controls
    document.getElementById('cartHeaderBtn')?.addEventListener('click', () => {
      document.getElementById('cartBackdrop').classList.add('active');
      document.getElementById('cartDrawer').classList.add('active');
    });
    document.getElementById('cartHeaderMobileBtn')?.addEventListener('click', () => {
      document.getElementById('cartBackdrop').classList.add('active');
      document.getElementById('cartDrawer').classList.add('active');
    });
    document.getElementById('cartMobileBtn')?.addEventListener('click', () => {
      document.getElementById('cartBackdrop').classList.add('active');
      document.getElementById('cartDrawer').classList.add('active');
    });
    document.getElementById('closeCartBtn')?.addEventListener('click', () => {
      document.getElementById('cartBackdrop').classList.remove('active');
      document.getElementById('cartDrawer').classList.remove('active');
    });
    document.getElementById('cartBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'cartBackdrop') {
        document.getElementById('cartBackdrop').classList.remove('active');
        document.getElementById('cartDrawer').classList.remove('active');
      }
    });

    // Wishlist Controls
    document.getElementById('wishlistHeaderBtn')?.addEventListener('click', () => {
      document.getElementById('wishlistBackdrop').classList.add('active');
      document.getElementById('wishlistDrawer').classList.add('active');
    });
    document.getElementById('wishlistMobileBtn')?.addEventListener('click', () => {
      document.getElementById('wishlistBackdrop').classList.add('active');
      document.getElementById('wishlistDrawer').classList.add('active');
    });
    document.getElementById('closeWishlistBtn')?.addEventListener('click', () => {
      document.getElementById('wishlistBackdrop').classList.remove('active');
      document.getElementById('wishlistDrawer').classList.remove('active');
    });
    document.getElementById('wishlistBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'wishlistBackdrop') {
        document.getElementById('wishlistBackdrop').classList.remove('active');
        document.getElementById('wishlistDrawer').classList.remove('active');
      }
    });

    // Coupon Apply Button
    document.getElementById('applyCouponBtn')?.addEventListener('click', () => {
      const code = document.getElementById('couponInput').value;
      this.applyCoupon(code);
    });

    // Copy Coupon Code Button
    document.getElementById('copyCouponBtn')?.addEventListener('click', () => {
      navigator.clipboard.writeText('SAVE25');
      this.showToast('Coupon SAVE25 copied to clipboard! 📋');
    });

    // Checkout Triggers
    document.getElementById('checkoutBtn')?.addEventListener('click', () => this.openCheckoutModal());
    document.getElementById('closeCheckoutBtn')?.addEventListener('click', () => this.closeCheckoutModal());
    document.getElementById('checkoutModalBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'checkoutModalBackdrop') this.closeCheckoutModal();
    });

    // Dish Modal Close
    document.getElementById('closeDishModalBtn')?.addEventListener('click', () => this.closeDishModal());
    document.getElementById('dishModalBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'dishModalBackdrop') this.closeDishModal();
    });

    // Search Overlay Triggers
    document.getElementById('searchBtn')?.addEventListener('click', () => this.openSearchModal());
    document.getElementById('closeSearchBtn')?.addEventListener('click', () => this.closeSearchModal());
    document.getElementById('searchInput')?.addEventListener('input', (e) => this.handleSearch(e.target.value));

    // Login Triggers
    document.getElementById('loginHeaderBtn')?.addEventListener('click', () => this.openLoginModal());
    document.getElementById('profileMobileBtn')?.addEventListener('click', () => this.openLoginModal());
    document.getElementById('closeLoginBtn')?.addEventListener('click', () => this.closeLoginModal());

    // Lightbox Close
    document.getElementById('closeLightboxBtn')?.addEventListener('click', () => this.closeLightbox());
    document.getElementById('lightboxBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'lightboxBackdrop') this.closeLightbox();
    });

    // Filter Chips Listeners
    document.querySelectorAll('.chip-btn').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.chip-btn').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        this.activeCategory = chip.dataset.cat;
        this.renderCategories();
        this.renderDishes();
      });
    });

    // Diet Filter Toggle
    document.querySelectorAll('.diet-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.diet-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeDiet = btn.dataset.diet;
        this.renderDishes();
      });
    });
  }
}

// Global App Initialization
let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new AppState();
});
