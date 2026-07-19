const audio = document.getElementById("audio");
const play = document.getElementById("play");
const next = document.getElementById("next");
const prev = document.getElementById("prev");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const current = document.getElementById("current");
const duration = document.getElementById("duration");

const title = document.getElementById("title");

const songs = [{
        title: "SoundHelix Song 1",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        title: "SoundHelix Song 2",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        title: "SoundHelix Song 3",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    }
];

let index = 0;

function loadSong(i) {
    audio.src = songs[i].src;
    title.innerHTML = songs[i].title;
    audio.load();
}

loadSong(index);

play.onclick = function() {

    if (audio.paused) {
        audio.play();
        play.innerHTML = "⏸";
    } else {
        audio.pause();
        play.innerHTML = "▶";
    }

}

next.onclick = function() {

    index++;

    if (index >= songs.length)
        index = 0;

    loadSong(index);
    audio.play();
    play.innerHTML = "⏸";

}

prev.onclick = function() {

    index--;

    if (index < 0)
        index = songs.length - 1;

    loadSong(index);
    audio.play();
    play.innerHTML = "⏸";

}

audio.addEventListener("timeupdate", () => {

    progress.max = audio.duration;

    progress.value = audio.currentTime;

    current.innerHTML = format(audio.currentTime);

    duration.innerHTML = format(audio.duration);

});

progress.oninput = function() {

    audio.currentTime = this.value;

}

volume.oninput = function() {

    audio.volume = this.value;

}

audio.onended = function() {

    next.click();

}

function format(time) {

    if (isNaN(time)) return "0:00";

    let min = Math.floor(time / 60);

    let sec = Math.floor(time % 60);

    if (sec < 10) sec = "0" + sec;

    return min + ":" + sec;

}

// Playlist Click
const items = document.querySelectorAll("#playlist li");

items.forEach((item, i) => {

    item.onclick = function() {

        index = i;

        loadSong(index);

        audio.play();

        play.innerHTML = "⏸";

    }

});