// определяем id из url
const urlParams = new URLSearchParams(window.location.search);
const gameId = urlParams.get("id");

// вытаскиваем игру из массива
const game = gamesData.find(item => item.id === gameId);

// название вкладки, путь и шапка
document.title = 'VR CLUB — ' + game.title;
document.querySelector(".header__title").textContent = game.title;
document.querySelector(".header__eyebrow").textContent = 'ИГРЫ / ' + (game.title).toUpperCase();

// видео
const video = document.querySelector(".video");
video.src = game.video;

// превью (если видео не существует)
const preview = document.querySelector(".header");
preview.style.background = `
        url(${game.image}) center / cover no-repeat,
        url(./images/general/header/header-gradient.png) center / cover no-repeat,
        #937db6
`;

// описание
document.querySelector(".header__description").textContent = game.description;

// cкриншоты
const screenshotsContainer = document.querySelector(".screenshots");

if (game.screenshots && game.screenshots.length > 0) {
    screenshotsContainer.innerHTML = game.screenshots.map((src) => `
            <li class="screenshot-item"><img class="screenshot-image" src="${src}"/></li>
        `).join('');

} else {
    screenshotsContainer.style.display = "none";
}

// основной текст
document.querySelector(".article-text").innerHTML = game.article.content;

// навигация по якорям
document.querySelector(".main-content__navigation").innerHTML = game.article.navigation;

// *** Слайдер *** //

const prevBtn = document.querySelector(".slider-back");
const nextBtn = document.querySelector(".slider-next");
let currentIndex = 0;

function updateSlider() {
    const images = screenshotsContainer.querySelectorAll(".screenshot-item");
    if (images.length === 0) return;

    const slideWidth = images[0].offsetWidth + 33;

    const viewportWidth = screenshotsContainer.parentElement.offsetWidth;
    const visibleSlides = Math.floor((viewportWidth + 33) / slideWidth) || 1;

    const maxIndex = Math.max(0, images.length - visibleSlides);

    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;

    screenshotsContainer.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
}

nextBtn.addEventListener("click", () => {
    currentIndex++;
    updateSlider();
});

prevBtn.addEventListener("click", () => {
    currentIndex--;
    updateSlider();
});

window.addEventListener("resize", updateSlider);
