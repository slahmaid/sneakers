/* --- CULT VIBE: HACKER TEXT EFFECT --- */
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";

function startHackerEffect(element) {
    if(element.dataset.hacking === "true") return;
    element.dataset.hacking = "true";
    
    // Use pre-stored value or current text if missing
    const originalText = element.dataset.value || element.innerText;
    
    let iteration = 0;
    let interval = setInterval(() => {
        element.innerText = originalText
            .split("")
            .map((letter, index) => {
                if(index < iteration) {
                    return originalText[index];
                }
                return letters[Math.floor(Math.random() * letters.length)];
            })
            .join("");
        
        if(iteration >= originalText.length) { 
            clearInterval(interval);
            element.dataset.hacking = "false";
            element.innerText = originalText; // Ensure clean finish
        }
        
        iteration += 1 / 2; // Speed of decoding
    }, 30);
}

// PRE-LOAD: Store original text immediately to prevent corruption
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('a, button, h2, h1, span').forEach(el => {
        // Only set if we manually added data-value in HTML, otherwise grab innerText
        if(!el.dataset.value && el.innerText.trim() !== "") {
            el.dataset.value = el.innerText;
        }
        
        // Add hover listener if it has a value
        if(el.dataset.value) {
            el.onmouseover = event => startHackerEffect(event.target);
        }
    });

    /* --- HORIZON REQUEST LOGIC --- */
    const requestBtn = document.getElementById('requestAccessBtn');
    const horizonForm = document.getElementById('horizonForm');

    if(requestBtn && horizonForm) {
        requestBtn.addEventListener('click', () => {
            requestBtn.style.display = 'none';
            horizonForm.style.display = 'flex';
        });

        horizonForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = horizonForm.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = "SIGNAL LOCKED";
            btn.style.background = "#fff";
            btn.style.color = "#000";
            setTimeout(() => {
                // Optional: Reset or leave as is
            }, 2000);
        });
    }
});

/* --- CULT VIBE: CUSTOM CURSOR --- */
const cursorDot = document.getElementById("cursorDot");
const cursorCircle = document.getElementById("cursorCircle");

if (window.matchMedia("(min-width: 900px)").matches) {
    window.addEventListener("mousemove", (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        if(cursorDot) {
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
        }

        if(cursorCircle) {
            cursorCircle.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        }
    });

    // Add hover class to body when over interactive elements
    document.querySelectorAll("a, button, .product-card, input").forEach(el => {
        el.addEventListener("mouseenter", () => document.body.classList.add("hovering"));
        el.addEventListener("mouseleave", () => document.body.classList.remove("hovering"));
    });
}

/* --- ENTRY GATEWAY --- */
const gateway = document.getElementById('gateway');
const enterBtn = document.getElementById('enterBtn');

if(gateway && enterBtn) {
    enterBtn.addEventListener('click', () => {
        gateway.classList.add('hidden');
        setTimeout(() => gateway.style.display = 'none', 800);
    });
}

/* --- STATE --- */
let cart = [];

/* --- ELEMENTS --- */
const els = {
    cartBtn: document.getElementById('cartBtn'),
    closeCartBtn: document.getElementById('closeCartBtn'),
    cartDropdown: document.getElementById('cartDropdown'),
    cartItems: document.getElementById('cartItems'),
    cartTotal: document.getElementById('cartTotal'),
    buyBtns: document.querySelectorAll('.buy-btn'),
    mainLogo: document.getElementById('mainLogo'),
    scrollIndicator: document.getElementById('scrollIndicator'),
    navHeader: document.getElementById('navHeader'),
    visionBg: document.getElementById('visionBg'),
    visionSection: document.getElementById('visionSection')
};

/* --- IMAGE SWITCHER LOGIC --- */
window.switchImg = (thumb) => {
    const card = thumb.closest('.product-card');
    const thumbIndex = Array.from(thumb.parentElement.children).indexOf(thumb);
    
    // Desktop Logic
    const images = card.querySelectorAll('.img-wrapper .product-img');
    images.forEach(img => img.classList.remove('active'));
    if(images[thumbIndex]) images[thumbIndex].classList.add('active');

    // Mobile Logic
    const wrapper = card.querySelector('.img-wrapper');
    const width = wrapper.offsetWidth;
    wrapper.scrollTo({ left: width * thumbIndex, behavior: 'smooth' });
    
    // Update Thumbnails
    card.querySelectorAll('.thumb-img').forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
};

/* --- CART LOGIC --- */
function toggleCart(forceOpen = false) {
    if (!els.cartDropdown) return;
    const isOpen = els.cartDropdown.classList.contains('open');
    if (forceOpen || !isOpen) {
        els.cartDropdown.classList.add('open');
        if(els.cartBtn) els.cartBtn.classList.add('active');
    } else {
        els.cartDropdown.classList.remove('open');
        if(els.cartBtn) els.cartBtn.classList.remove('active');
    }
}

function closeCart() {
    if (!els.cartDropdown) return;
    els.cartDropdown.classList.remove('open');
    if(els.cartBtn) els.cartBtn.classList.remove('active');
}

