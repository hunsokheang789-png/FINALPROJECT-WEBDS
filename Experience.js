const foodDishes = [
  {
    name: "Fish Amok",
    description: "Traditional Cambodian curry",
    restaurant: "Mahob Khmer Cuisine",
    image:
      "file:///D:/FINALPROJECT-WEB/FINALPROJECT-WEBDS-CLEAN/images/experience/fish-amok-marcin-konsek.jpg",
    alt: "Fish amok curry in a banana-leaf cup",
  },
  {
    name: "Beef Lok Lak",
    description: "Stir-fried beef with sauce",
    restaurant: "Mahob Khmer Cuisine",
    image:
      "file:///D:/FINALPROJECT-WEB/FINALPROJECT-WEBDS-CLEAN/images/experience/beef-lok-lak-james-antrobus.jpg",
    alt: "Beef lok lak served with rice and a fried egg",
  },
  {
    name: "Nom Banh Chok",
    description: "Traditional Khmer noodles",
    restaurant: "Amok Restaurant",
    image:
      "file:///D:/FINALPROJECT-WEB/FINALPROJECT-WEBDS-CLEAN/images/experience/nom-banh-chok-thomas-wanhoff.jpg",
    alt: "Bowl of nom banh chok Khmer noodles with herbs",
  },
  {
    name: "Khmer Desserts",
    description: "Sweet local treats",
    restaurant: "Mahob Khmer Cuisine",
    image: "https://i.ytimg.com/vi/sNbOG7NuQC4/maxresdefault.jpg",
    alt: "Traditional Khmer dessert",
  },
  {
    name: "Prahok Ktis",
    description: "Creamy pork dip with fermented fish paste",
    restaurant: "Cuisine Wat Damnak",
    image:
      "file:///D:/FINALPROJECT-WEB/FINALPROJECT-WEBDS-CLEAN/images/experience/prahok-ktis.jpg",
    alt: "Prahok ktis, a pork and fermented-fish dip",
  },
  {
    name: "Kuy Teav",
    description: "Rice noodle soup with pork or beef",
    restaurant: "Malis Siem Reap",
    image:
      "file:///D:/FINALPROJECT-WEB/FINALPROJECT-WEBDS-CLEAN/images/experience/kuy-teav.jpg",
    alt: "Bowl of Cambodian kuy teav rice noodle soup",
  },
];

const searchInput = document.querySelector("#food-search");
const resultsContainer = document.querySelector("#food-location-results");
const resultCount = document.querySelector("#food-location-result-count");

function createElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function renderFoodLocations() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const matchingDishes = foodDishes.filter((dish) => {
    const searchableText = `${dish.name} ${dish.description} ${dish.restaurant}`.toLowerCase();
    return searchableText.includes(searchTerm);
  });

  resultsContainer.replaceChildren();
  resultCount.textContent = `${matchingDishes.length} ${matchingDishes.length === 1 ? "restaurant match" : "restaurant matches"} found`;

  if (matchingDishes.length === 0) {
    resultsContainer.append(
      createElement(
        "p",
        "food-location-empty",
        "No restaurants match that search. Try a restaurant or dish name.",
      ),
    );
    return;
  }

  matchingDishes.forEach((dish) => {
    const card = createElement("article", "food-location-card");
    const title = createElement("h3", "", dish.restaurant);
    const dishName = createElement("p", "food-location-dish", `For ${dish.name}`);
    const photo = createElement("figure", "food-location-photo");
    const image = createElement("img");
    image.src = dish.image;
    image.alt = dish.alt;
    image.loading = "lazy";

    const photoCaption = createElement("figcaption", "", dish.description);
    photo.append(image, photoCaption);

    if (dish.photographer && dish.source && dish.license && dish.licenseUrl) {
      const photoCredit = createElement("small", "food-location-credit");
      const sourceLink = createElement("a", "", dish.photographer);
      sourceLink.href = dish.source;
      sourceLink.target = "_blank";
      sourceLink.rel = "noopener noreferrer";

      const licenseLink = createElement("a", "", dish.license);
      licenseLink.href = dish.licenseUrl;
      licenseLink.target = "_blank";
      licenseLink.rel = "noopener noreferrer";

      photoCredit.append("Photo: ", sourceLink, ", ", licenseLink);
      photo.append(photoCredit);
    }

    const locationLink = createElement(
      "a",
      "food-location-link",
      "Find location",
    );
    const locationQuery = dish.restaurant.includes("Siem Reap")
      ? `${dish.restaurant} Cambodia`
      : `${dish.restaurant} Siem Reap Cambodia`;
    locationLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(locationQuery)}`;
    locationLink.target = "_blank";
    locationLink.rel = "noopener noreferrer";

    card.append(title, dishName, photo, locationLink);
    resultsContainer.append(card);
  });
}

searchInput.addEventListener("input", renderFoodLocations);

renderFoodLocations();
