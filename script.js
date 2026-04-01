const getRandomImages  = () => {
    const number = Math.floor(Math.random() *7);
    const imagesPath = `./images/omikuji_${number}.png`;
    return imagesPath;
};

const playOmikuji = () => {
    const timer = setInterval(() => {
        document.getElementById("js-result").setAttribute("src", getRandomImages());
    }, 100);

    setTimeout(() => {
        clearInterval(timer);
    }, 3000);
};

document.getElementById("js-button").addEventListener("click", playOmikuji);