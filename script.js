// ================================
// LOCALSHOP PRO - CART SYSTEM
// ================================

let cart = [];

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");


// ================================
// ADMIN DASHBOARD DATA
// ================================

let totalOrders = 0;
let totalSales = 0;
let customers = [];


// DASHBOARD ELEMENTS

const productCountElement =
    document.getElementById("product-count");

const orderCountElement =
    document.getElementById("order-count");

const customerCountElement =
    document.getElementById("customer-count");

const salesTotalElement =
    document.getElementById("sales-total");


// ================================
// UPDATE ADMIN DASHBOARD
// ================================

function updateDashboard() {

    // PRODUCTS

    const totalProducts =
        document.querySelectorAll(
            ".product-container .product-card"
        ).length;

    productCountElement.textContent =
        totalProducts;


    // ORDERS

    orderCountElement.textContent =
        totalOrders;


    // CUSTOMERS

    customerCountElement.textContent =
        customers.length;


    // SALES

    salesTotalElement.textContent =
        totalSales;

}


// ================================
// ADD TO CART FUNCTION
// ================================

function addToCart(name, price) {

    const existingItem =
        cart.find(
            item => item.name === name
        );


    if (existingItem) {

        existingItem.quantity += 1;

    } else {

        cart.push({

            name: name,

            price: Number(price),

            quantity: 1

        });

    }


    updateCart();

}


// ================================
// PRODUCT BUTTONS
// ================================

function setupProductButtons() {

    const cartButtons =
        document.querySelectorAll(
            ".add-to-cart"
        );


    cartButtons.forEach(
        (button) => {

            // Avoid duplicate event listeners

            if (
                button.dataset.cartReady ===
                "true"
            ) {

                return;

            }


            button.dataset.cartReady =
                "true";


            button.addEventListener(
                "click",
                function () {

                    const name =
                        this.getAttribute(
                            "data-name"
                        );


                    const price =
                        Number(
                            this.getAttribute(
                                "data-price"
                            )
                        );


                    addToCart(
                        name,
                        price
                    );

                }
            );

        }
    );



    // ================================
    // WISHLIST BUTTONS
    // ================================

    const wishlistButtons =
        document.querySelectorAll(
            ".wishlist-btn"
        );


    wishlistButtons.forEach(
        (button) => {

            if (
                button.dataset.wishlistReady ===
                "true"
            ) {

                return;

            }


            button.dataset.wishlistReady =
                "true";


            button.addEventListener(
                "click",
                function () {

                    const productName =
                        this.getAttribute(
                            "data-name"
                        );


                    const alreadyAdded =
                        wishlist.includes(
                            productName
                        );


                    if (
                        alreadyAdded
                    ) {

                        wishlist =
                            wishlist.filter(
                                item =>
                                item !==
                                productName
                            );


                        this.textContent =
                            "❤️ Add to Wishlist";

                    } else {

                        wishlist.push(
                            productName
                        );


                        this.textContent =
                            "💔 Remove from Wishlist";

                    }


                    updateWishlist();

                }
            );

        }
    );

}


// ================================
// UPDATE CART
// ================================

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;

    let itemCount = 0;


    if (
        cart.length === 0
    ) {

        cartItems.innerHTML = `

            <p class="empty-cart">
                Your cart is empty.
            </p>

        `;

    }


    cart.forEach(
        (item, index) => {

            total +=
                item.price *
                item.quantity;


            itemCount +=
                item.quantity;


            const itemBox =
                document.createElement(
                    "div"
                );


            itemBox.className =
                "cart-item";


            itemBox.innerHTML = `

                <div class="cart-product-info">

                    <h3>
                        ${item.name}
                    </h3>

                    <p>
                        Price: ₹${item.price}
                    </p>

                </div>


                <div class="cart-controls">

                    <button
                        class="quantity-btn minus-btn"
                    >
                        −
                    </button>


                    <span class="quantity">
                        ${item.quantity}
                    </span>


                    <button
                        class="quantity-btn plus-btn"
                    >
                        +
                    </button>


                    <button
                        class="remove-btn"
                    >
                        Remove
                    </button>

                </div>

            `;


            // MINUS

            itemBox
                .querySelector(
                    ".minus-btn"
                )
                .addEventListener(
                    "click",
                    function () {

                        if (
                            cart[index].quantity >
                            1
                        ) {

                            cart[index].quantity--;

                        } else {

                            cart.splice(
                                index,
                                1
                            );

                        }


                        updateCart();

                    }
                );


            // PLUS

            itemBox
                .querySelector(
                    ".plus-btn"
                )
                .addEventListener(
                    "click",
                    function () {

                        cart[index].quantity++;


                        updateCart();

                    }
                );


            // REMOVE

            itemBox
                .querySelector(
                    ".remove-btn"
                )
                .addEventListener(
                    "click",
                    function () {

                        cart.splice(
                            index,
                            1
                        );


                        updateCart();

                    }
                );


            cartItems.appendChild(
                itemBox
            );

        }
    );


    cartTotal.textContent =
        total;


    cartCount.textContent =
        itemCount;

}


