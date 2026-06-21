const canvas = document.getElementById("scratch");
const ctx = canvas.getContext("2d");

const music = document.getElementById("bgMusic");
const box = document.querySelector(".scratch-box");
const text = document.querySelector(".scratch-text");

let musicStarted = false;
let isDrawing = false;

// Resize canvas
function resizeCanvas() {
    canvas.width = box.offsetWidth;
    canvas.height = box.offsetHeight;

    drawScratchLayer();
}

function drawScratchLayer() {

    ctx.globalCompositeOperation = "source-over";

    // Golden background
    ctx.fillStyle = "#d4af37";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Glitter
    for (let i = 0; i < 500; i++) {

        ctx.fillStyle = "rgba(255,255,255,0.6)";
        ctx.beginPath();

        ctx.arc(
            Math.random() * canvas.width,
            Math.random() * canvas.height,
            Math.random() * 2,
            0,
            Math.PI * 2
        );

        ctx.fill();

    }

    // Text
    ctx.fillStyle = "white";
    ctx.font = "bold 38px Poppins";
    ctx.textAlign = "center";
    ctx.fillText("✨ SCRATCH HERE ✨", canvas.width / 2, canvas.height / 2);

    ctx.globalCompositeOperation = "destination-out";
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

// ----------------------------
// Mouse Events
// ----------------------------

canvas.addEventListener("mousedown", () => {
    isDrawing = true;

    startMusic();
});

canvas.addEventListener("mouseup", () => {
    isDrawing = false;
    checkReveal();
});

canvas.addEventListener("mousemove", scratch);

// ----------------------------
// Touch Events
// ----------------------------

canvas.addEventListener("touchstart", (e) => {

    isDrawing = true;

    startMusic();

    scratchTouch(e);

});

canvas.addEventListener("touchmove", scratchTouch);

canvas.addEventListener("touchend", () => {

    isDrawing = false;

    checkReveal();

});

// ----------------------------
// Music
// ----------------------------

function startMusic(){

    if(!musicStarted){

        music.play();

        musicStarted = true;

    }

}

// ----------------------------
// Scratch Desktop
// ----------------------------

function scratch(e){

    if(!isDrawing) return;

    const rect = canvas.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.beginPath();

    ctx.arc(x,y,30,0,Math.PI*2);

    ctx.fill();

}

// ----------------------------
// Scratch Mobile
// ----------------------------

function scratchTouch(e){

    e.preventDefault();

    if(!isDrawing) return;

    const rect = canvas.getBoundingClientRect();

    const touch = e.touches[0];

    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;

    ctx.beginPath();

    ctx.arc(x,y,30,0,Math.PI*2);

    ctx.fill();

}

// ----------------------------
// Reveal Check
// ----------------------------

function checkReveal(){

    const pixels = ctx.getImageData(0,0,canvas.width,canvas.height);

    let transparent = 0;

    for(let i=3;i<pixels.data.length;i+=4){

        if(pixels.data[i]===0){

            transparent++;

        }

    }

    const percent = transparent/(canvas.width*canvas.height);

    if(percent>0.50){

        canvas.style.transition="1s";

        canvas.style.opacity="0";

        text.style.display="none";

        setTimeout(()=>{

            canvas.style.display="none";

            launchHearts();

        },1000);

    }

}

// ----------------------------
// Floating Hearts
// ----------------------------

function launchHearts(){

    for(let i=0;i<40;i++){

        const heart=document.createElement("div");

        heart.innerHTML="❤️";

        heart.style.position="fixed";
        heart.style.left=Math.random()*window.innerWidth+"px";
        heart.style.top=window.innerHeight+"px";
        heart.style.fontSize=(20+Math.random()*20)+"px";
        heart.style.pointerEvents="none";
        heart.style.zIndex="9999";

        document.body.appendChild(heart);

        let y=window.innerHeight;

        const move=setInterval(()=>{

            y-=5;

            heart.style.top=y+"px";

            heart.style.opacity=y/window.innerHeight;

            if(y<-50){

                clearInterval(move);

                heart.remove();

            }

        },20);

    }

}