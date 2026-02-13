// ================= TYPING EFFECT =================
const text = "I built something special just for you ❤️";
let i = 0;

function typeWriter() {
    if(i < text.length){
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}
typeWriter();


// ================= FLOATING HEARTS =================
const heartsContainer = document.querySelector(".hearts");
setInterval(()=>{
    const heart = document.createElement("span");
    heart.innerHTML="❤️";
    heart.style.left=Math.random()*100+"vw";
    heart.style.fontSize=(10+Math.random()*20)+"px";
    heartsContainer.appendChild(heart);

    setTimeout(()=>heart.remove(),6000);
},300);


// ================= MUSIC TOGGLE =================
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

music.volume = 0;

musicBtn.onclick = ()=>{
    if(music.paused){
        music.play();

        let vol = 0;
        const fade = setInterval(()=>{
            if(vol < 1){
                vol += 0.05;
                music.volume = vol;
            } else {
                clearInterval(fade);
            }
        },200);

        musicBtn.innerText="⏸ Pause Music";
    } else {
        music.pause();
        musicBtn.innerText="🎵 Play Music";
    }
}


// ================= MOVING NO BUTTON (DESKTOP + MOBILE FIX) =================
// ================= MOVING NO BUTTON (FINAL FIX) =================
const noBtn = document.getElementById("noBtn");
const funText = document.getElementById("funText");

const messages = [
    "Are you sure? 🥺",
    "Think again ❤️",
    "No button disabled 😜",
    "Nice try 😆",
    "You can't escape love!"
];

function moveNoButton(){

    const range = 120;   // movement range

    const x = Math.random() * range - range/2;
    const y = Math.random() * range - range/2;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;

    funText.innerText =
        messages[Math.floor(Math.random()*messages.length)];
}

// Desktop hover
noBtn.addEventListener("mouseover", moveNoButton);

// Mobile tap
noBtn.addEventListener("touchstart", moveNoButton);



// ================= YES BUTTON CELEBRATION =================
document.getElementById("yesBtn").onclick = ()=>{

    document.getElementById("surprise").style.display="block";

    document.body.classList.add("romantic-glow");
    document.querySelector("h1").classList.add("heartbeat");

    const meter = document.getElementById("loveFill");
    if(meter){
        setTimeout(()=>{
            meter.style.width="100%";
        },500);
    }

    // Confetti hearts
    for(let i=0;i<50;i++){
        const conf = document.createElement("span");
        conf.innerHTML="💖";
        conf.style.position="fixed";
        conf.style.left=Math.random()*100+"vw";
        conf.style.top=Math.random()*100+"vh";
        conf.style.fontSize="20px";
        document.body.appendChild(conf);

        setTimeout(()=>conf.remove(),2000);
    }

    // Auto scroll intentionally removed
};


// ================= LIGHTBOX POPUP =================
const lightbox = document.getElementById("lightbox");
const lightImg = document.getElementById("lightImg");

if(lightbox && lightImg){
    document.querySelectorAll(".memory-gallery img").forEach(img=>{
        img.onclick = ()=>{
            lightbox.style.display="flex";
            lightImg.src = img.src;
        }
    });

    lightbox.onclick = ()=>{
        lightbox.style.display="none";
    }
}


// =================================================
// ⭐ SAFE ENHANCEMENTS
// =================================================

// Fade-in paragraphs when scrolling
const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0)";
        }
    });
});

document.querySelectorAll(".step p").forEach(el=>{
    el.style.opacity = 0;
    el.style.transform = "translateY(40px)";
    el.style.transition = "all 0.8s ease";
    observer.observe(el);
});


// Image hover zoom for timeline
document.querySelectorAll(".step img").forEach(img=>{
    img.addEventListener("mouseover",()=>{
        img.style.transform="scale(1.08)";
        img.style.transition="0.4s";
    });
    img.addEventListener("mouseout",()=>{
        img.style.transform="scale(1)";
    });
});


// Glow highlight while scrolling journey
const steps = document.querySelectorAll(".step");

window.addEventListener("scroll", ()=>{
    steps.forEach(step=>{
        const rect = step.getBoundingClientRect();
        if(rect.top < window.innerHeight - 100){
            step.style.boxShadow="0 0 20px rgba(255,0,100,0.5)";
        }
    });
});
