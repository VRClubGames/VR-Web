// Слайдер с играми

const gamesSlider = document.querySelector(".games-section__list");

gamesData.forEach((game) => {
    const gameItem = document.createElement('a');
    gameItem.classList.add('games-section__item');

    // фон
    gameItem.style.background = `
            linear-gradient(to bottom, rgba(0, 0, 0, 0.0) 50%, rgba(35, 27, 54, 0.85) 100%),
            url(${game.image}) center / cover no-repeat
        `;
    // ссылка с id
    gameItem.href = `./project.html?id=${game.id}`;
    // название
    gameItem.innerHTML = `<li><h3 class="games-section__text">${game.title}</h3></li>`

    gamesSlider.append(gameItem);
});