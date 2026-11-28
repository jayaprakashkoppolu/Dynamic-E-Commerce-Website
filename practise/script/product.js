// ======================================
// 1. API AND GLOBAL VARIABLES
// ======================================
let products = [];
 let cart = [];
console.log(products);


const productsContainer = document.getElementById("productsContainer");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("errorMessage");


// ======================================
// 2. FETCH PRODUCTS FROM API
// ======================================

async function fetchProducts() {

    try {

        loading.style.display = "block";
        errorMessage.textContent = "";

        const response = await fetch('https://fakestoreapi.com/products'
);

        if (!response.ok) {
            throw new Error("Unable to fetch products");
        }

        const data = await response.json();
        data.forEach(element=>{
            products.push(element);
        })
        displayProducts(products)

    }

    catch (error) {

        errorMessage.textContent =
            "Something went wrong. Please try again.";

        console.error(error);

    }

    finally {

        loading.style.display = "none";

    }

}


// ======================================
// 3. DISPLAY PRODUCTS
// ======================================

function displayProducts(productList) {

    productsContainer.innerHTML = "";

    if (productList.length === 0) {

        productsContainer.innerHTML =
            "<p>No products found!</p>";

        return;

    }

    productList.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <div class="product-image">

                <img src="${product.image}"
                     alt="${product.title}"
                     loading="lazy">

            </div>

            <div class="product-info">

                <h3>${escapeHTML(product.title)}</h3>

                <div class="rating">
                    ⭐ ${Number(product.rating.rate).toFixed(1)}
                </div>

                <div class="price">
                    ₹${Number(product.price).toFixed(2)}
                </div>
                <div class='Price'>
                    count :${(product.rating.count).toFixed(0)}
                </div>

                <div class="quantity-control">

                    <button class="minus-btn">-</button>

                    <span class="quantity">1</span>

                    <button class="plus-btn">+</button>

                </div>

                <button class="add-cart">
                    Add to Cart 🛒
                </button>

            </div>

        `;


        let quantity = 1;

        const quantityDisplay = card.querySelector(".quantity");

        // Increase quantity

        card.querySelector(".plus-btn").addEventListener("click", () => {

            quantity++;

            quantityDisplay.textContent = quantity;

        });


        // Decrease quantity

        card.querySelector(".minus-btn").addEventListener("click", () => {

            if (quantity > 1) {

                quantity--;

                quantityDisplay.textContent = quantity;

            }

        });


        // Add to cart

        card.querySelector(".add-cart").addEventListener("click", () => {

            addToCart(product, quantity);

        });


        productsContainer.appendChild(card);

    });

}


// ======================================
// 4. HTML TEXT SAFETY
// ======================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}


// ======================================
// 5. ADD PRODUCT TO CART
// ======================================

function addToCart(product, quantity) {

    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {

        existingItem.quantity += quantity;

    }

    else {

        cart.push({
            
            id: product.id,

            title: product.title,

            price: product.price,

            image: product.image,

            quantity: quantity

        });

    }

    updateCart();

    openCart();

}


// ======================================
// 6. OPEN AND CLOSE CART
// ======================================

const cartToggle = document.getElementById("cartToggle");

const cartSidebar = document.getElementById("cartSidebar");

const cartOverlay = document.getElementById("cartOverlay");

const closeCart = document.getElementById("closeCart");


function openCart() {

    cartSidebar.classList.add("active");

    cartOverlay.classList.add("active");

}


function hideCart() {

    cartSidebar.classList.remove("active");

    cartOverlay.classList.remove("active");

}


cartToggle.addEventListener("click", openCart);

closeCart.addEventListener("click", hideCart);

cartOverlay.addEventListener("click", hideCart);


// ======================================
// 7. UPDATE CART DISPLAY
// ======================================

function updateCart() {

    const cartItems = document.getElementById("cartItems");

    const cartCount = document.getElementById("cartCount");

    cartItems.innerHTML = "";

    let subtotal = 0;

    let totalQuantity = 0;


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">Your cart is empty!</p>
        `;

    }


    cart.forEach(item => {

        subtotal += item.price * item.quantity;

        totalQuantity += item.quantity;


        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `

            <img src="${escapeHTML(item.image)}"
                 alt="${escapeHTML(item.title)}">

            <div class="cart-item-info">

                <h4>${escapeHTML(item.title)}</h4>

                <p>₹${(item.price * item.quantity).toFixed(2)}</p>

                <div class="cart-quantity">

                    <button class="decrease">-</button>

                    <span>${item.quantity}</span>

                    <button class="increase">+</button>

                </div>

            </div>

            <button class="remove-item" title="Remove item">
                ✕
            </button>

        `;


        // Increase cart quantity

        cartItem.querySelector(".increase").addEventListener("click", () => {

            item.quantity++;

            updateCart();

        });


        // Decrease cart quantity

        cartItem.querySelector(".decrease").addEventListener("click", () => {

            if (item.quantity > 1) {

                item.quantity--;

            } else {

                cart = cart.filter(cartProduct => cartProduct.id !== item.id);

            }

            updateCart();

        });


        // Remove item

        cartItem.querySelector(".remove-item").addEventListener("click", () => {

            cart = cart.filter(cartProduct => cartProduct.id !== item.id);

            updateCart();

        });


        cartItems.appendChild(cartItem);

    });


    // Update cart count

    cartCount.textContent = totalQuantity;


    // Calculate shipping

    const shipping = cart.length > 0 ? 50 : 0;

    const total = subtotal + shipping;


    // Update prices

    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toFixed(2);

    document.getElementById("shipping").textContent =
        "₹" + shipping.toFixed(2);

    document.getElementById("totalAmount").textContent =
        "₹" + total.toFixed(2);

}


// ======================================
// 8. SEARCH PRODUCTS
// ======================================

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {

    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter(product => {

        return product.title.toLowerCase().includes(searchValue);

    });

    displayProducts(filteredProducts);

});


// ======================================
// 9. CHECKOUT / PAYMENT BUTTON
// ======================================

const checkoutBtn = document.getElementById("paymentBtn");

checkoutBtn.addEventListener("click", () => {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }else {
        const paymentBtn = document.getElementById("paymentBtn");
        const paymentOverlay = document.getElementById("paymentOverlay");
        const remove=document.getElementById('remove');

        paymentBtn.addEventListener("click", function() {
        paymentOverlay.classList.add("active");
        });
        remove.addEventListener('click',function closePayment() {
        paymentOverlay.classList.remove("active");
        });
        function empty(){
            cart=[];
        }
        
    }
    

});
fetchProducts();

updateCart();