// ================================
// PRODUCT SEARCH
// ================================

const searchInput =
    document.getElementById(
        "search-input"
    );


const searchButton =
    document.getElementById(
        "search-btn"
    );


function searchProducts() {

    const searchText =
        searchInput.value
        .toLowerCase()
        .trim();


    const productCards =
        document.querySelectorAll(
            ".product-card"
        );


    productCards.forEach(
        (card) => {

            const productName =
                card
                .querySelector(
                    "h3"
                )
                .textContent
                .toLowerCase();


            if (
                productName.includes(
                    searchText
                )
            ) {

                card.style.display =
                    "block";

            } else {

                card.style.display =
                    "none";

            }

        }
    );

}


searchButton.addEventListener(
    "click",
    searchProducts
);


searchInput.addEventListener(
    "input",
    searchProducts
);


// ================================
// WISHLIST SYSTEM
// ================================

let wishlist = [];


const wishlistItems =
    document.getElementById(
        "wishlist-items"
    );


function updateWishlist() {

    wishlistItems.innerHTML = "";


    if (
        wishlist.length === 0
    ) {

        wishlistItems.innerHTML = `

            <p>
                Your wishlist is empty.
            </p>

        `;

        return;

    }


    wishlist.forEach(
        (productName) => {

            const wishlistItem =
                document.createElement(
                    "div"
                );


            wishlistItem.className =
                "wishlist-item";


            wishlistItem.innerHTML = `

                <h3>
                    ❤️ ${productName}
                </h3>


                <button
                    class="remove-wishlist"
                >
                    Remove
                </button>

            `;


            wishlistItem
                .querySelector(
                    ".remove-wishlist"
                )
                .addEventListener(
                    "click",
                    function () {

                        wishlist =
                            wishlist.filter(
                                item =>
                                item !==
                                productName
                            );


                        updateWishlist();


                        document
                            .querySelectorAll(
                                ".wishlist-btn"
                            )
                            .forEach(
                                (button) => {

                                    if (
                                        button.getAttribute(
                                            "data-name"
                                        )
                                        ===
                                        productName
                                    ) {

                                        button.textContent =
                                            "❤️ Add to Wishlist";

                                    }

                                }
                            );

                    }
                );


            wishlistItems.appendChild(
                wishlistItem
            );

        }
    );

}


// ================================
// CHECKOUT SYSTEM
// ================================

const checkoutButton =
    document.getElementById(
        "checkout-btn"
    );


const checkoutSection =
    document.getElementById(
        "checkout-section"
    );


const checkoutItems =
    document.getElementById(
        "checkout-items"
    );


const checkoutTotal =
    document.getElementById(
        "checkout-total"
    );


checkoutButton.addEventListener(
    "click",
    function () {

        if (
            cart.length === 0
        ) {

            alert(
                "Your cart is empty!"
            );

            return;

        }


        let totalItems = 0;

        let totalPrice = 0;


        cart.forEach(
            (item) => {

                totalItems +=
                    item.quantity;


                totalPrice +=
                    item.price *
                    item.quantity;

            }
        );


        checkoutItems.textContent =
            totalItems;


        checkoutTotal.textContent =
            totalPrice;


        checkoutSection.scrollIntoView({

            behavior: "smooth"

        });

    }
);


// ================================
// PLACE ORDER
// ================================

const placeOrderButton =
    document.getElementById(
        "place-order-btn"
    );


const adminOrderList =
    document.getElementById(
        "admin-order-list"
    );


