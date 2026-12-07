
/* HOVER PREVIEW */

document.querySelectorAll(".short-card video")
.forEach(video => {

    video.parentElement.addEventListener("mouseenter", () => {

        video.play();

    });

    video.parentElement.addEventListener("mouseleave", () => {

        video.pause();
        video.currentTime = 0;

    });

});


/* OPEN FULL VIDEO */

function openVideo(videoElement){

    const popup =
    document.getElementById("videoPopup");

    const popupVideo =
    document.getElementById("popupVideo");

    popup.style.display = "flex";

    popupVideo.src =
    videoElement.querySelector("source").src;

    popupVideo.muted = false;

    popupVideo.play();
}


/* CLOSE VIDEO */

function closeVideo(){

    const popup =
    document.getElementById("videoPopup");

    const popupVideo =
    document.getElementById("popupVideo");

    popup.style.display = "none";

    popupVideo.pause();

}
