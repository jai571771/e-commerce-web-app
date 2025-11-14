/* ==========================================
   SHOEHUB - PREMIUM SHOE STORE
   Complete JavaScript Functionality
   ========================================== */

// ========== DATA MANAGEMENT ==========

// Sample Shoe Products Database
const productsDatabase = [
    // Men's Shoes
    {
        id: 1,
        name: "Urban Runner Pro",
        category: "mens",
        type: "sports",
        price: 129.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
        rating: 4.5,
        reviews: 234,
        sizes: [6, 7, 8, 9, 10, 11, 12],
        description: "Premium athletic running shoe with advanced cushioning technology for maximum comfort and performance.",
        badge: "Best Seller"
    },
    {
        id: 2,
        name: "Classic Casual Oxford",
        category: "mens",
        type: "casual",
        price: 89.99,
        image: "https://thumbs.dreamstime.com/b/black-leather-oxfords-polished-men-s-shoes-elegant-oxford-featuring-classic-design-isolated-white-background-386659318.jpg",
        rating: 4.3,
        reviews: 156,
        sizes: [7, 8, 9, 10, 11, 12, 13],
        description: "Timeless oxford shoe perfect for business casual or everyday wear with elegant design.",
        badge: null
    },
    {
        id: 3,
        name: "Trail Blazer Hiking Boot",
        category: "mens",
        type: "sports",
        price: 179.99,
        image: "https://baccabucci.com/cdn/shop/files/6_f262b5c8-4029-43fe-877c-0d51e67addde.jpg?v=1704438176&width=1800",
        rating: 4.7,
        reviews: 189,
        sizes: [8, 9, 10, 11, 12, 13],
        description: "Durable waterproof hiking boot with superior grip and ankle support for outdoor adventures.",
        badge: "New"
    },
    {
        id: 4,
        name: "Minimalist Slip-On",
        category: "mens",
        type: "casual",
        price: 69.99,
        image: "https://m.media-amazon.com/images/I/81QjHSEHxFL.jpg",
        rating: 4.2,
        reviews: 112,
        sizes: [6, 7, 8, 9, 10, 11, 12, 13],
        description: "Comfortable slip-on loafer perfect for casual outings and relaxed settings.",
        badge: null
    },

    // Women's Shoes
    {
        id: 5,
        name: "Elegant Heel Pump",
        category: "womens",
        type: "casual",
        price: 119.99,
        image: "https://m.media-amazon.com/images/I/61Jp-R0XsGL.jpg",
        rating: 4.6,
        reviews: 267,
        sizes: [5, 6, 7, 8, 9, 10, 11],
        description: "Sophisticated heel pump with perfect balance of elegance and comfort for any occasion.",
        badge: "Hot Deal"
    },
    {
        id: 6,
        name: "Sporty Running Sneaker",
        category: "womens",
        type: "sports",
        price: 124.99,
        image: "https://www.walkaroo.in/cdn/shop/files/01_6f916df9-ff85-486e-9661-1f8b6e1d86cc.jpg?v=1753513780",
        rating: 4.4,
        reviews: 198,
        sizes: [5, 6, 7, 8, 9, 10],
        description: "Lightweight running sneaker designed for performance with superior breathability and support.",
        badge: null
    },
    {
        id: 7,
        name: "Casual Flats",
        category: "womens",
        type: "casual",
        price: 79.99,
        image: "https://carltonlondon.co.in/cdn/shop/files/IMG_1210.jpg?v=1754546640",
        rating: 4.3,
        reviews: 145,
        sizes: [5, 6, 7, 8, 9, 10, 11],
        description: "Versatile casual flats perfect for everyday wear with timeless style.",
        badge: null
    },
    {
        id: 8,
        name: "Waterproof Boots",
        category: "womens",
        type: "sports",
        price: 149.99,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKTlRUxQ3ojKc4ge8E6mfrzwLOd8mrJRI-04xpCnle_I3OW27XpOczGJkMPb1dHU22Uo8&usqp=CAU",
        rating: 4.5,
        reviews: 176,
        sizes: [5, 6, 7, 8, 9, 10],
        description: "Stylish waterproof boots perfect for rainy weather and outdoor adventures.",
        badge: "New"
    },

    // Kids' Shoes
    {
        id: 9,
        name: "Colorful Kids Sneaker",
        category: "kids",
        type: "casual",
        price: 59.99,
        image: "https://images-cdn.ubuy.co.in/666af6945d00e16dc76736c5-skechers-kids-39-girls-sport.jpg",
        rating: 4.6,
        reviews: 203,
        sizes: [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5],
        description: "Fun and colorful sneaker for kids with comfortable fit and durable construction.",
        badge: null
    },
    {
        id: 10,
        name: "School Running Shoe",
        category: "kids",
        type: "sports",
        price: 74.99,
        image: "https://m.media-amazon.com/images/I/71tDn+9MPWL._AC_UY1000_.jpg",
        rating: 4.4,
        reviews: 134,
        sizes: [2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5],
        description: "Durable kids' running shoe with cushioning for active play and sports.",
        badge: null
    },
    {
        id: 11,
        name: "Cute Cartoon Shoes",
        category: "kids",
        type: "casual",
        price: 49.99,
        image: "https://i5.walmartimages.com/seo/NEW-Girls-Mermaids-Sneakers-Fashion-Versatile-Flat-Shoes-Student-Daily-Casual-Shoes-Low-Top-Sport-Shoes_fa04c120-3c11-4d3c-848f-e846501aabbe.d6f4487e390fbc7e870548745195b4d1.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF",
        rating: 4.7,
        reviews: 256,
        sizes: [1, 1.5, 2, 2.5, 3, 3.5, 4],
        description: "Adorable cartoon-themed shoes that kids will love wearing every day.",
        badge: "Best Seller"
    },
    {
        id: 12,
        name: "Adjustable Strap Shoe",
        category: "kids",
        type: "casual",
        price: 54.99,
        image: "https://fetchkids.in/wp-content/uploads/2025/06/2_2.png",
        rating: 4.5,
        reviews: 167,
        sizes: [1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5],
        description: "Easy-to-wear shoe with adjustable strap for growing feet.",
        badge: null
    },

    // Sports Shoes
    {
        id: 13,
        name: "Basketball Elite",
        category: "sports",
        type: "sports",
        price: 159.99,
        image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_500,h_500/global/312060/03/sv01/fnd/PHL/fmt/png/FAST-R-NITRO%E2%84%A2-Elite-3-Running-Shoes-Men",
        rating: 4.8,
        reviews: 312,
        sizes: [7, 8, 9, 10, 11, 12, 13, 14],
        description: "Professional basketball shoe with ankle support and superior traction for court performance.",
        badge: "Hot Deal"
    },
    {
        id: 14,
        name: "Tennis Court Pro",
        category: "sports",
        type: "sports",
        price: 134.99,
        image: "https://www.tracerindia.com/cdn/shop/files/4_a800e86f-d842-4816-a033-44851f935df0.jpg?v=1719054829&width=1946",
        rating: 4.6,
        reviews: 201,
        sizes: [6, 7, 8, 9, 10, 11, 12],
        description: "Lightweight tennis shoe with responsive cushioning for lateral movements on court.",
        badge: null
    },
    {
        id: 15,
        name: "Soccer Performance Boots",
        category: "sports",
        type: "sports",
        price: 144.99,
        image: "https://s.alicdn.com/@sc04/kf/H0b33a853892d417c82bbfb8d2cc8fa81Q.jpg",
        rating: 4.7,
        reviews: 289,
        sizes: [6, 7, 8, 9, 10, 11, 12, 13],
        description: "Professional soccer boot designed for precision passing and powerful shots.",
        badge: "New"
    },
    {
        id: 16,
        name: "Gym Training Shoe",
        category: "sports",
        type: "sports",
        price: 109.99,
        image: "https://www.mensjournal.com/.image/c_fill,w_1080,h_1080,g_faces:center/MjEzNTU1MTI3MDUzNzIzNDg1/adidas-amplimove-training-shoes-in-core-black_cloud-white_grey-six.jpg",
        rating: 4.4,
        reviews: 176,
        sizes: [6, 7, 8, 9, 10, 11, 12],
        description: "Versatile gym training shoe with excellent stability for weightlifting and aerobics.",
        badge: null
    },

    // Casual Shoes
    {
        id: 17,
        name: "Summer Beach Sandal",
        category: "casual",
        type: "casual",
        price: 44.99,
        image: "https://m.media-amazon.com/images/I/51HjPN2wHXL._AC_UF1000,1000_QL80_.jpg",
        rating: 4.2,
        reviews: 189,
        sizes: [5, 6, 7, 8, 9, 10, 11, 12],
        description: "Comfortable beach sandal perfect for summer outings and casual walks.",
        badge: null
    },
    {
        id: 18,
        name: "Casual Loafer",
        category: "casual",
        type: "casual",
        price: 84.99,
        image: "https://www.jiomart.com/images/product/500x630/rvjxc14dxy/men-s-casual-loafer-shoes-product-images-rvjxc14dxy-0-202205291947.jpg",
        rating: 4.3,
        reviews: 134,
        sizes: [6, 7, 8, 9, 10, 11, 12, 13],
        description: "Stylish loafer suitable for casual outings and business casual settings.",
        badge: null
    },
    {
        id: 19,
        name: "Canvas Sneaker",
        category: "casual",
        type: "casual",
        price: 64.99,
        image: "https://assets.woodland.social/product/images/FGC031031692A/BLACK/FGC031031692A_004_0.webp",
        rating: 4.4,
        reviews: 156,
        sizes: [5, 6, 7, 8, 9, 10, 11, 12],
        description: "Classic canvas sneaker that goes with everything for timeless casual style.",
        badge: "Best Seller"
    },
    {
        id: 20,
        name: "Slip-On Moccasin",
        category: "casual",
        type: "casual",
        price: 79.99,
        image: "https://images-static.nykaa.com/media/catalog/product/8/f/8f56ac1LLLOUAE00005449_1.jpg?tr=w-500",
        rating: 4.5,
        reviews: 167,
        sizes: [6, 7, 8, 9, 10, 11, 12],
        description: "Comfortable slip-on moccasin perfect for lounging and casual outings.",
        badge: null
    }
];

