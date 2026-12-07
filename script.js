document.addEventListener('DOMContentLoaded', () => {
    
    /* =========================================
       1. Mobile Menu Toggle
       ========================================= */
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    function closeMobileMenu(shouldFocus = false) {
        if (mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
            mobileMenu.setAttribute('aria-expanded', 'false');
            if (shouldFocus) {
                mobileMenu.focus();
            }
        }
    }

    // Toggle menu
    mobileMenu.addEventListener('click', () => {
        const isActive = mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
        mobileMenu.setAttribute('aria-expanded', isActive);
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (mobileMenu.classList.contains('active') && !mobileMenu.contains(e.target) && !navMenu.contains(e.target)) {
            closeMobileMenu();
        }
    });

    /* =========================================
       3.1 Scrollspy (Highlight Active Nav Link)
       ========================================= */
    const sections = document.querySelectorAll('section[id]');

    const scrollspyOptions = {
        threshold: 0.2,
        rootMargin: "0px 0px -50% 0px"
    };

    const scrollspyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    link.removeAttribute('aria-current');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                        link.setAttribute('aria-current', 'page');
                    }
                });
            }
        });
    }, scrollspyOptions);

    sections.forEach(section => {
        scrollspyObserver.observe(section);
    });

    /* =========================================
       2. Sticky Navbar & Back to Top on Scroll
       ========================================= */
    const navbar = document.querySelector('.navbar');
    const backToTopBtn = document.getElementById('backToTop');
    const mainContent = document.getElementById('main-content');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            navbar.style.padding = '15px 0';
        } else {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '20px 0';
        }

        if (backToTopBtn) {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            if (mainContent) {
                mainContent.focus();
            }
        });
    }

    /* =========================================
       3. Scroll Reveal Animations (Intersection Observer)
       ========================================= */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    /* =========================================
       4. Menu Filtering
       ========================================= */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');
    const menuFilterStatus = document.getElementById('menu-filter-status');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            // Add active class to clicked button
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');

            const filterValue = btn.getAttribute('data-filter');
            let visibleCount = 0;

            menuCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.classList.remove('hide');
                    card.classList.add('show');
                    visibleCount++;
                } else {
                    card.classList.add('hide');
                    card.classList.remove('show');
                }
            });

            if (menuFilterStatus) {
                const categoryName = btn.textContent.trim();
                menuFilterStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'item' : 'items'} in ${categoryName}.`;
            }
        });
    });

    /* =========================================
       5. Menu Data (For Modal)
       ========================================= */
    const menuData = {
        1: {
            title: "Fresh Garden Salad",
            price: "$12.99",
            desc: "A refreshing mix of organic greens, cherry tomatoes, cucumbers, and red onions, tossed in our signature balsamic vinaigrette.",
            ingredients: "Mixed Greens, Cherry Tomatoes, Cucumber, Red Onion, Balsamic Vinaigrette",
            nutrition: "Calories: 150 | Protein: 2g | Carbs: 10g | Fat: 12g",
            img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        },
        2: {
            title: "Tomato Bruschetta",
            price: "$9.50",
            desc: "Grilled artisanal bread rubbed with garlic and topped with diced vine-ripened tomatoes, fresh basil, and extra virgin olive oil.",
            ingredients: "Baguette, Tomatoes, Garlic, Basil, Olive Oil, Balsamic Glaze",
            nutrition: "Calories: 220 | Protein: 6g | Carbs: 30g | Fat: 9g",
            img: "https://images.unsplash.com/photo-1541529086526-db283c563270?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        },
        3: {
            title: "Gourmet Beef Burger",
            price: "$18.50",
            desc: "Juicy Angus beef patty grilled to perfection, topped with aged cheddar, caramelized onions, lettuce, and tomato on a brioche bun.",
            ingredients: "Angus Beef, Cheddar Cheese, Brioche Bun, Caramelized Onions, Lettuce, Tomato",
            nutrition: "Calories: 850 | Protein: 45g | Carbs: 50g | Fat: 55g",
            img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        },
        4: {
            title: "Italian Pizza",
            price: "$22.00",
            desc: "Authentic Neapolitan-style pizza with San Marzano tomato sauce, fresh mozzarella di bufala, basil, and a drizzle of olive oil.",
            ingredients: "Pizza Dough, San Marzano Tomatoes, Mozzarella, Basil, Olive Oil",
            nutrition: "Calories: 900 | Protein: 35g | Carbs: 110g | Fat: 30g",
            img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        },
        5: {
            title: "Grilled Ribeye Steak",
            price: "$35.00",
            desc: "Premium cut ribeye steak seasoned with herbs and grilled to your liking. Served with garlic mashed potatoes and seasonal vegetables.",
            ingredients: "Ribeye Steak, Rosemary, Thyme, Garlic, Butter, Potatoes, Seasonal Veggies",
            nutrition: "Calories: 950 | Protein: 60g | Carbs: 35g | Fat: 65g",
            img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        },
        6: {
            title: "New York Cheesecake",
            price: "$8.99",
            desc: "Rich and creamy New York-style cheesecake on a buttery graham cracker crust, topped with fresh berry compote.",
            ingredients: "Cream Cheese, Sugar, Eggs, Graham Crackers, Butter, Mixed Berries",
            nutrition: "Calories: 450 | Protein: 8g | Carbs: 40g | Fat: 28g",
            img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        },
        7: {
            title: "Chocolate Brownie",
            price: "$7.50",
            desc: "Warm, fudgy chocolate brownie served with a scoop of vanilla bean ice cream and drizzled with chocolate sauce.",
            ingredients: "Cocoa Powder, Flour, Sugar, Butter, Eggs, Vanilla Ice Cream",
            nutrition: "Calories: 500 | Protein: 6g | Carbs: 65g | Fat: 25g",
            img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        },
        8: {
            title: "Signature Cocktails",
            price: "$15.00",
            desc: "Expertly crafted cocktails using premium spirits, fresh juices, and house-made syrups. Ask your server for the daily special.",
            ingredients: "Premium Spirits, Fresh Fruit Juices, House Syrups, Garnishes",
            nutrition: "Calories: 200-300 (varies) | Alcohol Content: varies",
            img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        },
        9: {
            title: "Fresh Lemonade",
            price: "$5.00",
            desc: "Refreshing homemade lemonade made with freshly squeezed lemons, a touch of cane sugar, and fresh mint leaves.",
            ingredients: "Lemons, Water, Cane Sugar, Mint, Ice",
            nutrition: "Calories: 120 | Protein: 0g | Carbs: 32g | Fat: 0g",
            img: "https://images.unsplash.com/photo-1437418747212-8d9709afab22?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
        }
    };

    /* =========================================
       6. Modal Functionality
       ========================================= */
    const modal = document.getElementById('itemModal');
    const closeModal = document.querySelector('.close-modal');
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const modalPrice = document.getElementById('modalPrice');
    const modalDesc = document.getElementById('modalDesc');
    const modalIngredients = document.getElementById('modalIngredients');
    const modalNutrition = document.getElementById('modalNutrition');
    const modalAddBtn = document.getElementById('modalAddBtn');
    let lastFocusedElement;

    // Open Modal
    document.querySelectorAll('.btn-details').forEach(btn => {
        btn.addEventListener('click', () => {
            lastFocusedElement = document.activeElement;
            const id = btn.getAttribute('data-id');
            const data = menuData[id];
            
            if (data) {
                modalImg.src = data.img;
                modalImg.alt = data.title;
                modalTitle.innerText = data.title;
                modalPrice.innerText = data.price;
                modalDesc.innerText = data.desc;
                modalIngredients.innerText = data.ingredients;
                modalNutrition.innerText = data.nutrition;
                
                // Update Add Button in Modal
                modalAddBtn.setAttribute('data-id', id);
                modalAddBtn.setAttribute('data-title', data.title);
                modalAddBtn.setAttribute('data-price', data.price.replace('$', ''));
                modalAddBtn.setAttribute('aria-label', `Add ${data.title} to Order`);

                modal.style.display = 'block';
                closeModal.focus();
                document.body.style.overflow = 'hidden'; // Disable scrolling
            }
        });
    });

    // Close Modal
    function hideModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Enable scrolling
        if (lastFocusedElement) {
            lastFocusedElement.focus();
        }
    }

    // Modal Focus Trapping
    modal.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            const focusables = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
            if (focusables.length === 0) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey) {
                if (document.activeElement === first) {
                    last.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === last) {
                    first.focus();
                    e.preventDefault();
                }
            }
        }
    });

    closeModal.addEventListener('click', hideModal);

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            hideModal();
        }
    });

    // Focus trapping inside modal
    modal.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab') return;

        const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) { // Shift + Tab
            if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            }
        } else { // Tab
            if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    });

    // Escape key to close modal or mobile menu
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (modal.style.display === 'block') {
                hideModal();
            } else if (mobileMenu.classList.contains('active')) {
                closeMobileMenu(true);
            }
        }
    });

    /* =========================================
       7. Cart Functionality
       ========================================= */
    let cartCount = 0;
    const cartCountEl = document.querySelector('.cart-count');
    const cartBtn = document.getElementById('cartBtn');

    function addToCart(title, price) {
        cartCount++;
        cartCountEl.innerText = cartCount;
        
        // Update ARIA label for better accessibility
        cartBtn.setAttribute('aria-label', `View Order Cart - ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`);

        // Simple visual feedback
        cartBtn.classList.add('bump');
        setTimeout(() => {
            cartBtn.classList.remove('bump');
        }, 300);

        showToast(`Added to Order: ${title} - $${price}`);
    }

    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            if (cartCount === 0) {
                showToast('Your order cart is currently empty.');
            } else {
                showToast(`Your order cart contains ${cartCount} ${cartCount === 1 ? 'item' : 'items'}.`);
            }
        });
    }

    // Add to Cart Buttons (Card & Modal)
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-add, #modalAddBtn');
        if (btn) {
            const title = btn.getAttribute('data-title');
            const price = btn.getAttribute('data-price');
            addToCart(title, price);
            
            // Temporary inline visual and ARIA feedback for card buttons
            if (btn.classList.contains('btn-add') && !btn.classList.contains('added')) {
                const originalText = btn.textContent;
                const originalAriaLabel = btn.getAttribute('aria-label');

                btn.classList.add('added');
                btn.textContent = 'Added ✓';
                btn.setAttribute('aria-label', `${title} added to order`);

                setTimeout(() => {
                    btn.classList.remove('added');
                    btn.textContent = originalText;
                    if (originalAriaLabel) {
                        btn.setAttribute('aria-label', originalAriaLabel);
                    } else {
                        btn.removeAttribute('aria-label');
                    }
                }, 1200);
            }

            // If added from modal, close modal
            if (btn.id === 'modalAddBtn') {
                hideModal();
            }
        }
    });

    /* =========================================
       8. Contact Form Validation
       ========================================= */
    const form = document.getElementById('reservationForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const messageCounter = document.getElementById('message-counter');

    // Initialize/Update message character counter
    function updateMessageCounter() {
        if (messageInput && messageCounter) {
            const limit = messageInput.getAttribute('maxlength') || 500;
            const currentLength = messageInput.value.length;
            messageCounter.textContent = `${currentLength} / ${limit}`;
        }
    }

    if (messageInput) {
        // Handle initial value (e.g. on browser autocomplete/restore)
        updateMessageCounter();
        messageInput.addEventListener('input', updateMessageCounter);
    }

    if (form) {
        [nameInput, emailInput, messageInput].forEach(input => {
            input.addEventListener('input', () => {
                if (input.parentElement.classList.contains('error')) {
                    if (input.id === 'email') {
                        if (input.value.trim() !== '' && isValidEmail(input.value)) setSuccess(input);
                    } else if (input.value.trim() !== '') setSuccess(input);
                }
            });
        });
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            let firstInvalidInput = null;

            if (nameInput.value.trim() === '') {
                setError(nameInput);
                isValid = false;
                if (!firstInvalidInput) firstInvalidInput = nameInput;
            } else {
                setSuccess(nameInput);
            }

            if (emailInput.value.trim() === '' || !isValidEmail(emailInput.value)) {
                setError(emailInput);
                isValid = false;
                if (!firstInvalidInput) firstInvalidInput = emailInput;
            } else {
                setSuccess(emailInput);
            }

            if (messageInput.value.trim() === '') {
                setError(messageInput);
                isValid = false;
                if (!firstInvalidInput) firstInvalidInput = messageInput;
            } else {
                setSuccess(messageInput);
            }

            if (!isValid) {
                showToast('Please fill out all required fields correctly.');
                if (firstInvalidInput) {
                    firstInvalidInput.focus();
                }
                return;
            }

            const btn = form.querySelector('button');
            const originalContent = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true" style="margin-right: 8px;"></i> Sending...';
            btn.disabled = true;
            setTimeout(() => {
                showToast('Thank you! Your message has been sent successfully.');
                form.reset();
                updateMessageCounter(); // Sync counter after reset
                btn.innerHTML = originalContent;
                btn.disabled = false;
                [nameInput, emailInput, messageInput].forEach(input => {
                    input.parentElement.classList.remove('success');
                    input.setAttribute('aria-invalid', 'false');
                });
            }, 1500);
        });
    }

    function setError(input) {
        input.parentElement.classList.add('error');
        input.parentElement.classList.remove('success');
        input.setAttribute('aria-invalid', 'true');
    }

    function setSuccess(input) {
        input.parentElement.classList.remove('error');
        input.parentElement.classList.add('success');
        input.setAttribute('aria-invalid', 'false');
    }

    function isValidEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    // Toast Notification System
    function showToast(message) {
        let container = document.querySelector('.toast-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container';
            document.body.appendChild(container);
        }
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        toast.textContent = message;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }

});