function updateCart() {
    if (!els.cartBtn || !els.cartTotal || !els.cartItems) return;
    
    const count = cart.reduce((acc, item) => acc + item.qty, 0);
    els.cartBtn.textContent = `CACHE (${count})`;
    els.cartBtn.dataset.value = `CACHE (${count})`; // Update hacker value

    const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    els.cartTotal.textContent = `$${total.toFixed(2)}`;

    els.cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        els.cartItems.innerHTML = '<div class="empty-msg">CACHE IS EMPTY. ACQUIRE ASSETS.</div>';
        return;
    }

    cart.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.classList.add('cart-item');
        itemEl.innerHTML = `
            <img src="${item.img}" class="cart-img" alt="${item.name}">
            <div class="cart-details">
                <h4 class="cart-name">${item.name}</h4>
                <p class="cart-price">$${item.price}</p>
                <div class="qty-selector">
                    <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                    <span class="qty-val">${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="delete-btn" onclick="removeItem(${item.id})">X</button>
        `;
        els.cartItems.appendChild(itemEl);
    });
}

function addItem(btn) {
    const card = btn.closest('.product-card');
    const id = parseInt(card.dataset.id);
    const exists = cart.find(i => i.id === id);
    const originalImg = card.dataset.img; 

    if (exists) {
        exists.qty++;
    } else {
        cart.push({
            id: id,
            name: card.dataset.name,
            price: parseFloat(card.dataset.price),
            img: originalImg, 
            qty: 1
        });
    }

    const oldText = btn.innerText;
    btn.innerText = "SECURED";
    btn.style.color = "#ff5ac4";
    setTimeout(() => { btn.innerText = "SECURE ASSET"; btn.style.color = "#fff"; }, 1000);

    updateCart();
    toggleCart(true); 
}

window.updateQty = (id, change) => {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) {
            if(confirm("PURGE ASSET?")) {
                cart = cart.filter(i => i.id !== id);
            } else {
                item.qty = 1;
            }
        }
        updateCart();
    }
};

window.removeItem = (id) => {
    cart = cart.filter(i => i.id !== id);
    updateCart();
};

/* --- LISTENERS --- */
if(els.cartBtn) {
    els.cartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleCart();
    });
}

if(els.closeCartBtn) {
    els.closeCartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeCart();
    });
}

if(els.cartDropdown) {
    els.cartDropdown.addEventListener('click', (e) => {
        e.stopPropagation(); 
    });
}

document.addEventListener('click', (e) => {
    if (els.cartDropdown && els.cartDropdown.classList.contains('open')) {
        closeCart();
    }
});

els.buyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        addItem(e.target);
    });
});

/* --- VISUAL EFFECTS --- */
let ticking = false;
function updateVisuals(scrollY) {
    const h = window.innerHeight;
    
    // Hero
    if (els.mainLogo) {
        const opacity = Math.max(0, Math.min(1, 1 - (scrollY / (h * 0.4))));
        els.mainLogo.style.opacity = opacity;
    }
    if (els.scrollIndicator) {
        const opacity = Math.max(0, Math.min(1, 1 - (scrollY / (h * 0.4))));
        els.scrollIndicator.style.opacity = opacity;
    }

    // Nav
    if (els.navHeader) {
        if(!els.navHeader.style.opacity || els.navHeader.style.opacity === "") {
             scrollY > (h * 0.3) ? els.navHeader.classList.add('visible') : els.navHeader.classList.remove('visible');
        }
    }

    // Parallax
    if (els.visionSection && els.visionBg) {
        const rect = els.visionSection.getBoundingClientRect();
        if (rect.top < h && rect.bottom > 0) {
            const dist = (h - rect.top) / (h + rect.height);
            els.visionBg.style.transform = `translateY(${(dist - 0.5) * 15}%) scale(1.1)`;
        }
    }
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => { updateVisuals(window.scrollY); ticking = false; });
        ticking = true;
    }
});

/* --- INIT --- */
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('reveal');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.product-card').forEach(card => observer.observe(card));
document.querySelectorAll('.timeline-node').forEach(node => observer.observe(node));

document.querySelectorAll('.protocol-header').forEach(h => {
    h.addEventListener('click', () => {
        const item = h.parentElement;
        const isActive = item.classList.contains('active');
        document.querySelectorAll('.protocol-item').forEach(i => i.classList.remove('active'));
        if (!isActive) item.classList.add('active');
    });
});

/* --- TIMELINE ACCORDION LOGIC --- */
document.querySelectorAll('.timeline-node').forEach(node => {
    node.addEventListener('click', () => {
        node.classList.toggle('active');
        const body = node.querySelector('.timeline-body');
        if (node.classList.contains('active')) {
            body.style.maxHeight = body.scrollHeight + "px";
        } else {
            body.style.maxHeight = 0;
        }
        document.querySelectorAll('.timeline-node').forEach(other => {
            if (other !== node && other.classList.contains('active')) {
                other.classList.remove('active');
                other.querySelector('.timeline-body').style.maxHeight = 0;
            }
        });
    });
});

/* --- COUNTDOWN LOGIC --- */
const countdownWrapper = document.getElementById('countdown');
if (countdownWrapper) {
    const dropDate = new Date();
    dropDate.setDate(dropDate.getDate() + 3); 

    function updateTimer() {
        const now = new Date().getTime();
        const distance = dropDate - now;

        if (distance < 0) {
            countdownWrapper.innerHTML = '<div class="time-val" style="font-size: 2rem; color: #fff; -webkit-text-stroke: 0;">DROP LIVE</div>';
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const format = (unit, label) => `
            <div class="time-unit">
                <span class="time-val">${unit < 10 ? '0'+unit : unit}</span>
                <span class="time-label">${label}</span>
            </div>
        `;

        countdownWrapper.innerHTML = 
            format(days, 'DAYS') + 
            format(hours, 'HRS') + 
            format(minutes, 'MINS') + 
            format(seconds, 'SECS');
    }
    setInterval(updateTimer, 1000);
    updateTimer(); 
}

updateVisuals(window.scrollY);