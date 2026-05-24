const frog = document.getElementById("frog");
const clickArea = document.querySelector(".frog-click-area");
const bubbles = document.querySelector(".frog-bubbles");

let angle = 0;
let direction = 1;

// Жаба поворот
setInterval(() => {
  angle += direction * 0.2;

  if (angle > 30 || angle < -30) {
    direction *= -1;
  }

  frog.cameraOrbit = `${angle}deg 80deg 5m`;
}, 16);


// анимация Жаба
function triggerFrog() {
  frog.currentTime = 0;
  frog.play({ repetitions: 1 });

    setTimeout(() => {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
            createBubble();
            }, i * 150);
        }
    }, 250);
};

// Движение пузырей из жабы
function createBubble() {
  const bubble = document.createElement("div");
  bubble.classList.add("frog-bubble");

    // базовая позиция зависит от угла
    let baseX = 50 - angle * 0.7;

    // небольшой разброс
    const randomX = baseX + (Math.random() * 12 - 6);
    
    // случайный размер
    const randomSize = 46 + Math.random() * 20; // 16–36px

    bubble.style.left = randomX + "%";
    bubble.style.bottom = "50%";

    bubble.style.width = randomSize + "px";
    bubble.style.height = randomSize + "px";

    const moveX = (Math.random() * 200 - 100) + "px";
    bubble.style.setProperty("--moveX", moveX);

    const duration = 3 + Math.random() * 2;
    bubble.style.animationDuration = duration + "s";

    bubbles.appendChild(bubble);

    setTimeout(() => {
      bubble.remove();
  }, 4000); 
}

//Пузыри при клике
clickArea.addEventListener("click", () => {
  triggerFrog();
});

//Автожаба)
function autoFrog() {
  const delay = 4000 + Math.random() * 6000;

  setTimeout(() => {
    triggerFrog();
    autoFrog();
  }, delay);
}
//Автожаба вкл
autoFrog();
//задержка
setTimeout(() => {
  triggerFrog();
}, 600 + Math.random() * 600);


const cards = document.querySelectorAll(".card"); // ← ОДИН раз

// ===== МОДАЛКА =====
const modal = document.querySelector(".modal");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".open-case-modal").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const caseName = btn.dataset.case;

    document.querySelectorAll(".case-content").forEach(el => {
      el.style.display = "none";
    });

    const target = document.getElementById("case-" + caseName);
    if (target) target.style.display = "block";

    modal.classList.add("active");
  });
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
  }
});

// ===== КАРУСЕЛЬ =====
let current = 0;

function updateCarousel() {
  cards.forEach(card => {
    card.classList.remove("active", "left", "right");
  });

  cards[current].classList.add("active");
  cards[(current - 1 + cards.length) % cards.length].classList.add("left");
  cards[(current + 1) % cards.length].classList.add("right");
}

document.querySelector(".arrow-right").addEventListener("click", () => {
  current = (current - 1 + cards.length) % cards.length;
  updateCarousel();
});

document.querySelector(".arrow-left").addEventListener("click", () => {
  current = (current + 1) % cards.length;
  updateCarousel();
});

// запуск
updateCarousel();