const noBtn = document.getElementById("noBtn");
const questionBox = document.getElementById("questionBox");
const loveContent = document.getElementById("loveContent");
const typing = document.getElementById("typing");


noBtn.style.position = "relative";

noBtn.addEventListener("mouseenter", () => {

    const containerRect = questionBox.getBoundingClientRect();
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    const maxX = containerRect.width - btnWidth;
    const maxY = containerRect.height - btnHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "absolute";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
});

function showLove() {
    questionBox.classList.add("hide");
    loveContent.style.display = "block";
    document.getElementById("storySection").classList.add("active");

    startTyping();
    createLoveFountain();
    startInfiniteCarousel();
}


function startTyping() {
    const text = "BABYYY!!! You said YES 💕 And you just made me the happiest person alive.";
    let index = 0;

    function type() {
        if (index < text.length) {
            typing.innerHTML += text.charAt(index);
            index++;
            setTimeout(type, 50);
        }
    }

    type();
}

function createLoveFountain() {
    const container = document.querySelector(".hearts");

    setInterval(() => {
        const heart = document.createElement("div");
        heart.innerHTML = "💖";
        heart.style.position = "fixed";
        heart.style.bottom = "0px";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.fontSize = Math.random() * 20 + 20 + "px";
        heart.style.animation = "floatUp 3s linear forwards";
        heart.style.pointerEvents = "none";
        heart.style.zIndex = "1";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 3000);
    }, 300);
}

const style = document.createElement("style");
style.innerHTML = `
@keyframes floatUp {
    0% {
        transform: translateY(0);
        opacity: 1;
    }
    100% {
        transform: translateY(-600px);
        opacity: 0;
    }
}
`;
document.head.appendChild(style);


function startInfiniteCarousel() {

    document.querySelectorAll(".carousel-track").forEach(track => {

        // Duplicate content supaya seamless
        track.innerHTML += track.innerHTML;

        let position = 0;
        const speed = 0.4; // makin kecil makin halus

        function animate() {

            if(track.classList.contains("track-left")){
                position -= speed;
                if(Math.abs(position) >= track.scrollWidth / 2){
                    position = 0;
                }
            } else {
                position += speed;
                if(position >= track.scrollWidth / 2){
                    position = 0;
                }
            }

            track.style.transform = `translateX(${position}px)`;
            requestAnimationFrame(animate);
        }

        animate();
    });
}

function createLoveFountain() {

    setInterval(() => {

        const heart = document.createElement("div");

        const hearts = ["💖","💘","💝","💗","💓"];
        heart.innerHTML = hearts[Math.floor(Math.random()*hearts.length)];

        heart.style.position = "fixed";
        heart.style.bottom = "-20px";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.fontSize = Math.random() * 25 + 20 + "px";
        heart.style.animation = "floatUp 4s linear forwards";
        heart.style.pointerEvents = "none";
        heart.style.zIndex = "2";
        heart.style.filter = "drop-shadow(0 0 10px #ff66b2)";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 4000);

    }, 150); // makin kecil makin rame
}


function startPetals(){

    setInterval(()=>{

        const petal = document.createElement("div");
        petal.innerHTML = "🌸";

        petal.style.position = "fixed";
        petal.style.top = "-20px";
        petal.style.left = Math.random() * window.innerWidth + "px";
        petal.style.fontSize = Math.random() * 15 + 15 + "px";
        petal.style.opacity = Math.random();
        petal.style.animation = "fallDown 8s linear forwards";
        petal.style.pointerEvents = "none";
        petal.style.zIndex = "1";

        document.body.appendChild(petal);

        setTimeout(()=>{
            petal.remove();
        },8000);

    },800);

}

function startSparkles(){

    setInterval(()=>{

        const sparkle = document.createElement("div");
        sparkle.innerHTML = "✨";

        sparkle.style.position = "fixed";
        sparkle.style.top = Math.random() * window.innerHeight + "px";
        sparkle.style.left = Math.random() * window.innerWidth + "px";
        sparkle.style.fontSize = Math.random() * 15 + 10 + "px";
        sparkle.style.opacity = Math.random();
        sparkle.style.animation = "sparkleBlink 2s ease-out forwards";
        sparkle.style.pointerEvents = "none";
        sparkle.style.zIndex = "1";

        document.body.appendChild(sparkle);

        setTimeout(()=>{
            sparkle.remove();
        },2000);

    },500);

}

function startBackgroundPulse(){
    setInterval(()=>{
        document.body.style.background =
        `linear-gradient(135deg,
        #3b0a28,
        #${Math.floor(Math.random()*100+120)}1e5a,
        #ff4da6)`;
    },4000);
}


const extraStyle = document.createElement("style");
extraStyle.innerHTML = `

@keyframes fallDown{
0%{
    transform: translateY(0) rotate(0deg);
    opacity:1;
}
100%{
    transform: translateY(100vh) rotate(360deg);
    opacity:0;
}
}

@keyframes sparkleBlink{
0%{opacity:0; transform:scale(0.5);}
50%{opacity:1; transform:scale(1.2);}
100%{opacity:0; transform:scale(0.5);}
}

`;
document.head.appendChild(extraStyle);


const oldShowLove = showLove;

showLove = function(){
    oldShowLove();
    startPetals();
    startSparkles();
    startBackgroundPulse();
}
