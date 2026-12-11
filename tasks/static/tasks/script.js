
// Get all task cards
const taskCards = document.querySelectorAll(".task-card");

// Get counter elements
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

// Search elements
const searchInput = document.getElementById("searchTask");
const noSearchResult = document.getElementById("noSearchResult");

// Filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");


// Calculate Statistics

let total = taskCards.length;
let completed = 0;

taskCards.forEach(function(task) {

    if (task.dataset.completed === "true") {
        completed++;
    }

});

totalTasks.textContent = total;
completedTasks.textContent = completed;
pendingTasks.textContent = total - completed;


// Current Filter
let selectedFilter = "all";


// Main Function: Search + Filter

function updateTasks() {

    let searchValue = searchInput.value.toLowerCase();

    let visibleTasks = 0;

    taskCards.forEach(function(task) {

        let taskTitle = task.querySelector(".task-title").textContent.toLowerCase();

        let isCompleted = task.dataset.completed === "true";

        let matchesSearch = taskTitle.includes(searchValue);

        let matchesFilter = false;

        if (selectedFilter === "all") {
            matchesFilter = true;
        }

        else if (selectedFilter === "pending" && !isCompleted) {
            matchesFilter = true;
        }

        else if (selectedFilter === "completed" && isCompleted) {
            matchesFilter = true;
        }

        // Both conditions must match
        if (matchesSearch && matchesFilter) {

            task.style.display = "flex";
            visibleTasks++;

        } else {

            task.style.display = "none";

        }

    });

    noSearchResult.hidden = visibleTasks !== 0;

}


// Search Event

searchInput.addEventListener("input", function() {

    updateTasks();

});


// Filter Events

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedFilter = button.dataset.filter;

        updateTasks();

    });

});
