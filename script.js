// script.js for ONYX SHILAA Landing Page

// Smooth Scroll Functionality
document.querySelectorAll('a.scroll-link').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        targetElement.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Form Validation
const form = document.getElementById('preorder-form');
form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    if (name === '' || email === '') {
        alert('Please fill in all fields.');
        return;
    }

    // Add Firebase pre-order logic here
});

// Firebase Pre-order Logic
// Initialize Firebase
// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: 'YOUR_API_KEY',
    authDomain: 'YOUR_AUTH_DOMAIN',
    projectId: 'YOUR_PROJECT_ID',
    storageBucket: 'YOUR_STORAGE_BUCKET',
    messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
    appId: 'YOUR_APP_ID'
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

function placeOrder(orderData) {
    db.collection('preOrders').add(orderData)
        .then(() => {
            alert('Order placed successfully!');
        })
        .catch((error) => {
            console.error('Error placing order: ', error);
        });
}

// Cart Functionality
let cart = [];

function addToCart(item) {
    cart.push(item);
    updateCartDisplay();
}

function updateCartDisplay() {
    const cartElement = document.getElementById('cart');
    cartElement.innerHTML = ''; // Clear existing cart
    cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.textContent = item.name;
        cartElement.appendChild(itemElement);
    });
}

// Interactive Animations
const animatedElements = document.querySelectorAll('.animate-on-scroll');
window.addEventListener('scroll', () => {
    animatedElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            el.classList.add('fade-in');
        }
    });
});

