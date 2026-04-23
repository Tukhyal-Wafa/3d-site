<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>NeoShop Future</title>
    <link rel="stylesheet" href="css/style.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
    <script src="js/app.js"></script>
</head>
<body>
    <div id="app">
        <header>
            <div class="logo">NeoShop Future</div>
            <nav>
                <button class="nav-tab active" data-section="home">Home</button>
                <button class="nav-tab" data-section="products">Products</button>
                <button class="nav-tab" data-section="about">About</button>
                <button class="nav-tab" data-section="contact">Contact</button>
                <button id="cart-btn">Cart (0)</button>
                <button id="auth-btn">Login</button>
            </nav>
        </header>
        <main id="main-content">
            <!-- Home Section -->
            <section id="home-section" class="section active">
                <div id="hero" class="glass-card">
                    <div class="hero-content">
                        <h1>Experience the Future of Smart Shopping</h1>
                        <p>Explore hyper-real product previews, live smart pricing, and an interactive 3D storefront.</p>
                        <button onclick="switchToSection('products')" class="hero-cta-btn">Explore Products</button>
                    </div>
                    <div id="three-canvas"></div>
                </div>
            </section>

            <!-- Products Section -->
            <section id="products-section" class="section">
                <div class="section-header">
                    <h1>Our Products</h1>
                    <p>Discover our cutting-edge technology products</p>
                </div>
                <div id="products-content">
                    <div class="product-filters">
                        <button class="filter-btn active" data-category="all">All Products</button>
                        <button class="filter-btn" data-category="audio">Smart Audio</button>
                        <button class="filter-btn" data-category="wearables">Wearables</button>
                        <button class="filter-btn" data-category="home">Home Tech</button>
                        <button class="filter-btn" data-category="gaming">Gaming</button>
                    </div>
                    <div id="product-grid" class="product-grid"></div>
                </div>
            </section>

            <!-- About Section -->
            <section id="about-section" class="section">
                <div class="section-header">
                    <h1>About NeoShop</h1>
                    <p>Revolutionizing the future of e-commerce</p>
                </div>
                <div class="about-content">
                    <div class="about-card glass-card">
                        <h3>🚀 Our Mission</h3>
                        <p>To create the most advanced and immersive shopping experience using cutting-edge 3D technology and AI-powered personalization.</p>
                    </div>
                    <div class="about-card glass-card">
                        <h3>💡 Innovation</h3>
                        <p>We combine augmented reality, 3D visualization, and smart pricing algorithms to deliver unprecedented shopping experiences.</p>
                    </div>
                    <div class="about-card glass-card">
                        <h3>🌟 Future Focus</h3>
                        <p>Our products are designed with the future in mind, featuring holographic interfaces, neural connectivity, and quantum computing integration.</p>
                    </div>
                </div>
            </section>

            <!-- Contact Section -->
            <section id="contact-section" class="section">
                <div class="section-header">
                    <h1>Contact Us</h1>
                    <p>Get in touch with our team</p>
                </div>
                <div class="contact-content">
                    <div class="contact-form-container glass-card">
                        <h3>Send us a message</h3>
                        <form id="contact-form" class="contact-form">
                            <div class="form-row">
                                <div class="form-group">
                                    <input type="text" id="contact-name" placeholder=" " required>
                                    <label for="contact-name">Name</label>
                                </div>
                                <div class="form-group">
                                    <input type="email" id="contact-email" placeholder=" " required>
                                    <label for="contact-email">Email</label>
                                </div>
                            </div>
                            <div class="form-group">
                                <input type="text" id="contact-subject" placeholder=" " required>
                                <label for="contact-subject">Subject</label>
                            </div>
                            <div class="form-group">
                                <textarea id="contact-message" placeholder=" " rows="5" required></textarea>
                                <label for="contact-message">Message</label>
                            </div>
                            <button type="submit" class="contact-submit-btn"><span>Send Message</span></button>
                        </form>
                    </div>
                    <div class="contact-info glass-card">
                        <h3>Get in Touch</h3>
                        <div class="contact-item">
                            <span class="contact-icon">📧</span>
                            <div>
                                <strong>Email</strong><br>
                                support@neoshop.com
                            </div>
                        </div>
                        <div class="contact-item">
                            <span class="contact-icon">📞</span>
                            <div>
                                <strong>Phone</strong><br>
                                +1 (555) 123-4567
                            </div>
                        </div>
                        <div class="contact-item">
                            <span class="contact-icon">📍</span>
                            <div>
                                <strong>Address</strong><br>
                                123 Future Street<br>
                                Tech City, TC 12345
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    </div>

    <!-- Modals -->
    <div id="auth-modal" class="modal">
        <div class="modal-content auth-modal-3d">
            <span class="close">&times;</span>
            <div class="auth-tabs">
                <button class="tab-btn active" data-tab="login">Login</button>
                <button class="tab-btn" data-tab="register">Register</button>
            </div>
            <div class="tab-content">
                <div id="login-tab" class="tab-pane active">
                    <h2>Login</h2>
                    <form id="login-form" class="auth-form">
                        <div class="form-group">
                            <input type="email" id="login-email" placeholder=" " required>
                            <label for="login-email">Email Address</label>
                        </div>
                        <div class="form-group">
                            <input type="password" id="login-password" placeholder=" " required>
                            <label for="login-password">Password</label>
                        </div>
                        <button type="submit" class="auth-submit-btn"><span>Login</span></button>
                    </form>
                </div>
                <div id="register-tab" class="tab-pane">
                    <h2>Register</h2>
                    <form id="register-form" class="auth-form">
                        <div class="form-group">
                            <input type="text" id="register-name" placeholder=" " required>
                            <label for="register-name">Full Name</label>
                        </div>
                        <div class="form-group">
                            <input type="email" id="register-email" placeholder=" " required>
                            <label for="register-email">Email Address</label>
                        </div>
                        <div class="form-group">
                            <input type="password" id="register-password" placeholder=" " required>
                            <label for="register-password">Password</label>
                        </div>
                        <button type="submit" class="auth-submit-btn"><span>Register</span></button>
                    </form>
                </div>
            </div>
        </div>
    </div>

    <div id="cart-modal" class="modal">
        <div class="modal-content cart-modal-3d">
            <span class="close">&times;</span>
            <h2>Your Cart</h2>
            <div id="cart-items"></div>
            <button id="checkout-btn" class="checkout-btn-3d">Checkout</button>
        </div>
    </div>
</body>
</html>
