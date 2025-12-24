    const cartContainer = document.getElementById("cart-container");
    const cartSummary = document.getElementById("cart-summary");

    function loadCart() {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      cartContainer.innerHTML = "";
      let total = 0;

      if (cart.length === 0) {
        cartContainer.innerHTML = '<p class="text-center">Your cart is empty.</p>';
        cartSummary.innerHTML = "";
        return;
      }

      cart.forEach((item, index) => {
        total += item.price;

        const itemDiv = document.createElement("div");
        itemDiv.className = "cart-item row align-items-center";

        itemDiv.innerHTML = `
          <div class="col-md-3">
            <img src="${item.thumbnail}" alt="${item.title}" class="img-fluid rounded">
          </div>
          <div class="col-md-6">
            <h5>${item.title}</h5>
            <p class="text-muted mb-2">${item.description || "No description."}</p>
            <span class="badge bg-success">$${item.price}</span>
          </div>
          <div class="col-md-3 text-end">
            <button class="btn btn-outline-danger me-2" onclick="removeFromCart(${index})">
              <i class="bi bi-x-circle"></i> Remove
            </button>
            <button class="btn btn-danger" onclick="deleteFromCart(${index})">
              <i class="bi bi-trash-fill"></i> Delete
            </button>
          </div>
        `;

        cartContainer.appendChild(itemDiv);
      });

      cartSummary.innerHTML = `Total: $${total.toFixed(2)}`;
    }

    // REMOVE: Save to history and delete from cart
    function removeFromCart(index) {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      const removedItem = cart.splice(index, 1)[0];

      const history = JSON.parse(localStorage.getItem("history")) || [];
      history.push({ ...removedItem, removedAt: new Date().toISOString() });

      localStorage.setItem("cart", JSON.stringify(cart));
      localStorage.setItem("history", JSON.stringify(history));
      loadCart();
    }

    // DELETE: Remove permanently without saving to history
    function deleteFromCart(index) {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      loadCart();
    }

    function logout() {
      localStorage.removeItem("loggedInUser");
      window.location.href = "login.html";
    }

    function editProfile() {
      alert("Profile editing not implemented.");
    }

    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (loggedInUser) {
      document.getElementById("modalName").textContent = loggedInUser.name || "Guest";
      document.getElementById("modalEmail").textContent = loggedInUser.email || "guest@example.com";
    }

    loadCart();
