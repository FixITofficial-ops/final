/* =========================================================
   FIXIT — MAINTENANCE PAGE JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".maintenance-card");
    const searchInput = document.getElementById("maintenanceSearch");
    const filterButtons = document.querySelectorAll(".filter-btn");

    const progressFill = document.querySelector(".progress-fill");
    const progressNumber = document.querySelector(".progress-number strong");
    const progressText = document.querySelector(".progress-container p span");

    const noResults = document.querySelector(".no-results");

    const nextTipButton = document.getElementById("nextTip");
    const startButton = document.getElementById("startMaintenance");


    /* =====================================================
       1. LOAD SAVED COMPLETED TASKS
    ===================================================== */

    let completedTasks =
        JSON.parse(localStorage.getItem("fixitMaintenanceProgress")) || [];


    cards.forEach(card => {

        const taskId = card.dataset.id;

        if (completedTasks.includes(taskId)) {

            markCardComplete(card, false);

        }

    });


    /* =====================================================
       2. UPDATE PROGRESS
    ===================================================== */

    function updateProgress() {

        const total = cards.length;

        const completed = document.querySelectorAll(
            ".maintenance-card.completed"
        ).length;

        const percentage =
            total === 0
                ? 0
                : Math.round((completed / total) * 100);


        if (progressFill) {

            progressFill.style.width = `${percentage}%`;

        }


        if (progressNumber) {

            progressNumber.textContent = `${percentage}%`;

        }


        if (progressText) {

            progressText.textContent =
                `${completed} of ${total} maintenance tasks completed`;

        }


        /* Save progress */

        localStorage.setItem(
            "fixitMaintenanceProgress",
            JSON.stringify(
                [...document.querySelectorAll(".maintenance-card.completed")]
                    .map(card => card.dataset.id)
            )
        );


        /* Completion message */

        if (percentage === 100) {

            showCompletionMessage();

        }

    }


    /* =====================================================
       3. MARK TASK COMPLETE
    ===================================================== */

    function markCardComplete(card, save = true) {

        card.classList.toggle("completed");

        const button =
            card.querySelector(".complete-btn");

        if (!button) return;


        const isCompleted =
            card.classList.contains("completed");


        if (isCompleted) {

            button.innerHTML =
                '<i class="fa-solid fa-check"></i> Completed';

        } else {

            button.innerHTML =
                '<i class="fa-solid fa-circle-check"></i> Mark as Complete';

        }


        if (save) {

            updateProgress();

        }

    }


    /* =====================================================
       4. COMPLETE BUTTON
    ===================================================== */

    cards.forEach(card => {

        const completeButton =
            card.querySelector(".complete-btn");


        if (completeButton) {

            completeButton.addEventListener("click", () => {

                markCardComplete(card);

            });

        }

    });


    /* =====================================================
       5. EXPAND / COLLAPSE DETAILS
    ===================================================== */

    cards.forEach(card => {

        const detailsButton =
            card.querySelector(".details-btn");


        if (!detailsButton) return;


        detailsButton.addEventListener("click", () => {

            const isOpen =
                card.classList.toggle("open");


            const icon =
                detailsButton.querySelector("i");


            if (isOpen) {

                detailsButton.firstChild.textContent =
                    "Hide Details ";

                if (icon) {

                    icon.className =
                        "fa-solid fa-chevron-up";

                }

            } else {

                detailsButton.firstChild.textContent =
                    "View Details ";

                if (icon) {

                    icon.className =
                        "fa-solid fa-chevron-down";

                }

            }

        });

    });


    /* =====================================================
       6. SEARCH
    ===================================================== */

    let currentFilter = "all";


    function filterCards() {

        const searchTerm =
            searchInput
                ? searchInput.value.toLowerCase().trim()
                : "";


        let visibleCards = 0;


        cards.forEach(card => {

            const title =
                card.querySelector("h3")
                    ?.textContent
                    .toLowerCase() || "";


            const description =
                card.querySelector("p")
                    ?.textContent
                    .toLowerCase() || "";


            const tip =
                card.querySelector(".card-tip")
                    ?.textContent
                    .toLowerCase() || "";


            const category =
                card.dataset.category || "";


            const searchableText =
                `${title} ${description} ${tip}`;


            const matchesSearch =
                searchableText.includes(searchTerm);


            const matchesFilter =
                currentFilter === "all" ||
                category === currentFilter;


            const shouldShow =
                matchesSearch && matchesFilter;


            if (shouldShow) {

                card.classList.remove("hidden");

                visibleCards++;

            } else {

                card.classList.add("hidden");

            }

        });


        /* No results */

        if (noResults) {

            noResults.classList.toggle(
                "show",
                visibleCards === 0
            );

        }

    }


    if (searchInput) {

        searchInput.addEventListener(
            "input",
            filterCards
        );

    }


    /* =====================================================
       7. FILTER BUTTONS
    ===================================================== */

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            button.classList.add("active");


            currentFilter =
                button.dataset.filter || "all";


            filterCards();

        });

    });

