document.addEventListener("DOMContentLoaded", () => {
    const loveWords = document.querySelectorAll(".love_word");

    if (loveWords.length === 0) return;

    // Lưu vị trí gốc của các chữ "I Love You"
    const originalPositions = Array.from(loveWords).map(word => {
        const rect = word.getBoundingClientRect();
        return {
            left: rect.left + window.scrollX,
            top: rect.top + window.scrollY
        };
    });

    // Ẩn chữ trước khi bay vào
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
    }

    // Nếu bạn vẫn muốn giữ sao băng thứ hai (từ class .stars)
    // Nếu không cần thì xóa luôn hàm này và dòng gọi initShootingStars() bên dưới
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

    // Chạy hiệu ứng bay vào chữ
    playFlyIn();

    // Nếu không cần sao băng nữa thì comment hoặc xóa dòng này
    initShootingStars();
});