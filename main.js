const container = document.querySelector(".container");
container.style.display = "flex";
container.style.flexDirection = "column";
container.style.borderRadius = "8px";
container.style.width = "350px";
container.style.alignItems = "center";
container.style.boxShadow = "0 10px 25px rgba(0, 0, 0, 0.2)";
container.style.margin = "20px";
container.style.padding = "10px";
container.style.fontFamily = "Verdana, sans-serif"

console.log(container);

const catImage = document.createElement('img');
catImage.classList.add("cat-img");
catImage.src = "https://www.thesprucepets.com/thmb/1u2CaOYqnjvMXpUtk4U49sLqch4=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/GettyImages-107791319-d3ff3a58992f4a4a851f44b755328ec1.jpg";
catImage.style.width = "100%";
container.prepend(catImage);

const catName = document.createElement('h2');
catName.classList.add("cat-name");
catName.textContent = "Барсик";
container.append(catName);

const catBreed = document.createElement('h3');
catBreed.classList.add("cat-breed");
catBreed.textContent = "Порода - Рэгдолл";
catBreed.style.color = "#4a5255";
container.append(catBreed);

const description = document.createElement('p');
description.classList.add("cat-info");
description.textContent = "Он отличается спокойным, ласковым нравом, миролюбием и преданностью человеку. Представители этой породы обычно расслаблены, невозмутимы и кажутся ленивыми.";
description.style.textAlign = 'center';
description.style.fontSize = "14px";
description.style.color = "#555";
description.style.lineHeight = "1.5";
container.append(description);