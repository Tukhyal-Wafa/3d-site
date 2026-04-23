$(document).ready(function () {
  let user = null;
  let cart = [];
  let products = [];
  let token = localStorage.getItem("neo_token") || "";

  // Initialize 3D scene
  initThreeJS();

  // Load initial content
  loadHome();

  // Navigation tabs
  $(".nav-tab").click(function () {
    const sectionName = $(this).data("section");
    switchToSection(sectionName);
  });

  // Auth modal
  $("#auth-btn").click(function () {
    $("#auth-modal").addClass("show");
  });

  $(".close").click(function () {
    $(".modal").removeClass("show");
  });

  // Tab functionality
  $(".tab-btn").click(function () {
    const tabName = $(this).data("tab");

    // Update tab buttons
    $(".tab-btn").removeClass("active");
    $(this).addClass("active");

    // Update tab content
    $(".tab-pane").removeClass("active");
    $("#" + tabName + "-tab").addClass("active");
  });

  // Login form submission
  $("#login-form").submit(function (e) {
    e.preventDefault();
    const $btn = $(this).find(".auth-submit-btn");
    $btn.addClass("loading").prop("disabled", true);

    const data = {
      email: $("#login-email").val(),
      password: $("#login-password").val(),
    };

    $.ajax({
      url: "api/auth/login.php",
      method: "POST",
      data: data,
      dataType: "json",
      success: function (response) {
        $btn.removeClass("loading").prop("disabled", false);
        if (response.success) {
          token = response.token;
          user = response.user;
          localStorage.setItem("neo_token", token);
          updateUI();
          $("#auth-modal").removeClass("show");
          loadHome();
          alert("Login successful! Welcome back, " + user.name);
        } else {
          alert(response.message || "Login failed");
        }
      },
      error: function (xhr, status, error) {
        $btn.removeClass("loading").prop("disabled", false);
        console.error("Login error:", xhr.responseText);
        alert("Network error. Please try again.");
      },
    });
  });

  // Register form submission
  $("#register-form").submit(function (e) {
    e.preventDefault();
    const $btn = $(this).find(".auth-submit-btn");
    $btn.addClass("loading").prop("disabled", true);

    const data = {
      name: $("#register-name").val(),
      email: $("#register-email").val(),
      password: $("#register-password").val(),
    };

    $.ajax({
      url: "api/auth/register.php",
      method: "POST",
      data: data,
      dataType: "json",
      success: function (response) {
        $btn.removeClass("loading").prop("disabled", false);
        if (response.success) {
          // Auto-switch to login tab after successful registration
          $('.tab-btn[data-tab="login"]').click();
          alert(response.message || "Registration successful! Please login.");
        } else {
          alert(response.message || "Registration failed");
        }
      },
      error: function (xhr, status, error) {
        $btn.removeClass("loading").prop("disabled", false);
        console.error("Registration error:", xhr.responseText);
        alert("Network error. Please try again.");
      },
    });
  });

  // Contact form submission
  $("#contact-form").submit(function (e) {
    e.preventDefault();
    const $btn = $(this).find(".contact-submit-btn");
    $btn.addClass("loading").prop("disabled", true);

    const data = {
      name: $("#contact-name").val(),
      email: $("#contact-email").val(),
      subject: $("#contact-subject").val(),
      message: $("#contact-message").val(),
    };

    // Simulate form submission (in real app, send to server)
    setTimeout(function () {
      $btn.removeClass("loading").prop("disabled", false);
      alert("Thank you for your message! We'll get back to you soon.");
      $("#contact-form")[0].reset();
    }, 2000);
  });

  // Product filters
  $(".filter-btn").click(function () {
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");
    const category = $(this).data("category");
    filterProducts(category);
  });

  // Cart modal
  $("#cart-btn").click(function () {
    loadCart();
    $("#cart-modal").addClass("show");
  });

  $("#checkout-btn").click(function () {
    if (!user) {
      $("#auth-modal").addClass("show");
      $("#cart-modal").removeClass("show");
      return;
    }
    alert("Checkout functionality would be implemented here");
  });

  function switchToSection(sectionName) {
    // Update navigation
    $(".nav-tab").removeClass("active");
    $(`.nav-tab[data-section="${sectionName}"]`).addClass("active");

    // Update sections
    $(".section").removeClass("active");
    $(`#${sectionName}-section`).addClass("active");

    // Load section content
    if (sectionName === "products") {
      loadProducts();
    }
  }

  function loadHome() {
    $.ajax({
      url: "api/products.php",
      success: function (data) {
        products = data;
        renderHome();
      },
    });
  }

  function loadProducts() {
    if (products.length === 0) {
      $.ajax({
        url: "api/products.php",
        success: function (data) {
          products = data;
          renderProducts();
        },
      });
    } else {
      renderProducts();
    }
  }

  function renderHome() {
    // Home section is already rendered in HTML
  }

  function renderProducts() {
    let html = "";

    products.forEach((product) => {
      html += `
                <div class="product-card glass-card">
                    <img src="${product.image_url || "https://via.placeholder.com/300"}" alt="${product.name}">
                    <div class="content">
                        <h3>${product.name}</h3>
                        <p>${product.description}</p>
                        <p class="price">$${product.price}</p>
                        <button onclick="addToCart(${product.id})">Add to Cart</button>
                    </div>
                </div>
            `;
    });

    $("#product-grid").html(html);
  }

  function filterProducts(category) {
    let filteredProducts = products;

    if (category !== "all") {
      // Map category names to IDs
      const categoryMap = {
        audio: 1, // Smart Audio
        wearables: 2, // Wearables
        home: 3, // Home Tech
        gaming: 4, // Gaming
      };

      filteredProducts = products.filter(
        (product) => product.category_id === categoryMap[category],
      );
    }

    let html = "";
    filteredProducts.forEach((product) => {
      html += `
                <div class="product-card glass-card">
                    <img src="${product.image_url || "https://via.placeholder.com/300"}" alt="${product.name}">
                    <div class="content">
                        <h3>${product.name}</h3>
                        <p>${product.description}</p>
                        <p class="price">$${product.price}</p>
                        <button onclick="addToCart(${product.id})">Add to Cart</button>
                    </div>
                </div>
            `;
    });

    $("#product-grid").html(html);
  }

  window.switchToSection = switchToSection;

  window.loadProducts = function () {
    switchToSection("products");
  };

  window.addToCart = function (productId) {
    if (!user) {
      $("#auth-modal").addClass("show");
      return;
    }
    $.ajax({
      url: "api/cart/add.php",
      method: "POST",
      data: { product_id: productId, token: token },
      success: function (response) {
        if (response.success) {
          loadCart();
          alert("Added to cart");
        } else {
          alert(response.message);
        }
      },
    });
  };

  function loadCart() {
    if (!user) return;
    $.ajax({
      url: "api/cart.php",
      data: { token: token },
      success: function (data) {
        cart = data;
        renderCart();
      },
    });
  }

  function renderCart() {
    let html = "";
    let total = 0;
    cart.forEach((item) => {
      html += `
                <div class="cart-item">
                    <img src="${item.image_url || "https://via.placeholder.com/100"}" alt="${item.name}" style="width:50px; height:50px;">
                    <div>
                        <h4>${item.name}</h4>
                        <p>Qty: ${item.quantity} - $${item.total}</p>
                    </div>
                </div>
            `;
      total += parseFloat(item.total);
    });
    html += `<p>Total: $${total.toFixed(2)}</p>`;
    $("#cart-items").html(html);
    $("#cart-btn").text(`Cart (${cart.length})`);
  }

  function renderAdminPanel() {
    return `
            <div class="admin-section glass-card">
                <h3>Admin Dashboard</h3>
                <p>Manage products, users, and orders here.</p>
                <button onclick="loadUsers()">View Users</button>
                <button onclick="loadOrders()">View Orders</button>
            </div>
        `;
  }

  window.loadUsers = function () {
    $.ajax({
      url: "api/admin/users.php",
      data: { token: token },
      success: function (data) {
        let html =
          "<h3>Users</h3><table><tr><th>Name</th><th>Email</th><th>Role</th></tr>";
        data.forEach((user) => {
          html += `<tr><td>${user.name}</td><td>${user.email}</td><td>${user.role}</td></tr>`;
        });
        html += "</table>";
        $("#admin-panel").html(html);
      },
    });
  };

  window.loadOrders = function () {
    $.ajax({
      url: "api/admin/orders.php",
      data: { token: token },
      success: function (data) {
        let html =
          "<h3>Orders</h3><table><tr><th>ID</th><th>User</th><th>Total</th><th>Status</th></tr>";
        data.forEach((order) => {
          html += `<tr><td>${order.id}</td><td>${order.customer_name}</td><td>$${order.total_price}</td><td>${order.status}</td></tr>`;
        });
        html += "</table>";
        $("#admin-panel").html(html);
      },
    });
  };

  function updateUI() {
    if (user) {
      $("#auth-btn")
        .text("Logout")
        .click(function () {
          user = null;
          token = "";
          localStorage.removeItem("neo_token");
          updateUI();
          location.reload();
        });
    } else {
      $("#auth-btn")
        .text("Login")
        .off("click")
        .click(function () {
          $("#auth-modal").addClass("show");
        });
    }
  }

  updateUI();
});

function initThreeJS() {
  const canvas = document.getElementById("three-canvas");
  if (!canvas) return;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    75,
    canvas.clientWidth / canvas.clientHeight,
    0.1,
    1000,
  );
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  canvas.appendChild(renderer.domElement);

  const geometry = new THREE.TorusKnotGeometry(1, 0.4, 100, 16);
  const material = new THREE.MeshStandardMaterial({
    color: 0x00d4ff,
    emissive: 0x001122,
  });
  const torusKnot = new THREE.Mesh(geometry, material);
  scene.add(torusKnot);

  const light = new THREE.PointLight(0xffffff, 1, 100);
  light.position.set(10, 10, 10);
  scene.add(light);

  camera.position.z = 5;

  function animate() {
    requestAnimationFrame(animate);
    torusKnot.rotation.x += 0.01;
    torusKnot.rotation.y += 0.01;
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener("resize", () => {
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  });
}
