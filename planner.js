const KEY = "siemReapPlannedPlaces";

// Load saved list from localStorage (or empty array if nothing saved)
let savedPlaces = JSON.parse(localStorage.getItem(KEY)) || [];

// Save to localStorage and refresh the screen
function updateUI(listToShow = savedPlaces) {
  localStorage.setItem(KEY, JSON.stringify(savedPlaces));

  // Update counters
  const count = document.getElementById("planner-count");
  const navCount = document.getElementById("planner-count-nav");
  if (count) count.textContent = listToShow.length;
  if (navCount) navCount.textContent = savedPlaces.length;

  // Update the saved list box
  const listEl = document.getElementById("planner-list");
  if (listEl) {
    if (listToShow.length === 0) {
      listEl.innerHTML = `<li style="color:#52615a;">No places found.</li>`;
    } else {
      listEl.innerHTML = listToShow
        .map(
          (p) => `
          <li style="display:flex; justify-content:space-between; align-items:center;
          padding:0.5rem 0.8rem; background:#fbf9f5; border-radius:8px; border:1px solid #e2e8e4;">
            <span><strong>${p.name}</strong> <small>(${p.time})</small></span>
            <button type="button" class="jump-pill" onclick="removePlace('${p.id}')">Remove</button>
          </li>`
        )
        .join("");
    }
  }

  // Update all destination card buttons
  document.querySelectorAll(".add-plan-btn").forEach((btn) => {
    const isSaved = savedPlaces.some((p) => p.id === btn.dataset.placeId);
    btn.textContent = isSaved ? "✓ Saved in Trip List" : "+ Save to Trip List";
  });
}

// Remove one place by ID
function removePlace(id) {
  savedPlaces = savedPlaces.filter((p) => p.id !== id);
  updateUI();
}

// Run when page loads
document.addEventListener("DOMContentLoaded", () => {
  // Click save / unsave on destination cards
  document.querySelectorAll(".add-plan-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.placeId;
      const alreadySaved = savedPlaces.some((p) => p.id === id);

      if (alreadySaved) {
        savedPlaces = savedPlaces.filter((p) => p.id !== id);
      } else {
        savedPlaces.push({
          id,
          name: btn.dataset.placeName,
          time: btn.dataset.placeTime
        });
      }
      updateUI();
    });
  });

  // Search box
  const search = document.getElementById("planner-search");
  if (search) {
    search.addEventListener("input", () => {
      const word = search.value.toLowerCase();
      const filtered = savedPlaces.filter((p) =>
        p.name.toLowerCase().includes(word)
      );
      updateUI(filtered);
    });
  }

  // Clear all button
  const clearBtn = document.getElementById("clear-plan-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      savedPlaces = [];
      if (search) search.value = "";
      updateUI();
    });
  }
updateUI();

});