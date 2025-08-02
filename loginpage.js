let signup = document.querySelector(".signup");
        let login = document.querySelector(".login");
        let slider = document.querySelector(".slider");
        let formSection = document.querySelector(".form-section");

        signup.addEventListener("click", () => {
            slider.classList.add("moveslider");
            formSection.classList.add("form-section-move");
        });

        login.addEventListener("click", () => {
            slider.classList.remove("moveslider");
            formSection.classList.remove("form-section-move");
        });

        function validateEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }

        document.querySelector(".login-box").addEventListener("submit", function (event) {
            event.preventDefault();
            let email = document.getElementById("login-email").value;
            let password = document.getElementById("login-password").value;
            let error = document.getElementById("login-error");

            if (!validateEmail(email) || password.length < 6) {
                error.innerText = "Invalid Email or Password (min 6 chars)";
                error.style.display = "block";
            } else {
                error.style.display = "none";
                alert("Login Successful! Welcome back.");
            }
        });

        document.querySelector(".signup-box").addEventListener("submit", function (event) {
            event.preventDefault();
            let email = document.getElementById("signup-email").value;
            let password = document.getElementById("signup-password").value;
            let error = document.getElementById("signup-error");

            if (!validateEmail(email) || password.length < 6) {
                error.innerText = "Invalid Email or Password (min 6 chars)";
                error.style.display = "block";
            } else {
                error.style.display = "none";
                alert("Signup Successful! Your account has been created.");
            }
        });

        document.querySelector(".login-box").addEventListener("submit", async function (event) {
            event.preventDefault();
            
            let email = document.getElementById("login-email").value;
            let password = document.getElementById("login-password").value;
            let error = document.getElementById("login-error");
        
            let response = await fetch("http://localhost:5000/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });
        
            let data = await response.json();
            
            if (response.ok) {
                localStorage.setItem("token", data.token);
                alert("Login Successful!");
            } else {
                error.innerText = data.error;
                error.style.display = "block";
            }
        });
        
        document.querySelector(".signup-box").addEventListener("submit", async function (event) {
            event.preventDefault();
            
            let name = document.getElementById("signup-name").value;
            let email = document.getElementById("signup-email").value;
            let password = document.getElementById("signup-password").value;
            let error = document.getElementById("signup-error");
        
            let response = await fetch("http://localhost:5000/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password })
            });
        
            let data = await response.json();
            
            if (response.ok) {
                alert("Signup Successful!");
            } else {
                error.innerText = data.error;
                error.style.display = "block";
            }
        });
        