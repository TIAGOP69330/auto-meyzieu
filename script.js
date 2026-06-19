document.addEventListener("DOMContentLoaded", () => {

const sliders = document.querySelectorAll(".slider");

sliders.forEach((slider) => {

let position = 0;

setInterval(() => {

const maxScroll = slider.scrollWidth - slider.clientWidth;

if(position >= maxScroll){
position = 0;
}else{
position += slider.clientWidth;
}

slider.scrollTo({
left: position,
behavior: "smooth"
});

}, 3000);

});

});