// Store user data and cart in sessionStorage
const userStore = {
    currentUser: null,
    users: JSON.parse(localStorage.getItem('shoehub_users')) || [],
    cart: JSON.parse(sessionStorage.getItem('shoehub_cart')) || [],
    wishlist: JSON.parse(sessionStorage.getItem('shoehub_wishlist')) || [],
    orders: JSON.parse(sessionStorage.getItem('shoehub_orders')) || [],
    reviews: JSON.parse(sessionStorage.getItem('shoehub_reviews')) || []
};

// ========== VALIDATION FUNCTIONS ==========

const validation = {
    // Email validation
    isValidEmail: (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    // Strong password validation (min 8 chars, 1 uppercase, 1 number, 1 special char)
    isStrongPassword: (password) => {
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/;
        return passwordRegex.test(password);
    },

    // Name validation
    isValidName: (name) => {
        return name.trim().length >= 2;
    }
};

// ========== UI STATE MANAGEMENT ==========

const uiState = {
    currentPage: 'home',
    currentCategory: null,
    selectedSize: null,
    filteredProducts: [...productsDatabase],
    
    changePage: (page, category = null) => {
        // Hide all pages
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        
        // Show selected page
        const pageElement = document.getElementById(page + 'Page');
        if (pageElement) {
            pageElement.classList.add('active');
            window.scrollTo(0, 0);
        }
        
        uiState.currentPage = page;
        uiState.currentCategory = category;
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[data-page="${page}"]`)?.classList.add('active');
    }
};

// ========== AUTHENTICATION ==========

const auth = {
    register: (name, email, password, confirmPassword) => {
        // Validation
        const errors = {};
        
        if (!validation.isValidName(name)) {
            errors.name = 'Name must be at least 2 characters';
        }
        if (!validation.isValidEmail(email)) {
            errors.email = 'Please enter a valid email address';
        }
        if (!validation.isStrongPassword(password)) {
            errors.password = 'Password must be 8+ chars with uppercase, number, and special character';
        }
        if (password !== confirmPassword) {
            errors.confirmPassword = 'Passwords do not match';
        }
        
        // Check if email already exists
        if (userStore.users.some(user => user.email === email)) {
            errors.email = 'This email is already registered';
        }
        
        if (Object.keys(errors).length > 0) {
            return { success: false, errors };
        }
        
        // Create new user
        const newUser = {
            id: Date.now(),
            name,
            email,
            password: btoa(password), // Simple encoding (not secure for production)
            createdAt: new Date().toISOString()
        };
        
        userStore.users.push(newUser);
        localStorage.setItem('shoehub_users', JSON.stringify(userStore.users));
        
        return { success: true, user: newUser };
    },

    login: (email, password) => {
        const errors = {};
        
        if (!validation.isValidEmail(email)) {
            errors.email = 'Please enter a valid email address';
        }
        if (!password) {
            errors.password = 'Password is required';
        }
        
        if (Object.keys(errors).length > 0) {
            return { success: false, errors };
        }
        
        const user = userStore.users.find(u => u.email === email && u.password === btoa(password));
        
        if (!user) {
            return { success: false, errors: { form: 'Invalid email or password' } };
        }
        
        userStore.currentUser = user;
        sessionStorage.setItem('shoehub_currentUser', JSON.stringify(user));
        
        return { success: true, user };
    },

    logout: () => {
        userStore.currentUser = null;
        sessionStorage.removeItem('shoehub_currentUser');
        updateUIAfterAuth();
    }
};

// ========== CART MANAGEMENT ==========

const cart = {
    addToCart: (product, size) => {
        if (!size) {
            alert('Please select a size');
            return false;
        }

        const cartItem = userStore.cart.find(item => item.id === product.id && item.size === size);
        
        if (cartItem) {
            cartItem.quantity += 1;
        } else {
            userStore.cart.push({
                ...product,
                size,
                quantity: 1
            });
        }
        
        sessionStorage.setItem('shoehub_cart', JSON.stringify(userStore.cart));
        updateCartUI();
        alert(`${product.name} added to cart!`);
        return true;
    },

    removeFromCart: (id, size) => {
        userStore.cart = userStore.cart.filter(item => !(item.id === id && item.size === size));
        sessionStorage.setItem('shoehub_cart', JSON.stringify(userStore.cart));
        updateCartUI();
    },

    updateQuantity: (id, size, quantity) => {
        const item = userStore.cart.find(item => item.id === id && item.size === size);
        if (item) {
            item.quantity = Math.max(1, quantity);
            sessionStorage.setItem('shoehub_cart', JSON.stringify(userStore.cart));
            updateCartUI();
        }
    },

    getTotal: () => {
        return userStore.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    },

    getItemCount: () => {
        return userStore.cart.reduce((count, item) => count + item.quantity, 0);
    }
};

// ========== WISHLIST MANAGEMENT ==========

const wishlist = {
    addToWishlist: (product) => {
        if (!userStore.wishlist.find(item => item.id === product.id)) {
            userStore.wishlist.push(product);
            sessionStorage.setItem('shoehub_wishlist', JSON.stringify(userStore.wishlist));
            alert(`${product.name} added to wishlist!`);
        } else {
            alert('Product already in wishlist');
        }
    },

    removeFromWishlist: (productId) => {
        userStore.wishlist = userStore.wishlist.filter(item => item.id !== productId);
        sessionStorage.setItem('shoehub_wishlist', JSON.stringify(userStore.wishlist));
        updateDashboardUI();
    }
};

// ========== RENDER FUNCTIONS ==========

const render = {
    productCard: (product) => {
        return `
            <div class="product-card" data-product-id="${product.id}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                </div>
                <div class="product-info">
                    <p class="product-category">${product.type}</p>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <div class="product-rating">⭐ ${product.rating} (${product.reviews} reviews)</div>
                    <div class="product-actions">
                        <button class="btn btn-primary" onclick="openProductDetail(${product.id})">View</button>
                        <button class="btn btn-secondary" onclick="wishlist.addToWishlist(${JSON.stringify(product).replace(/"/g, '&quot;')})">♡</button>
                    </div>
                </div>
            </div>
        `;
    },

    productDetail: (product) => {
        const sizesHTML = product.sizes.map(size => 
            `<button class="size-option" onclick="selectSize(${size})" data-size="${size}">${size}</button>`
        ).join('');

        return `
            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-detail-info">
                <h2>${product.name}</h2>
                <div class="product-detail-rating">⭐ ${product.rating} (${product.reviews} reviews)</div>
                <div class="product-detail-price">$${product.price.toFixed(2)}</div>
                <div class="product-detail-description">${product.description}</div>
                
                <div class="size-selector">
                    <h4>Select Size</h4>
                    <div class="size-options" id="sizeOptions">
                        ${sizesHTML}
                    </div>
                </div>
                
                <div class="product-detail-actions">
                    <button class="btn btn-primary" onclick="addToCartFromDetail(${product.id})">Add to Cart</button>
                    <button class="btn btn-secondary" onclick="wishlist.addToWishlist(${JSON.stringify(product).replace(/"/g, '&quot;')})">Add to Wishlist</button>
                </div>
            </div>
        `;
    },

    cartItem: (item) => {
        return `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>Size: ${item.size}</p>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                </div>
                <div class="quantity-control">
                    <button onclick="cart.updateQuantity(${item.id}, ${item.size}, ${item.quantity - 1})">−</button>
                    <span style="padding: 5px 10px;">${item.quantity}</span>
                    <button onclick="cart.updateQuantity(${item.id}, ${item.size}, ${item.quantity + 1})">+</button>
                    <button onclick="cart.removeFromCart(${item.id}, ${item.size})" style="background-color: #ef4444; color: white;">✕</button>
                </div>
            </div>
        `;
    }
};

// ========== UI UPDATE FUNCTIONS ==========

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartContainer = document.getElementById('cartContainer');
    const cartSummary = document.getElementById('cartSummary');
    
    cartCount.textContent = cart.getItemCount();
    
    if (userStore.cart.length === 0) {
        cartContainer.innerHTML = '<p class="empty-message">Your cart is empty</p>';
        cartSummary.style.display = 'none';
    } else {
        cartContainer.innerHTML = userStore.cart.map(item => render.cartItem(item)).join('');
        
        const total = cart.getTotal();
        const shipping = total > 50 ? 0 : 10;
        
        document.getElementById('subtotal').textContent = '$' + total.toFixed(2);
        document.getElementById('shipping').textContent = '$' + shipping.toFixed(2);
        document.getElementById('total').textContent = '$' + (total + shipping).toFixed(2);
        
        cartSummary.style.display = 'block';
    }
}

function updateProductsGrid(products = productsDatabase) {
    const grid = document.getElementById('productsGrid');
    if (grid) {
        grid.innerHTML = products.map(product => render.productCard(product)).join('');
    }
}

function updateFeaturedProducts() {
    const featured = document.getElementById('featuredProducts');
    if (featured) {
        const featuredProds = productsDatabase.slice(0, 8);
        featured.innerHTML = featuredProds.map(product => render.productCard(product)).join('');
    }
}

function updateCategoriesGrid() {
    const grid = document.getElementById('categoriesGrid');
    if (grid) {
        const categories = [
            { name: "Men's Shoes", image: "👨‍💼" },
            { name: "Women's Shoes", image: "👩‍🦰" },
            { name: "Kids' Shoes", image: "👶" },
            { name: "Sports Shoes", image: "⚽" }
        ];
        
        grid.innerHTML = categories.map(cat => `
            <div class="category-card" onclick="filterByCategory('${cat.name.split("'")[0].toLowerCase()}')">
                <div class="category-image" style="font-size: 80px; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #f0f0f0, #e0e0e0);">
                    ${cat.image}
                </div>
                <div class="category-label">${cat.name}</div>
            </div>
        `).join('');
    }
}

function updateDashboardUI() {
    if (!userStore.currentUser) return;
    
    document.getElementById('userName').textContent = userStore.currentUser.name;
    
    // Update Wishlist
    const wishlistItems = document.getElementById('wishlistItems');
    if (userStore.wishlist.length === 0) {
        wishlistItems.innerHTML = '<p class="empty-message">No items in wishlist</p>';
    } else {
        wishlistItems.innerHTML = userStore.wishlist.map(item => `
            <div class="product-card">
                <div class="product-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="product-info">
                    <h3 class="product-name">${item.name}</h3>
                    <div class="product-price">$${item.price.toFixed(2)}</div>
                    <div class="product-actions">
                        <button class="btn btn-primary" onclick="cart.addToCart(${JSON.stringify(item).replace(/"/g, '&quot;')}, ${item.sizes[0]})">Add to Cart</button>
                        <button class="btn btn-secondary" onclick="wishlist.removeFromWishlist(${item.id})">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

