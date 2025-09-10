// Utility function to show alert inside the page
function showAlert(message, type = "success") {
    const alertBox = document.getElementById("alertBox");
    if (alertBox) {
        alertBox.textContent = message;
        alertBox.className = type; // apply .success or .error
        alertBox.style.display = "block";

        // Hide alert after 3 seconds
        setTimeout(() => {
            alertBox.style.display = "none";
        }, 3000);
    }
}

// ===== Login & Signup Logic =====
document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    // Handle Login
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const email = document.getElementById("loginEmail").value.trim();
            const password = document.getElementById("loginPassword").value.trim();

            if (email && password) {
                showAlert("Login Successful!", "success");
                setTimeout(() => {
                    window.location.href = "dashboard.html";
                }, 1500);
            } else {
                showAlert("Please enter valid credentials!", "error");
            }
        });
    }

    // Handle Signup
    if (signupForm) {
        signupForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const name = document.getElementById("signupName").value.trim();
            const email = document.getElementById("signupEmail").value.trim();
            const phone = document.getElementById("signupPhone").value.trim();
            const password = document.getElementById("signupPassword").value.trim();

            if (name && email && phone && password) {
                showAlert("Signup Successful!", "success");
                setTimeout(() => {
                    window.location.href = "dashboard.html";
                }, 1500);
            } else {
                showAlert("Please fill all fields!", "error");
            }
        });
    }
});

// ===== Dashboard Logic =====
document.addEventListener("DOMContentLoaded", function () {
    const activeReports = document.getElementById("activeReports");
    const recentUpdates = document.getElementById("recentUpdates");
    const trendingIssues = document.getElementById("trendingIssues");
    const leaderboard = document.getElementById("leaderboard");

    if (activeReports) {
        activeReports.textContent = "2 in progress, 1 fixed";
    }

    if (recentUpdates) {
        recentUpdates.innerHTML = `
            <li>Pothole near Market Street marked as Fixed ✅</li>
            <li>Garbage collection delayed in Zone 3 ⏳</li>
        `;
    }

    if (trendingIssues) {
        trendingIssues.innerHTML = `
            <li>⚡ Streetlight outage at Main Road <button>Upvote</button></li>
            <li>🚮 Garbage overflow at Park Colony <button>Upvote</button></li>
        `;
    }

    if (leaderboard) {
        leaderboard.innerHTML = `
            <p>You are <strong>#3</strong> in your area this week! 🏆</p>
        `;
    }
});

document.addEventListener("DOMContentLoaded", () => {
  // Example: Make category filter interactive
  const buttons = document.querySelectorAll(".categories button");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Example: Bottom nav navigation
  const navLinks = document.querySelectorAll(".bottom-nav a");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });
});


