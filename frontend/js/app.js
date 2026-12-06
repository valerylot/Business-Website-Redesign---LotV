import { restaurantFetch, menuFetch, categoriesFetch } from "./dataservices.js";
// ----- data-----
// ----- elements-----
// home page
const restaurantName = document.getElementById("restaurant-name");
const taglineOne = document.getElementById("tagline-1");
const taglineTwo = document.getElementById("tagline-2");
const taglineThree = document.getElementById("tagline-3");
const cardTextOne = document.getElementById("card-text-1");
const cardTextTwo = document.getElementById("card-text-2");
const cardTextThree = document.getElementById("card-text-3");
const cardTextFour = document.getElementById("card-text-4");
const status = document.getElementById("status");
const navAddress = document.getElementById("nav-address");
// footer info
const footerTagline = document.getElementById("footer-tagline");
const footerHours = document.getElementById("footer-hours");
const footerDays = document.getElementById("footer-days");
const footerPhone = document.getElementById("footer-phone");
const footerAddress = document.getElementById("footer-address");
// menu page
const menuContainer = document.getElementById("menu-container");
const menuStatus = document.getElementById("menu-status");
// contact page
const contactHours = document.getElementById("contact-hours");
const contactDays = document.getElementById("contact-days");
const contactAddress = document.getElementById("contact-address");
const contactPhone = document.getElementById("contact-phone");
const contactStatus = document.getElementById("contact-status");
// ----- functions-----
const loadRestaurant = async () => {
    try {
        const restaurants = await restaurantFetch();
        const restaurant = restaurants[0];
        restaurantName.textContent = restaurant.name;
        taglineOne.textContent = restaurant.tagline;
        taglineTwo.textContent = restaurant.contactLink;
        taglineThree.textContent = restaurant.description;
    }
    catch (error) {
        status.textContent = "Couldn't load restaurant information.";
        console.error("Could not load restaurant information.", error);
    }
};
const loadFavorites = async () => {
    try {
        const menuItems = await menuFetch();
        const favoriteId = [8, 2, 4, 1];
        const favorites = favoriteId.map(id => {
            return menuItems.find(item => item.id === id);
        });
        if (favorites[0] && cardTextOne) {
            cardTextOne.textContent = favorites[0].name;
        }
        if (favorites[1] && cardTextTwo) {
            cardTextTwo.textContent = favorites[1].name;
        }
        if (favorites[2] && cardTextThree) {
            cardTextThree.textContent = favorites[2].name;
        }
        if (favorites[3] && cardTextFour) {
            cardTextFour.textContent = favorites[3].name;
        }
        console.log(favorites);
    }
    catch (error) {
        status.textContent = "Couldn't load the favorites.";
        console.error(error);
    }
};
const loadFooter = async () => {
    try {
        const restaurants = await restaurantFetch();
        const restaurant = restaurants[0];
        footerTagline.textContent = restaurant.footerTagline;
        footerTagline.classList.add("text-center");
        footerHours.textContent = restaurant.hours;
        footerDays.textContent = restaurant.days;
        footerPhone.textContent = restaurant.phone;
        footerAddress.textContent = restaurant.address;
    }
    catch (error) {
        status.textContent = "Couldn't load footer information.";
        console.error(error);
    }
};
const loadMenu = async () => {
    try {
        const categories = await categoriesFetch();
        const menuItems = await menuFetch();
        // for each loop for the categories
        categories.forEach(category => {
            const categoryDiv = document.createElement("div");
            const itemContainer = document.createElement("div");
            itemContainer.classList.add("w-50", "max-w-sm", "sm:max-w-md", "mx-auto");
            const styleLines = document.createElement("div");
            styleLines.classList.add("flex", "items-center", "w-50", "sm:max-w-sm", "mx-auto", "my-6");
            const leftLine = document.createElement("span");
            leftLine.classList.add("block", "flex-grow", "border-t-2", "border-red-600");
            const categoryTitle = document.createElement("span");
            categoryTitle.textContent = category.name;
            categoryTitle.classList.add("px-4", "text-xl", "font-medium", "text-red-600", "whitespace-nowrap");
            const rightLine = document.createElement("span");
            rightLine.classList.add("block", "flex-grow", "border-t-2", "border-red-600");
            styleLines.appendChild(leftLine);
            styleLines.appendChild(categoryTitle);
            styleLines.appendChild(rightLine);
            categoryDiv.appendChild(styleLines);
            categoryDiv.appendChild(itemContainer);
            const categoryItems = menuItems.filter(item => {
                return item.category_Id === category.id;
            });
            categoryItems.forEach(item => {
                const itemName = document.createElement("p");
                itemName.textContent = item.name;
                itemName.classList.add("uppercase");
                itemContainer.appendChild(itemName);
            });
            menuStatus.textContent = "";
            menuContainer.appendChild(categoryDiv);
        });
    }
    catch (error) {
        status.textContent = "Couldn't load menu information.";
        console.error(error);
    }
};
const loadContact = async () => {
    try {
        const contacts = await restaurantFetch();
        const contact = contacts[0];
        contactHours.textContent = contact.hours;
        contactDays.textContent = contact.days;
        contactAddress.textContent = contact.address;
        contactPhone.textContent = contact.phone;
    }
    catch (error) {
        contactStatus.textContent = "Unable to load restaurant contact info.";
        console.error(error);
    }
};
const loadNavAddress = async () => {
    try {
        const address = await restaurantFetch();
        const navAdd = address[0];
        navAddress.textContent = navAdd.address;
    }
    catch (error) {
        status.textContent = "Unable to load address.";
        console.error(error);
    }
};
// ----- listeners-----
// ----- run on load-----
loadFooter();
loadNavAddress();
if (document.getElementById("restaurant-name")) {
    loadRestaurant();
    loadFavorites();
}
if (document.getElementById("menu-container")) {
    loadMenu();
}
if (document.getElementById("contact-status")) {
    loadContact();
}
