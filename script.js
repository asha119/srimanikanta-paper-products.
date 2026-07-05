// ==================================================
// MOBILE NAVIGATION
// ==================================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("show");

        menuBtn.innerHTML = navLinks.classList.contains("show")
            ? "✕"
            : "☰";
    });

    document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("show");
            menuBtn.innerHTML = "☰";
        });
    });
}


// ==================================================
// PRODUCT FILTERS
// ==================================================

const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".shop-product-card");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        productCards.forEach((card) => {

            const productCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                productCategory === selectedCategory
            ) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }

        });

    });

});


// ==================================================
// QUANTITY CONTROLS
// ==================================================

document.querySelectorAll(".shop-product-card").forEach((card) => {

    const minusButton = card.querySelector(".minus-btn");
    const plusButton = card.querySelector(".plus-btn");
    const quantityText = card.querySelector(".quantity");

    if (!minusButton || !plusButton || !quantityText) return;

    minusButton.addEventListener("click", () => {

        let quantity = Number(quantityText.textContent);

        if (quantity > 1) {
            quantity--;
            quantityText.textContent = quantity;
        }

    });


    plusButton.addEventListener("click", () => {

        let quantity = Number(quantityText.textContent);

        quantity++;
        quantityText.textContent = quantity;

    });

});


// ==================================================
// SHOPPING CART
// ==================================================

let cart = [];

const cartButton = document.getElementById("cartButton");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const closeCartButton = document.getElementById("closeCart");

const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");


// ==================================================
// OPEN CART
// ==================================================

function openCart() {

    if (!cartSidebar || !cartOverlay) return;

    cartSidebar.classList.add("open");
    cartOverlay.classList.add("show");

    document.body.style.overflow = "hidden";

}


// ==================================================
// CLOSE CART
// ==================================================

function closeCart() {

    if (!cartSidebar || !cartOverlay) return;

    cartSidebar.classList.remove("open");
    cartOverlay.classList.remove("show");

    document.body.style.overflow = "";

}


if (cartButton) {
    cartButton.addEventListener("click", openCart);
}

if (closeCartButton) {
    closeCartButton.addEventListener("click", closeCart);
}

if (cartOverlay) {
    cartOverlay.addEventListener("click", closeCart);
}


// ==================================================
// ADD PRODUCTS TO CART
// ==================================================

const addCartButtons = document.querySelectorAll(".add-cart-btn");

addCartButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const productCard = button.closest(".shop-product-card");

        const productName = button.dataset.name;
        const productPrice = Number(button.dataset.price);

        const quantity = Number(
            productCard.querySelector(".quantity").textContent
        );


        const existingProduct = cart.find(
            (item) => item.name === productName
        );


        if (existingProduct) {

            existingProduct.quantity += quantity;

        } else {

            cart.push({
                name: productName,
                price: productPrice,
                quantity: quantity
            });

        }


        updateCart();


        button.textContent = "Added ✓";
        button.classList.add("added");


        setTimeout(() => {

            button.textContent = "Add to Cart";
            button.classList.remove("added");

        }, 1200);


        productCard.querySelector(".quantity").textContent = "1";

    });

});


// ==================================================
// UPDATE CART DISPLAY
// ==================================================

function updateCart() {

    if (!cartItemsContainer) return;


    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `
            <div class="empty-cart">

                <span>◯</span>

                <h3>Your cart is empty</h3>

                <p>
                    Add some products to start your order.
                </p>

            </div>
        `;

    } else {

        cartItemsContainer.innerHTML = "";


        cart.forEach((item, index) => {

            const itemTotal = item.price * item.quantity;


            const cartItem = document.createElement("div");

            cartItem.className = "cart-item";


            cartItem.innerHTML = `

                <div class="cart-item-info">

                    <h4>${item.name}</h4>

                    <p>
                        ₹${item.price} × ${item.quantity}
                    </p>

                    <div class="cart-item-price">
                        ₹${itemTotal}
                    </div>

                </div>


                <button
                    class="remove-item"
                    onclick="removeFromCart(${index})"
                    aria-label="Remove product">
                    ✕
                </button>

            `;


            cartItemsContainer.appendChild(cartItem);

        });

    }


    updateCartTotals();

}


// ==================================================
// UPDATE CART TOTALS
// ==================================================

function updateCartTotals() {

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );


    const totalPrice = cart.reduce(
        (total, item) =>
            total + (item.price * item.quantity),
        0
    );


    if (cartCount) {
        cartCount.textContent = totalQuantity;
    }


    if (cartTotal) {
        cartTotal.textContent = `₹${totalPrice}`;
    }

}


// ==================================================
// REMOVE PRODUCT FROM CART
// ==================================================

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();

}


// ==================================================
// WHATSAPP ORDER
// ==================================================

const checkoutButton = document.getElementById("checkoutBtn");


if (checkoutButton) {

    checkoutButton.addEventListener("click", () => {

        if (cart.length === 0) {

            alert("Your cart is empty. Please add products first.");

            return;

        }


        let orderMessage =
`Hello Srimanikanta Paper Products,

I would like to place an order:

`;


        cart.forEach((item, index) => {

            const itemTotal = item.price * item.quantity;

            orderMessage +=
`${index + 1}. ${item.name}
Quantity: ${item.quantity}
Price: ₹${itemTotal}

`;

        });


        const finalTotal = cart.reduce(
            (total, item) =>
                total + (item.price * item.quantity),
            0
        );


        orderMessage +=
`Total Order Value: ₹${finalTotal}

Please confirm the price and availability.

Thank you.`;


        // ADD REAL WHATSAPP NUMBER LATER
        // Example format:
        // const whatsappNumber = "9063869949";

        const whatsappNumber = "+918919967342";


        if (whatsappNumber === "") {

            alert(
                "WhatsApp number has not been added yet. We will add it later."
            );

            return;

        }


        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(orderMessage)}`;


        window.open(whatsappURL, "_blank");

    });

}


// ==================================================
// ACTIVE NAVIGATION ON HOMEPAGE
// ==================================================

const homepageSections = document.querySelectorAll(
    "section[id]"
);

const navigationLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
);


if (homepageSections.length && navigationLinks.length) {

    window.addEventListener("scroll", () => {

        let currentSection = "";


        homepageSections.forEach((section) => {

            if (window.scrollY >= section.offsetTop - 160) {

                currentSection = section.id;

            }

        });


        navigationLinks.forEach((link) => {

            link.classList.remove("active");


            if (
                link.getAttribute("href") ===
                `#${currentSection}`
            ) {

                link.classList.add("active");

            }

        });

    });

}
