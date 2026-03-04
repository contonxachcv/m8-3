document.addEventListener("DOMContentLoaded", () => {
    const loveWords = document.querySelectorAll(".love_word");
    const fallingContainer = document.querySelector('.falling-images');
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    const captionText = document.getElementById("caption");
    const closeBtn = document.querySelector(".close");

    if (loveWords.length === 0) return;

    const originalPositions = Array.from(loveWords).map(word => {
        const rect = word.getBoundingClientRect();
        return {
            left: rect.left + window.scrollX,
            top: rect.top + window.scrollY
        };
    });

    loveWords.forEach(word => word.style.opacity = "0");

    function getRandomStartPosition() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const margin = 600;
        const directions = [
            { left: -margin - Math.random() * 1400, top: Math.random() * h },
            { left: w + margin + Math.random() * 1400, top: Math.random() * h },
            { left: Math.random() * w, top: -margin - Math.random() * 1400 },
            { left: Math.random() * w, top: h + margin + Math.random() * 1400 }
        ];
        return directions[Math.floor(Math.random() * directions.length)];
    }

    function playFlyIn() {
        loveWords.forEach((word, index) => {
            const delay = 600 + index * 80;
            const target = originalPositions[index];
            const start = getRandomStartPosition();

            word.style.position = "fixed";
            word.style.left   = `${start.left}px`;
            word.style.top    = `${start.top}px`;
            word.style.opacity = "0";
            word.style.transition = "all 2.3s cubic-bezier(0.22, 0.81, 0.01, 0.99)";

            setTimeout(() => {
                word.style.left   = `${target.left}px`;
                word.style.top    = `${target.top}px`;
                word.style.opacity = "1";

                setTimeout(() => {
                    word.style.position = "";
                    word.style.left = "";
                    word.style.top = "";
                    word.style.transition = "";
                }, 2600);
            }, delay);
        });

        setTimeout(startPhotoRain, 2800);
    }

    function startPhotoRain() {
        if (!fallingContainer) return;

        const images = [
            "https://images.unsplash.com/photo-1519741497674-2814507c4c4e?w=300",
            "https://images.unsplash.com/photo-1511285560929-80b456fe4726?w=300",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=300",
            "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=300",
            "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300"
        ];

        const minDuration = 8;
        const maxDuration = 18;

        function createFallingPhoto() {
            const img = document.createElement("img");
            img.className = "falling-item";
            img.src = images[Math.floor(Math.random() * images.length)];
            img.alt = "Khoảnh khắc yêu thương 💕";

            const left = Math.random() * 100;
            img.style.left = left + "vw";

            const duration = minDuration + Math.random() * (maxDuration - minDuration);
            img.style.animation = `fall ${duration}s linear forwards`;

            const size = 80 + Math.random() * 140;
            const rotate = -15 + Math.random() * 30;
            img.style.width = size + "px";
            img.style.transform = `rotate(${rotate}deg)`;

            img.style.animationDelay = Math.random() * 5 + "s";

            fallingContainer.appendChild(img);

            img.addEventListener("animationend", () => {
                img.remove();
            });

            img.addEventListener("click", () => {
                if (modal && modalImg) {
                    modal.style.display = "block";
                    modalImg.src = img.src;
                    captionText.innerHTML = img.alt;
                }
            });
        }

        setInterval(() => {
            if (document.visibilityState === "visible") {
                for (let i = 0; i < 2; i++) {
                    createFallingPhoto();
                }
            }
        }, 400);

        if (!document.getElementById("falling-anim")) {
            const style = document.createElement("style");
            style.id = "falling-anim";
            style.textContent = `
                @keyframes fall {
                    to {
                        transform: translateY(120vh) rotate(360deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    initShootingStars();

    playFlyIn();

    function initShootingStars() {
        const sky = document.querySelector('.stars');
        if (!sky) return;

        const count = 150;
        for (let i = 0; i < count; i++) {
            const s = document.createElement('div');
            s.className = 'star';
            s.style.left = Math.random() * 100 + 'vw';
            s.style.top = Math.random() * 100 + 'vh';
            s.style.animationDelay = Math.random() * 4 + 's';
            sky.appendChild(s);
        }

        setInterval(createShooting, 3000);

        function createShooting() {
            const shoot = document.createElement('div');
            shoot.className = 'shooting-star';
            shoot.style.left = Math.random() * 100 + 'vw';
            shoot.style.top = Math.random() * 30 + 'vh';
            shoot.style.animationDuration = 0.5 + Math.random() * 0.8 + 's';
            sky.appendChild(shoot);
            shoot.addEventListener('animationend', () => shoot.remove());
        }
    }

    if (closeBtn) {
        closeBtn.onclick = () => modal.style.display = "none";
    }
    if (modal) {
        modal.onclick = (e) => {
            if (e.target === modal) modal.style.display = "none";
        };
    }
});