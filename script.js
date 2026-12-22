
// Display a welcome message in the browser console
console.log("Welcome to my personal portfolio!");

// Highlight the navigation link for the current section
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function() {
        navLinks.forEach(item => {
            item.style.color = "#40343a";
        });

        this.style.color = "#bd718d";
    });
});
