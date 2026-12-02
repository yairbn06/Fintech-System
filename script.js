
/* =========================
   1. THEME SWITCHER
========================= */

const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

function updateThemeIcon() {
    const icon = document.body.classList.contains("dark")
        ? "sun"
        : "moon";

    themeToggle.innerHTML = `<i data-lucide="${icon}"></i>`;

    lucide.createIcons();
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    updateThemeIcon();

});


/* =========================
   2. FINANCIAL CHART
========================= */

const financeCanvas = document.getElementById("financeChart");

const financeChart = new Chart(financeCanvas, {

    type: "line",

    data: {
        labels: [
            "Jan", "Feb", "Mar", "Apr",
            "May", "Jun", "Jul", "Aug"
        ],

        datasets: [
            {
                label: "Income",

                data: [
                    4000, 5000, 4500, 6000,
                    5500, 7000, 6500, 8000
                ],

                borderColor: "#10B981",
                backgroundColor: "rgba(16,185,129,0.1)",
                fill: true,
                tension: 0.4
            },

            {
                label: "Expenses",

                data: [
                    2500, 3000, 2800, 3500,
                    3200, 4000, 3800, 4200
                ],

                borderColor: "#EF4444",
                tension: 0.4
            }
        ]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                position: "bottom"
            }
        }
    }

});


/* =========================
   3. CATEGORY CHART
========================= */

const categoryCanvas = document.getElementById("categoryChart");

const categoryChart = new Chart(categoryCanvas, {

    type: "doughnut",

    data: {

        labels: [
            "Housing",
            "Food",
            "Transport",
            "Shopping",
            "Other"
        ],

        datasets: [{
            data: [1200, 800, 400, 300, 250],

            backgroundColor: [
                "#10B981",
                "#3B82F6",
                "#F59E0B",
                "#8B5CF6",
                "#94A3B8"
            ],

            borderWidth: 0
        }]

    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                position: "bottom"
            }
        }
    }

});


/* =========================
   4. ICON INITIALIZATION
========================= */

lucide.createIcons();
