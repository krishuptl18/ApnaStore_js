const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
      if (loggedInUser && loggedInUser.name) {
        document.getElementById("modalName").textContent = loggedInUser.name;
        document.getElementById("modalEmail").textContent =
          loggedInUser.email || "N/A";
      }

      function logout() {
        localStorage.removeItem("loggedInUser");
        window.location.href = "login.html";
      }

      function editProfile() {
        alert("Profile editing functionality not implemented.");
      }

      // Dark mode logic
      const modeToggle = document.getElementById("modeToggle");
      if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        modeToggle.checked = true;
      }

      modeToggle.addEventListener("change", function () {
        if (this.checked) {
          document.body.classList.add("dark-mode");
          localStorage.setItem("theme", "dark");
        } else {
          document.body.classList.remove("dark-mode");
          localStorage.setItem("theme", "light");
        }
      });

      fetch("https://dummyjson.com/products")
        .then((res) => res.json())
        .then((data) => {
          const products = data.products;
          const container = document.getElementById("product-container");

          products.forEach((product) => {
            const col = document.createElement("div");
            col.className = "col-sm-6 col-md-4 col-lg-3 mb-4";

            col.innerHTML = `
              <div class="product-card">
                <img src="${product.thumbnail}" alt="${
              product.title
            }" class="product-img w-100">
                <div class="product-body">
                  <div class="d-flex justify-content-between align-items-center mb-2">
                    <span class="badge text-dark">⭐ ${product.rating}</span>
                    <span class="badge bg-success">$${product.price}</span>
                  </div>
                  <h5 class="product-title">${product.title}</h5>
                  <p class="product-description">${product.description.substring(
                    0,
                    90
                  )}...</p>
                  <button class="btn explore-btn mt-2" data-bs-toggle="modal" data-bs-target="#productModal" onclick='showProduct(${
                    product.id
                  })'>Explore</button>
                  <button class="btn btn-dark mt-2 w-100" onclick='addToCartRedirect(${JSON.stringify(
                    product
                  )})'>Add to Cart</button>
                </div>
              </div>
            `;
            container.appendChild(col);
          });
        });

      function showProduct(productId) {
        fetch(`https://dummyjson.com/products/${productId}`)
          .then((res) => res.json())
          .then((product) => {
            document.getElementById("modalImage").src = product.thumbnail;
            document.getElementById("modalTitle").textContent = product.title;
            document.getElementById(
              "modalPrice"
            ).textContent = `$${product.price}`;
            document.getElementById("modalRating").textContent =
              "⭐ " + product.rating;
            document.getElementById("modalDescription").textContent =
              product.description;
            document.getElementById(
              "modalQR"
            ).src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://dummyjson.com/products/${product.id}`;

            fetch(`https://dummyjson.com/comments?postId=${productId}`)
              .then((res) => res.json())
              .then((data) => {
                const comment = data.comments[0];
                document.getElementById("modalReviewer").textContent =
                  comment?.user?.username || "Anonymous";
                document.getElementById("modalComment").textContent =
                  comment?.body || "No comment available.";
              })
              .catch(() => {
                document.getElementById("modalReviewer").textContent =
                  "Anonymous";
                document.getElementById("modalComment").textContent =
                  "No comments available.";
              });
          });
      }

      function addToCartRedirect(product) {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        const exists = cart.find((item) => item.id === product.id);

        if (!exists) {
          cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            thumbnail: product.thumbnail,
            description: product.description,
          });
          localStorage.setItem("cart", JSON.stringify(cart));
        }
        window.location.href = "add to cart.html";
      }
      function toggleDarkMode() {
        document.body.classList.toggle("dark-mode");
      }
   