function updateUIAfterAuth() {
    const authBtn = document.getElementById('authBtn');
    if (userStore.currentUser) {
        authBtn.textContent = '👤 ' + userStore.currentUser.name.split(' ')[0];
        authBtn.onclick = () => uiState.changePage('dashboard');
    } else {
        authBtn.textContent = '👤';
        authBtn.onclick = () => openAuthModal('login');
    }
}

// ========== FILTER FUNCTIONS ==========

function filterByCategory(category) {
    uiState.currentCategory = category;
    uiState.changePage('products', category);
    
    // Update page title
    const titles = {
        mens: "Men's Shoes",
        womens: "Women's Shoes",
        kids: "Kids' Shoes",
        sports: "Sports Shoes",
        casual: "Casual Shoes"
    };
    
    document.getElementById('productsPageTitle').textContent = titles[category] || 'All Products';
    
    // Filter products
    const filtered = category ? productsDatabase.filter(p => p.category === category || p.type === category) : productsDatabase;
    updateProductsGrid(filtered);
}

function applyFilters() {
    // Get selected categories
    const selectedCategories = Array.from(document.querySelectorAll('.category-filter:checked')).map(c => c.value);
    
    // Get selected sizes
    const selectedSizes = Array.from(document.querySelectorAll('.size-filter:checked')).map(c => parseInt(c.value));
    
    // Get price range
    const maxPrice = parseInt(document.getElementById('priceRange').value);
    
    // Filter products
    let filtered = productsDatabase.filter(product => {
        const matchCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category) || selectedCategories.includes(product.type);
        const matchPrice = product.price <= maxPrice;
        const matchSize = selectedSizes.length === 0 || product.sizes.some(s => selectedSizes.includes(s));
        
        return matchCategory && matchPrice && matchSize;
    });
    
    updateProductsGrid(filtered);
}

