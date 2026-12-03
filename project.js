document.addEventListener("DOMContentLoaded", () => {

    // определяем id из url
    const urlParams = new URLSearchParams(window.location.search);
    const gameId = urlParams.get("id");

    // вытаскиваем игру из массива
    const game = gamesData.find(item => item.id === gameId);

    // название вкладки, путь и шапка
    document.title = 'VR CLUB — ' + game.title;
    document.querySelector(".header__title").textContent = game.title;
    document.querySelector(".header__eyebrow").textContent = 'ИГРЫ / ' + (game.title).toUpperCase();

    // превью
    const preview = document.querySelector(".header");
    preview.style.background = `
        url(${game.image}) center / cover no-repeat,
        url(../images/general/header/header-gradient.png) center / cover no-repeat,
        #937db6
`;

    // описание
    document.querySelector(".header__description").textContent = game.description;

    // Скриншоты
    // const screenshotsContainer = document.getElementById("project-screenshots");
    // const screenshotsSection = document.getElementById("project-screenshots-section");
    
    // if (game.screenshots && game.screenshots.length > 0) {
    //   game.screenshots.forEach((src, index) => {
    //     const img = document.createElement("img");
    //     img.src = src;
    //     img.alt = `${game.title} скриншот ${index + 1}`;
    //     screenshotsContainer.appendChild(img);
    //   });
    // } else {
    //   screenshotsSection.style.display = "none";
    // }

    // основной текст
    document.querySelector(".article-text").innerHTML = game.article.content;

    // навигация по якорям
    document.querySelector(".main-content__navigation").innerHTML = game.article.navigation;
});