placeOrderButton.addEventListener(
    "click",
    function () {

        const name =
            document
            .getElementById(
                "customer-name"
            )
            .value
            .trim();


        const phone =
            document
            .getElementById(
                "customer-phone"
            )
            .value
            .trim();


        const address =
            document
            .getElementById(
                "customer-address"
            )
            .value
            .trim();


        // CHECK DETAILS

        if (
            name === "" ||
            phone === "" ||
            address === ""
        ) {

            alert(
                "Please fill in all delivery details!"
            );

            return;

        }


        // CHECK PHONE

        if (
            phone.length !== 10 ||
            isNaN(phone)
        ) {

            alert(
                "Please enter a valid 10-digit mobile number!"
            );

            return;

        }


        // CALCULATE TOTAL

        let orderTotal = 0;


        cart.forEach(
            (item) => {

                orderTotal +=
                    item.price *
                    item.quantity;

            }
        );


        // ================================
        // UPDATE CUSTOMER COUNT
        // ================================

        if (
            !customers.includes(phone)
        ) {

            customers.push(phone);

        }


        // ================================
        // UPDATE ORDERS
        // ================================

        totalOrders++;


        // ================================
        // UPDATE SALES
        // ================================

        totalSales +=
            orderTotal;


        // UPDATE DASHBOARD

        updateDashboard();


        // ================================
        // CREATE ORDER
        // ================================

        const orderItem =
            document.createElement(
                "div"
            );


        orderItem.className =
            "admin-order-item";


        orderItem.innerHTML = `

            <h3>
                📦 New Order
            </h3>


            <p>
                👤 <strong>Customer:</strong>
                ${name}
            </p>


            <p>
                📞 <strong>Phone:</strong>
                ${phone}
            </p>


            <p>
                📍 <strong>Address:</strong>
                ${address}
            </p>


            <p>
                💰 <strong>Total:</strong>
                ₹${orderTotal}
            </p>


            <select class="order-status">

                <option value="Pending">
                    🟡 Pending
                </option>


                <option value="Processing">
                    🔵 Processing
                </option>


                <option value="Delivered">
                    🟢 Delivered
                </option>

            </select>


            <button class="delete-order-btn">

                🗑️ Delete Order

            </button>

        `;


        // ================================
        // DELETE ORDER
        // ================================

        orderItem
            .querySelector(
                ".delete-order-btn"
            )
            .addEventListener(
                "click",
                function () {

                    const confirmDelete =
                        confirm(
                            "Are you sure you want to delete this order?"
                        );


                    if (
                        confirmDelete
                    ) {

                        // REMOVE ORDER

                        orderItem.remove();


                        // UPDATE DASHBOARD

                        totalOrders--;


                        totalSales -=
                            orderTotal;


                        updateDashboard();


                        alert(
                            "🗑️ Order deleted successfully!"
                        );

                    }

                }
            );


        // ================================
        // ADD ORDER TO ADMIN PANEL
        // ================================

        // Remove "No orders" message

        const noOrdersMessage =
            adminOrderList.querySelector(
                "p"
            );


        if (
            noOrdersMessage &&
            noOrdersMessage.textContent.includes(
                "No orders received yet"
            )
        ) {

            noOrdersMessage.remove();

        }


        adminOrderList.appendChild(
            orderItem
        );


        // ================================
        // SUCCESS MESSAGE
        // ================================

        alert(

            "🎉 Order Placed Successfully!\n\n" +

            "Thank you, " +

            name +

            "!"

        );


        // ================================
        // CLEAR CART
        // ================================

        cart = [];


        updateCart();


        // ================================
        // CLEAR CUSTOMER FORM
        // ================================

        document
            .getElementById(
                "customer-name"
            )
            .value = "";


        document
            .getElementById(
                "customer-phone"
            )
            .value = "";


        document
            .getElementById(
                "customer-address"
            )
            .value = "";


        // ================================
        // RESET CHECKOUT SUMMARY
        // ================================

        checkoutItems.textContent =
            "0";


        checkoutTotal.textContent =
            "0";

    }
);


// ================================
// LOGIN SYSTEM
// ================================

const loginButton =
    document.getElementById(
        "login-btn"
    );