// ========== MODAL FUNCTIONS ==========

function openAuthModal(formType = 'login') {
    const modal = document.getElementById('authModal');
    const overlay = document.getElementById('modalOverlay');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    modal.classList.add('active');
    overlay.classList.add('active');
    document.body.classList.add('modal-open');
    
    if (formType === 'login') {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
    }
}

function closeAuthModal() {
    const modal = document.getElementById('authModal');
    const overlay = document.getElementById('modalOverlay');
    modal.classList.remove('active');
    overlay.classList.remove('active');
    document.body.classList.remove('modal-open');
}

function openCartModal() {
    const modal = document.getElementById('cartModal');
    const overlay = document.getElementById('modalOverlay');
    modal.classList.add('active');
    overlay.classList.add('active');
    document.body.classList.add('modal-open');
    updateCartUI();
}

function closeCartModal() {
    const modal = document.getElementById('cartModal');
    const overlay = document.getElementById('modalOverlay');
    modal.classList.remove('active');
    overlay.classList.remove('active');
    document.body.classList.remove('modal-open');
}

function openProductDetail(productId) {
    const product = productsDatabase.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('productModal');
    const overlay = document.getElementById('modalOverlay');
    const detail = document.getElementById('productDetail');
    
    detail.innerHTML = render.productDetail(product);
    
    modal.classList.add('active');
    overlay.classList.add('active');
    document.body.classList.add('modal-open');
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    const overlay = document.getElementById('modalOverlay');
    modal.classList.remove('active');
    overlay.classList.remove('active');
    document.body.classList.remove('modal-open');
}

