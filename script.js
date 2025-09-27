// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => navLinks.classList.toggle('active'));

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({behavior:'smooth'});
        if(navLinks.classList.contains('active')) navLinks.classList.remove('active');
    });
});

// Typewriter effect
const typewriter = document.querySelector('.typewriter');
const words = [ 'From Ideas to Impact 💡'];
let i = 0, j = 0, currentWord = '', isDeleting = false;

function type(){
    if(i>=words.length) i=0;
    currentWord = words[i];
    if(!isDeleting){
        typewriter.textContent = currentWord.substring(0,j+1);
        j++;
        if(j === currentWord.length){ isDeleting = true; setTimeout(type, 1500); return; }
    } else {
        typewriter.textContent = currentWord.substring(0,j-1);
        j--;
        if(j===0){ isDeleting=false; i++; }
    }
    setTimeout(type, isDeleting ? 100 : 200);
}
type();

// Animate skills and fade-in on scroll
const skills = document.querySelectorAll('.progress-bar div');
const fadeElems = document.querySelectorAll('.fade-in');

function animateOnScroll(){
    const triggerBottom = window.innerHeight * 0.9;
    fadeElems.forEach(el=>{
        const top = el.getBoundingClientRect().top;
        if(top < triggerBottom) el.style.opacity=1, el.style.transform='translateY(0)';
    });
    skills.forEach(skill=>{
        const top = skill.getBoundingClientRect().top;
        if(top < triggerBottom) skill.style.width = skill.style.getPropertyValue('--width');
    });
}
window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);
