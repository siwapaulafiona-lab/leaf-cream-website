const menuToggle = document.getElementById("menu-toggle");

const navMenu = document.getElementById("nav-menu");

const overlay = document.getElementById("overlay");

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    overlay.classList.toggle("active");

    document.body.classList.toggle("menu-open");

    if(navMenu.classList.contains("active")){

        menuToggle.innerHTML="✕";

        menuToggle.setAttribute("aria-expanded","true");

    }

    else{

        menuToggle.innerHTML="☰";

        menuToggle.setAttribute("aria-expanded","false");

    }

});

overlay.addEventListener("click",()=>{

    navMenu.classList.remove("active");

    overlay.classList.remove("active");

    document.body.classList.remove("menu-open");

    menuToggle.innerHTML="☰";

    menuToggle.setAttribute("aria-expanded","false");

});

/*=========================================
SCROLL ANIMATIONS
=========================================*/

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.15
});

document.querySelectorAll(".fade-up").forEach((element)=>{

    observer.observe(element);

});

/*=========================================
FAQ ACCORDION
=========================================*/

const accordionItems = document.querySelectorAll(".accordion-item");

accordionItems.forEach(item => {

    const header = item.querySelector(".accordion-header");

    header.addEventListener("click", () => {

        // Close all other accordion items
        accordionItems.forEach(otherItem => {

            if(otherItem !== item){

                otherItem.classList.remove("active");

            }

        });

        // Toggle the clicked item
        item.classList.toggle("active");

    });

});