function selectSize(size) {
    uiState.selectedSize = size;
    
    // Update UI
    document.querySelectorAll('.size-option').forEach(btn => btn.classList.remove('selected'));
    document.querySelector(`[data-size="${size}"]`).classList.add('selected');
}

function addToCartFromDetail(productId) {
    const product = productsDatabase.find(p => p.id === productId);
    if (cart.addToCart(product, uiState.selectedSize)) {
        closeProductModal();
    }
}

// ========== FORM HANDLERS ==========

function setupFormHandlers() {
    // Login Form
    document.getElementById('loginForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        const result = auth.login(email, password);
        
        if (result.success) {
            closeAuthModal();
            updateUIAfterAuth();
            uiState.changePage('home');
        } else {
            Object.keys(result.errors).forEach(key => {
                const errorEl = document.getElementById('login' + key.charAt(0).toUpperCase() + key.slice(1) + 'Error');
                if (errorEl) errorEl.textContent = result.errors[key];
            });
        }
    });

    // Register Form
    document.getElementById('registerForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('regConfirmPassword').value;
        
        const result = auth.register(name, email, password, confirmPassword);
        
        if (result.success) {
            alert('Account created successfully! Please login.');
            document.getElementById('toggleToLogin').click();
        } else {
            Object.keys(result.errors).forEach(key => {
                const errorEl = document.getElementById('reg' + key.charAt(0).toUpperCase() + key.slice(1) + 'Error');
                if (errorEl) errorEl.textContent = result.errors[key];
            });
        }
    });

    // Contact Form
    document.getElementById('contactForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for contacting us! We will get back to you soon.');
        e.target.reset();
    });

    // Report Form
    document.getElementById('reportForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for reporting the issue. Our team will review it shortly.');
        e.target.reset();
    });

    // Newsletter Form
    document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for subscribing to our newsletter!');
        e.target.reset();
    });
}

