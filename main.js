document.addEventListener("DOMContentLoaded", () => {

    // вытаскиваем игру из массива
    const game = gamesData.find(item => item.id === gameId);

    // название игры
    document.querySelector(".header__title").textContent = game.title;

    // превью
    const preview = document.querySelector(".header");
    preview.style.background = `
        url(${game.image}) center / cover no-repeat,
        url(../images/general/header/header-gradient.png) center / cover no-repeat,
        #937db6
`;
});
