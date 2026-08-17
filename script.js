// ===============================
// ENIOLA PORTFOLIO SCRIPT
// ===============================

// -------------------------------
// THEME (System Preference + Saved Preference)
// -------------------------------

const body = document.body;
const themeBtn = document.getElementById("themeToggle");
const themeIcon = themeBtn.querySelector("i");

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
    body.classList.toggle("light", savedTheme === "light");
} else {
    if (window.matchMedia("(prefers-color-scheme: light)").matches) {
        body.classList.add("light");
    }
}

updateThemeIcon();

themeBtn.addEventListener("click", () => {

    body.classList.toggle("light");

    const theme = body.classList.contains("light")
        ? "light"
        : "dark";

    localStorage.setItem("theme", theme);

    updateThemeIcon();

});

function updateThemeIcon(){

    if(body.classList.contains("light")){

        themeIcon.className = "ri-sun-line";

    }else{

        themeIcon.className = "ri-moon-line";

    }

}

// -------------------------------
// MOBILE MENU
// -------------------------------

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

    });

});

// -------------------------------
// NAVBAR BLUR
// -------------------------------

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 80){

        navbar.classList.add("scrolled");

    }else{

        navbar.classList.remove("scrolled");

    }

});

// -------------------------------
// SCROLL REVEAL
// -------------------------------

const revealElements = document.querySelectorAll(
"section,.service-card,.project-card,.contact-card,.stat"
);

function reveal(){

    revealElements.forEach(el=>{

        const top = el.getBoundingClientRect().top;

        const visible = window.innerHeight - 100;

        if(top < visible){

            el.classList.add("active");

        }

    });

}

window.addEventListener("scroll",reveal);

reveal();

// -------------------------------
// CUSTOM CURSOR
// -------------------------------

const cursor = document.querySelector(".cursor");

window.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";
cursor.style.top=e.clientY+"px";

});

document.querySelectorAll("a,button").forEach(item=>{

item.addEventListener("mouseenter",()=>{

cursor.style.transform="translate(-50%,-50%) scale(1.8)";
cursor.style.background="rgba(0,212,255,.2)";

});

item.addEventListener("mouseleave",()=>{

cursor.style.transform="translate(-50%,-50%) scale(1)";
cursor.style.background="transparent";

});

});

// -------------------------------
// HERO PARALLAX
// -------------------------------

const heroImage=document.querySelector(".hero-image");

window.addEventListener("scroll",()=>{

const value=window.scrollY;

heroImage.style.transform=`translateY(${value*0.15}px)`;

});

// -------------------------------
// ACTIVE NAVIGATION
// -------------------------------

const sections=document.querySelectorAll("section");
const navItems=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-150;

if(window.scrollY>=top){

current=section.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

// -------------------------------
// COUNTER ANIMATION
// -------------------------------

const counters=document.querySelectorAll(".stat h2");

let counterStarted=false;

window.addEventListener("scroll",()=>{

const stats=document.querySelector(".stats");

if(!stats) return;

const top=stats.getBoundingClientRect().top;

if(top<window.innerHeight && !counterStarted){

counterStarted=true;

counters.forEach(counter=>{

const target=parseInt(counter.innerText);

let current=0;

const increment=Math.ceil(target/80);

const update=()=>{

current+=increment;

if(current>=target){

counter.innerText=target+"+";

}else{

counter.innerText=current+"+";

requestAnimationFrame(update);

}

};

update();

});

}

});

// -------------------------------
// BUTTON RIPPLE
// -------------------------------

document.querySelectorAll(".btn,.btn-outline").forEach(btn=>{

btn.addEventListener("click",(e)=>{

const circle=document.createElement("span");

const size=Math.max(btn.clientWidth,btn.clientHeight);

circle.style.width=size+"px";
circle.style.height=size+"px";

circle.style.position="absolute";
circle.style.borderRadius="50%";
circle.style.background="rgba(255,255,255,.4)";
circle.style.transform="scale(0)";
circle.style.left=e.offsetX-size/2+"px";
circle.style.top=e.offsetY-size/2+"px";
circle.style.animation="ripple .6s linear";

btn.style.position="relative";
btn.style.overflow="hidden";

btn.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});

// -------------------------------
// PAGE LOADED
// -------------------------------

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});

console.log("Portfolio Ready 🚀");