/* =========================================================
   SEARCH + FILTER DROPDOWN
========================================================= */

const filterToggle =
    document.getElementById("filterToggle");

const filterMenu =
    document.getElementById("filterMenu");

const filterOptions =
    document.querySelectorAll(".filter-option");

const maintenanceSearch =
    document.getElementById("maintenanceSearch");

const clearSearch =
    document.getElementById("clearSearch");

const guideCount =
    document.getElementById("guideCount");

const maintenanceCards =
    document.querySelectorAll(".maintenance-card");


let selectedFilter = "all";


/* ================= OPEN FILTER ================= */

if (filterToggle) {

    filterToggle.addEventListener("click", (event) => {

        event.stopPropagation();

        filterMenu.classList.toggle("show");

        filterToggle.classList.toggle("active");

    });

}


/* ================= CLOSE FILTER ================= */

document.addEventListener("click", (event) => {

    if (
        filterMenu &&
        filterToggle &&
        !filterMenu.contains(event.target) &&
        !filterToggle.contains(event.target)
    ) {

        filterMenu.classList.remove("show");

        filterToggle.classList.remove("active");

    }

});


/* ================= FILTER ================= */

function applyFilters() {

    const searchTerm =
        maintenanceSearch
            ? maintenanceSearch.value
                .toLowerCase()
                .trim()
            : "";


    let visibleCount = 0;


    maintenanceCards.forEach(card => {

        const category =
            card.dataset.category || "";


        const text =
            card.textContent.toLowerCase();


        const matchesCategory =
            selectedFilter === "all" ||
            category === selectedFilter;


        const matchesSearch =
            text.includes(searchTerm);


        if (
            matchesCategory &&
            matchesSearch
        ) {

            card.classList.remove("hidden");

            visibleCount++;

        } else {

            card.classList.add("hidden");

        }

    });


    if (guideCount) {

        guideCount.textContent =
            `${visibleCount} guide${visibleCount !== 1 ? "s" : ""}`;

    }


    if (
        clearSearch &&
        maintenanceSearch
    ) {

        clearSearch.classList.toggle(
            "show",
            maintenanceSearch.value.length > 0
        );

    }

}


/* ================= FILTER BUTTONS ================= */

filterOptions.forEach(option => {

    option.addEventListener("click", () => {

        filterOptions.forEach(item => {

            item.classList.remove("active");

        });


        option.classList.add("active");


        selectedFilter =
            option.dataset.filter;


        applyFilters();


        /* Close menu */

        filterMenu.classList.remove("show");

        filterToggle.classList.remove("active");

    });

});


/* ================= SEARCH ================= */

if (maintenanceSearch) {

    maintenanceSearch.addEventListener(
        "input",
        applyFilters
    );

}


/* ================= CLEAR SEARCH ================= */

