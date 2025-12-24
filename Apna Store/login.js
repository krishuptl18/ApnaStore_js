     function flip() {
        document.getElementById("flipCard").classList.toggle("flipped");
      }

      // Register: store in localStorage
      document
        .getElementById("registerForm")
        .addEventListener("submit", function (e) {
          e.preventDefault();
          const name = document.getElementById("regName").value;
          const email = document.getElementById("regEmail").value;
          const password = document.getElementById("regPassword").value;

          const user = { name, email, password };

          let users = JSON.parse(localStorage.getItem("users")) || [];
          users.push(user);
          localStorage.setItem("users", JSON.stringify(users));
          alert("Registered successfully!");

          document.getElementById("registerForm").reset();
          flip(); // flip back to login
        });

      // Login: store active user
      function login() {
        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(
          (u) => u.email === email && u.password === password
        );

        if (user) {
          alert("Login successful! Welcome, " + user.name);
          localStorage.setItem("loggedInUser", JSON.stringify(user));
          window.location.href = "dashboard.html";
        } else {
          alert("Invalid credentials!");
        }
      }
  