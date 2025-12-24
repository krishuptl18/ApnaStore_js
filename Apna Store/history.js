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
      const historyContainer = document.getElementById("history-container");

      function loadHistory() {
        const history = JSON.parse(localStorage.getItem("history")) || [];

        if (history.length === 0) {
          historyContainer.innerHTML =
            '<p class="text-center">No items have been removed from the cart yet.</p>';
          return;
        }

        history.reverse().forEach((item, index) => {
          const itemDiv = document.createElement("div");
          itemDiv.className = "history-item row align-items-center";

          const removedDate = new Date(item.removedAt).toLocaleString();

          itemDiv.innerHTML = `
            <div class="col-md-3">
              <img src="${item.thumbnail}" alt="${
            item.title
          }" class="img-fluid rounded">
            </div>
            <div class="col-md-6">
              <h5>${item.title}</h5>
              <p class="text-muted mb-1">${
                item.description || "No description."
              }</p>
              <span class="badge bg-secondary">$${item.price}</span>
              <div class="text-muted small mt-2">Removed on: ${removedDate}</div>
            </div>
            <div class="col-md-3 text-end">
              <button class="btn btn-success" onclick="restoreToCart(${
                history.length - 1 - index
              })">
                <i class="bi bi-arrow-counterclockwise"></i> Restore
              </button>
            </div>
          `;

          historyContainer.appendChild(itemDiv);
        });
      }

      function restoreToCart(index) {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const history = JSON.parse(localStorage.getItem("history")) || [];

        const itemToRestore = history.splice(index, 1)[0];
        delete itemToRestore.removedAt; // Optional: clean metadata

        cart.push(itemToRestore);
        localStorage.setItem("cart", JSON.stringify(cart));
        localStorage.setItem("history", JSON.stringify(history));

        loadHistory(); // Refresh view
      }

      function logout() {
        localStorage.removeItem("username");
        window.location.href = "login.html";
      }

      const username = localStorage.getItem("username");
      if (username) {
        document.getElementById("navbarUsername").textContent = username;
      }

      loadHistory();
   