// ========== EVENT LISTENERS ==========

function setupEventListeners() {
    // Navigation
    document.getElementById('exploreBtn')?.addEventListener('click', () => {
        uiState.changePage('products');
    });

    // Auth Buttons
    document.getElementById('authBtn').addEventListener('click', () => {
        if (userStore.currentUser) {
            uiState.changePage('dashboard');
        } else {
            openAuthModal('login');
        }
    });

    document.getElementById('closeAuthModal').addEventListener('click', closeAuthModal);
    document.getElementById('toggleToRegister').addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('registerForm').style.display = 'block';
    });

    document.getElementById('toggleToLogin').addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('loginForm').style.display = 'block';
        document.getElementById('registerForm').style.display = 'none';
    });

    // Cart
    document.getElementById('cartBtn').addEventListener('click', openCartModal);
    document.getElementById('closeCartModal').addEventListener('click', closeCartModal);
    document.getElementById('closeProductModal').addEventListener('click', closeProductModal);

    // Modal Overlay Click
    document.getElementById('modalOverlay').addEventListener('click', () => {
        closeAuthModal();
        closeCartModal();
        closeProductModal();
    });

    // Hamburger Menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Navigation Links
    document.querySelectorAll('.nav-link[data-page]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            const category = link.getAttribute('data-category');
            uiState.changePage(page, category);
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Dashboard Navigation
    document.querySelectorAll('.dashboard-nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            document.querySelectorAll('.dashboard-nav-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            const section = item.getAttribute('data-section');
            
            if (section === 'logout') {
                auth.logout();
                uiState.changePage('home');
                return;
            }
            
            document.querySelectorAll('.dashboard-section').forEach(s => s.classList.remove('active'));
            document.querySelector(`.dashboard-section[data-section="${section}"]`).classList.add('active');
        });
    });

    // Filters
    document.querySelectorAll('.category-filter, .size-filter').forEach(filter => {
        filter.addEventListener('change', applyFilters);
    });

    document.getElementById('priceRange')?.addEventListener('input', (e) => {
        document.getElementById('priceValue').textContent = '$' + e.target.value;
        applyFilters();
    });

    document.getElementById('resetFilters')?.addEventListener('click', () => {
        document.querySelectorAll('.category-filter, .size-filter').forEach(f => f.checked = false);
        document.getElementById('priceRange').value = 300;
        document.getElementById('priceValue').textContent = '$300';
        updateProductsGrid(productsDatabase);
    });

    // Products Dropdown
    const dropdown = document.getElementById('productsDropdown');
    dropdown?.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector('.nav-dropdown').classList.toggle('active');
    });

    document.querySelectorAll('.dropdown-menu a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = link.getAttribute('data-category');
            if (category) {
                filterByCategory(category);
                document.querySelector('.nav-dropdown').classList.remove('active');
            }
        });
    });
}

// ========== INITIALIZATION ==========

document.addEventListener('DOMContentLoaded', () => {
    // Initialize UI
    updateUIAfterAuth();
    updateFeaturedProducts();
    updateCategoriesGrid();
    updateProductsGrid();
    
    // Setup event listeners
    setupEventListeners();
    setupFormHandlers();
    
    // Check for existing login
    const savedUser = sessionStorage.getItem('shoehub_currentUser');
    if (savedUser) {
        userStore.currentUser = JSON.parse(savedUser);
        updateUIAfterAuth();
    }
    
    console.log('ShoeHub Store Initialized! 🎉');
});