if (clearSearch) {

    clearSearch.addEventListener("click", () => {

        maintenanceSearch.value = "";

        applyFilters();

        maintenanceSearch.focus();

    });

}

    /* =====================================================
       8. START MAINTENANCE BUTTON
    ===================================================== */

    if (startButton) {

        startButton.addEventListener("click", () => {

            const firstIncomplete =
                [...cards].find(
                    card =>
                        !card.classList.contains("completed")
                );


            if (firstIncomplete) {

                firstIncomplete.scrollIntoView({

                    behavior: "smooth",

                    block: "center"

                });


                setTimeout(() => {

                    firstIncomplete.classList.add(
                        "highlight-card"
                    );


                    setTimeout(() => {

                        firstIncomplete.classList.remove(
                            "highlight-card"
                        );

                    }, 1500);

                }, 500);

            } else {

                showCompletionMessage();

            }

        });

    }


    /* =====================================================
       9. QUICK TIPS
    ===================================================== */

    const tips = [

        {
            title: "Keep Your Computer Cool",
            text: "Good airflow helps prevent overheating. Keep vents clear and avoid placing your computer on surfaces that block ventilation."
        },

        {
            title: "Clean Dust Regularly",
            text: "Dust can build up inside fans and vents. Regular cleaning helps maintain airflow and cooling performance."
        },

        {
            title: "Back Up Important Files",
            text: "Keep copies of important school projects, documents, and personal files on another storage device or trusted cloud service."
        },

        {
            title: "Protect Against Power Surges",
            text: "A surge protector can help protect computer components from sudden voltage changes."
        },

        {
            title: "Handle Hardware Carefully",
            text: "When working with computer components, avoid forcing connections and handle sensitive parts carefully."
        },

        {
            title: "Check Your Cables",
            text: "Loose or damaged cables can cause unexpected hardware problems. Inspect connections periodically."
        }

    ];


    let tipIndex = 0;


    function changeTip() {

        const tipTitle =
            document.getElementById("tipTitle");

        const tipText =
            document.getElementById("tipText");


        if (!tipTitle || !tipText) return;


        tipTitle.style.opacity = "0";

        tipText.style.opacity = "0";


        setTimeout(() => {

            tipIndex++;

            if (tipIndex >= tips.length) {

                tipIndex = 0;

            }


            tipTitle.textContent =
                tips[tipIndex].title;


            tipText.textContent =
                tips[tipIndex].text;


            tipTitle.style.opacity = "1";

            tipText.style.opacity = "1";

        }, 200);

    }


    if (nextTipButton) {

        nextTipButton.addEventListener(
            "click",
            changeTip
        );

    }


    /* =====================================================
       10. COMPLETION MESSAGE
    ===================================================== */

    function showCompletionMessage() {

        const existing =
            document.querySelector(".completion-popup");


        if (existing) return;


        const popup =
            document.createElement("div");


        popup.className =
            "completion-popup";


        popup.innerHTML = `

            <div class="completion-popup-icon">

                <i class="fa-solid fa-circle-check"></i>

            </div>

            <div>

                <strong>Maintenance Complete!</strong>

                <p>
                    Great job! You've completed all
                    maintenance tasks.
                </p>

            </div>

            <button aria-label="Close">

                <i class="fa-solid fa-xmark"></i>

            </button>

        `;


        document.body.appendChild(popup);


        popup
            .querySelector("button")
            .addEventListener("click", () => {

                popup.remove();

            });


        setTimeout(() => {

            if (popup.parentElement) {

                popup.remove();

            }

        }, 5000);

    }


    /* =====================================================
       11. INITIALIZE
    ===================================================== */

    updateProgress();

    filterCards();

});

/* =========================================================
   RANDOM QUICK TIP BUTTON
========================================================= */

const randomTipBtn = document.getElementById("randomTipBtn");

const maintenanceTips = [
    {
        title: "Keep Your Computer Cool",
        text: "Make sure your computer has enough airflow and keep its vents clear to help prevent overheating."
    },

    {
        title: "Clean Dust Regularly",
        text: "Dust can build up around fans and air vents. Regular cleaning helps maintain proper airflow."
    },

    {
        title: "Back Up Important Files",
        text: "Keep backup copies of important school projects, documents, and other files to reduce the risk of losing them."
    },

    {
        title: "Check Your Cables",
        text: "Loose or damaged cables can cause hardware problems. Check your connections regularly."
    },

    {
        title: "Protect Your Computer From Power Issues",
        text: "A surge protector can help protect your computer from sudden changes in electrical power."
    },

    {
        title: "Keep Your Storage Healthy",
        text: "Avoid filling your storage completely and regularly remove unnecessary files to keep your system organized."
    },

    {
        title: "Handle Components Carefully",
        text: "When working with computer hardware, handle components carefully and avoid forcing connections."
    },

    {
        title: "Keep Software Updated",
        text: "Regular software and operating system updates can improve security, compatibility, and performance."
    }
];


if (randomTipBtn) {

    randomTipBtn.addEventListener("click", () => {

        const randomIndex =
            Math.floor(Math.random() * maintenanceTips.length);

        const tip =
            maintenanceTips[randomIndex];


        /* Create popup */

        const existingPopup =
            document.querySelector(".quick-tip-popup");

        if (existingPopup) {
            existingPopup.remove();
        }


        const popup =
            document.createElement("div");

        popup.className = "quick-tip-popup";


        popup.innerHTML = `

            <div class="quick-tip-popup-icon">

                <i class="fa-solid fa-lightbulb"></i>

            </div>

            <div class="quick-tip-popup-content">

                <span>QUICK TIP</span>

                <h3>${tip.title}</h3>

                <p>${tip.text}</p>

            </div>

            <button class="close-tip" type="button">

                <i class="fa-solid fa-xmark"></i>

            </button>

        `;


        document.body.appendChild(popup);


        /* Close button */

        popup
            .querySelector(".close-tip")
            .addEventListener("click", () => {

                popup.remove();

            });


        /* Automatically disappear */

        setTimeout(() => {

            if (popup.parentElement) {

                popup.remove();

            }

        }, 6000);

    });

}