loginButton.addEventListener(
    "click",
    function () {

        const email =
            document
            .getElementById(
                "login-email"
            )
            .value
            .trim();


        const password =
            document
            .getElementById(
                "login-password"
            )
            .value
            .trim();


        if (
            email === "" ||
            password === ""
        ) {

            alert(
                "Please enter your email and password!"
            );

            return;

        }


        if (
            !email.includes("@")
        ) {

            alert(
                "Please enter a valid email address!"
            );

            return;

        }


        if (
            password.length < 6
        ) {

            alert(
                "Password must be at least 6 characters!"
            );

            return;

        }


        alert(

            "🎉 Login Successful!\n\n" +

            "Welcome to LocalShop Pro!"

        );


        document
            .getElementById(
                "login-email"
            )
            .value = "";


        document
            .getElementById(
                "login-password"
            )
            .value = "";

    }
);


// ================================
// ADMIN PRODUCT MANAGEMENT
// ================================

const addProductButton =
    document.getElementById(
        "add-product-btn"
    );


const adminProductList =
    document.getElementById(
        "admin-product-list"
    );


const productContainer =
    document.querySelector(
        ".product-container"
    );


addProductButton.addEventListener(
    "click",
    function () {

        const productName =
            document
            .getElementById(
                "admin-product-name"
            )
            .value
            .trim();


        const productPrice =
            document
            .getElementById(
                "admin-product-price"
            )
            .value
            .trim();


        const productImage =
            document
            .getElementById(
                "admin-product-image"
            )
            .value
            .trim();


        // CHECK INPUTS

        if (
            productName === "" ||
            productPrice === "" ||
            productImage === ""
        ) {

            alert(
                "Please fill all product details!"
            );

            return;

        }


        // ================================
        // REMOVE EMPTY ADMIN MESSAGE
        // ================================

        const noProductsMessage =
            adminProductList.querySelector(
                "p"
            );


        if (
            noProductsMessage &&
            noProductsMessage.textContent.includes(
                "No new products added yet"
            )
        ) {

            noProductsMessage.remove();

        }


        // ================================
        // ADD TO ADMIN LIST
        // ================================

        const productItem =
            document.createElement(
                "div"
            );


        productItem.className =
            "admin-product-item";


        productItem.innerHTML = `

            <div class="admin-product-info">

                <h3>
                    ${productName}
                </h3>


                <p>
                    ₹${productPrice}
                </p>

            </div>


            <button
                class="delete-product-btn"
            >

                🗑️ Delete

            </button>

        `;


        adminProductList.appendChild(
            productItem
        );


        // ================================
        // ADD TO MAIN PRODUCTS
        // ================================

        const newProduct =
            document.createElement(
                "div"
            );


        newProduct.className =
            "product-card";


        newProduct.innerHTML = `

            <img
                src="${productImage}"
                alt="${productName}"
            >


            <h3>
                ${productName}
            </h3>


            <p>
                ₹${productPrice}
            </p>


            <button
                class="add-to-cart"
                data-name="${productName}"
                data-price="${productPrice}"
            >

                Add to Cart

            </button>


            <button
                class="wishlist-btn"
                data-name="${productName}"
            >

                ❤️ Add to Wishlist

            </button>

        `;


        productContainer.appendChild(
            newProduct
        );


        // ================================
        // DELETE ADMIN PRODUCT
        // ================================

        productItem
            .querySelector(
                ".delete-product-btn"
            )
            .addEventListener(
                "click",
                function () {

                    const confirmDelete =
                        confirm(
                            "Are you sure you want to delete this product?"
                        );


                    if (
                        confirmDelete
                    ) {

                        productItem.remove();


                        newProduct.remove();


                        // UPDATE PRODUCT COUNT

                        updateDashboard();


                        alert(
                            "🗑️ Product deleted successfully!"
                        );

                    }

                }
            );


        // ================================
        // ACTIVATE NEW BUTTONS
        // ================================

        setupProductButtons();


        // ================================
        // UPDATE DASHBOARD
        // ================================

        updateDashboard();


        // ================================
        // CLEAR FORM
        // ================================

        document
            .getElementById(
                "admin-product-name"
            )
            .value = "";


        document
            .getElementById(
                "admin-product-price"
            )
            .value = "";


        document
            .getElementById(
                "admin-product-image"
            )
            .value = "";


        alert(
            "✅ Product added successfully!"
        );

    }
);


// ================================
// INITIALIZE BUTTONS
// ================================

setupProductButtons();


// ================================
// INITIAL DASHBOARD UPDATE
// ================================

updateDashboard();