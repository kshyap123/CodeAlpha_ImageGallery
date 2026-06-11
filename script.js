const images = [
    "https://picsum.photos/id/1015/800/600",
    "https://picsum.photos/id/1025/800/600",
    "https://picsum.photos/id/1035/800/600",
    "https://picsum.photos/id/1045/800/600",
    "https://picsum.photos/id/1055/800/600",
    "https://picsum.photos/id/1065/800/600"
];

let currentIndex = 0;

function openLightbox(index){
    currentIndex = index;
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox-img").src = images[currentIndex];
}

function closeLightbox(){
    document.getElementById("lightbox").style.display = "none";
}

function changeImage(direction){
    currentIndex += direction;

    if(currentIndex < 0){
        currentIndex = images.length - 1;
    }

    if(currentIndex >= images.length){
        currentIndex = 0;
    }

    document.getElementById("lightbox-img").src = images[currentIndex];
}
