// =============================
// AOS Animation
// =============================
AOS.init({
    duration: 1000,
    once: true
});

// =============================
// Typing Animation
// =============================
const typing = document.getElementById("typing");

const words = [
    "Frontend Developer",
    "MERN Stack Developer",
    "React Developer",
    "C++ Programmer",
    "DSA Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent = currentWord.substring(0, charIndex++);
    }
    else {

        typing.textContent = currentWord.substring(0, charIndex--);
    }

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex === currentWord.length + 1) {

        deleting = true;
        speed = 1200;
    }

    if (deleting && charIndex === 0) {

        deleting = false;
        wordIndex++;

        if (wordIndex >= words.length)
            wordIndex = 0;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// =============================
// Mobile Menu
// =============================

const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {

    menu.classList.toggle("active");

    if(menu.classList.contains("active"))
    {
        menuBtn.className = "fas fa-times";
    }
    else
    {
        menuBtn.className = "fas fa-bars";
    }

});

// Close menu after clicking

document.querySelectorAll("#menu a").forEach(link => {

    link.addEventListener("click", () => {

        menu.classList.remove("active");
        menuBtn.className = "fas fa-bars";

    });

});


// =============================
// Sticky Navbar
// =============================

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    nav.classList.toggle("sticky", window.scrollY > 50);

});


// =============================
// Scroll To Top
// =============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400)
    {
        topBtn.style.display = "block";
    }
    else
    {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});


// =============================
// Smooth Scrolling
// =============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior:"smooth"

        });

    });

});


// =============================
// Contact Form Validation
// =============================

const form = document.getElementById("contact-form");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    const inputs = form.querySelectorAll("input, textarea");

    let valid = true;

    inputs.forEach(input=>{

        if(input.value.trim()==="")
        {
            valid = false;
            input.style.border = "2px solid red";
        }
        else
        {
            input.style.border = "2px solid #00ff99";
        }

    });

    if(valid)
    {
        alert("Message Sent Successfully!");

        form.reset();

        inputs.forEach(input=>{

            input.style.border="1px solid #ccc";

        });

    }

});


// =============================
// Dark / Light Theme
// =============================

const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light"))
    {
        themeBtn.className="fas fa-sun";
    }
    else
    {
        themeBtn.className="fas fa-moon";
    }

});


// =============================
// Active Navigation Link
// =============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 120;

        if(window.scrollY >= sectionTop)
        {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current)
        {
            link.classList.add("active");
        }

    });

});


// =============================
// Skill Bar Animation
// =============================

const skillSection = document.querySelector("#skills");

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting)
        {

            document.querySelector(".html").style.width="95%";
            document.querySelector(".css").style.width="90%";
            document.querySelector(".js").style.width="85%";
            document.querySelector(".react").style.width="88%";
            document.querySelector(".node").style.width="82%";
            document.querySelector(".mongo").style.width="80%";

        }

    });

},{threshold:0.5});

observer.observe(skillSection);


// =============================
// Hero Image Floating Animation
// =============================

const heroImage = document.querySelector(".hero-image img");

let angle = 0;

setInterval(()=>{

    angle += 0.05;

    heroImage.style.transform =
    `translateY(${Math.sin(angle)*8}px)`;

},30);