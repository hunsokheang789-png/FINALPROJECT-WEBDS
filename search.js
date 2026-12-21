// Select HTML elements
const openSearch = document.getElementById("openSearch");
const closeSearch = document.getElementById("closeSearch");

const searchModal = document.getElementById("searchModal");
const categoryOptions = document.getElementById("categoryOptions");

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

const searchResults = document.getElementById("searchResults");
const searchInstruction = document.getElementById("searchInstruction");

const backToCategory = document.getElementById("backToCategory");

let selectedPage = "";


// Open search modal
openSearch.addEventListener("click", function() {
    searchModal.hidden = false;
});


// Close search modal
closeSearch.addEventListener("click", function() {
    searchModal.hidden = true;
});


// Select category
const categoryButtons = document.querySelectorAll(".category-btn");

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedPage = button.dataset.page;

        categoryOptions.hidden = true;
        searchForm.hidden = false;

        searchInstruction.textContent =
            "What would you like to know?";

        searchInput.focus();

    });

});


// Return to category selection
backToCategory.addEventListener("click", function() {

    searchForm.hidden = true;
    categoryOptions.hidden = false;

    searchResults.textContent = "";

    searchInstruction.textContent =
        "Where would you like to search?";

});


// Search selected page
searchForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const keyword = searchInput.value.trim().toLowerCase();

    if (!keyword) {
        return;
    }

    searchResults.textContent = "Searching...";

    try {

        // Retrieve selected HTML page
        const response = await fetch(selectedPage);

        if (!response.ok) {
            throw new Error("Page could not be loaded.");
        }

        const html = await response.text();

        // Convert HTML into a document
        const parser = new DOMParser();

        const pageDocument = parser.parseFromString(
            html,
            "text/html"
        );

        // Get main content
        const pageContent = pageDocument.querySelector("main");

        if (!pageContent) {
            throw new Error("Main content not found.");
        }

        // Extract page text
        const pageText = pageContent.textContent
            .replace(/\s+/g, " ")
            .trim();

        const lowerText = pageText.toLowerCase();

        // Find keyword
        let position = lowerText.indexOf(keyword);

        searchResults.innerHTML = "";

        if (position !== -1) {

            let count = 0;

            while (position !== -1 && count < 5) {

                // Extract surrounding text
                const start = Math.max(0, position - 60);

                const end = Math.min(
                    pageText.length,
                    position + keyword.length + 100
                );

                const snippet = pageText.substring(start, end);

                // Create result element
                const result = document.createElement("div");

                result.classList.add("search-result");

                result.textContent = "Found: ..." + snippet + "...";

                searchResults.appendChild(result);

                count++;

                position = lowerText.indexOf(
                    keyword,
                    position + keyword.length
                );

            }

            searchInstruction.textContent =
                "Search results found!";

        } else {

            searchResults.textContent =
                "Sorry, no results found. Try another keyword.";

        }

    } catch (error) {

        searchResults.textContent =
            "Unable to search this page. Please try again.";

        console.error(error);

    }

});