function playButton(audio) {
    audio.play();
    console.log("Playing audio...");

}

function stopButton(audio) {
    audio.pause();

    console.log("Pausing audio...");

}

function resetButton(audio) {
    audio.currentTime = 0;
    console.log("Resetting audio...");

}

function main() {

    const root = document.getElementById("root");

    const title = document.createElement("h1");
    title.innerText = "Portal Radio";
    title.id = "title";

    const buttondiv = document.createElement("div");
    buttondiv.id = "button-div";

    let audio = new Audio("assets/music.mp3");
    audio.loop = true;

    const playbutton = document.createElement("button");
    playbutton.innerText = "Play";
    playbutton.id = "play-button";
    playbutton.onclick = () => playButton(audio);


    const stopbutton = document.createElement("button");
    stopbutton.innerText = "Pause";
    stopbutton.id = "stop-button";
    stopbutton.onclick = () => stopButton(audio);

    const resetbutton = document.createElement("button");
    resetbutton.innerText = "Reset";
    resetbutton.id = "reset-button";
    resetbutton.onclick = () => resetButton(audio);

    buttondiv.append(playbutton, stopbutton, resetbutton);
    root.append(title, buttondiv);

}

if (typeof document !== "undefined") {
    main();
}

if (typeof module !== "undefined") {
    module.exports = {
        playButton,
        stopButton,
        resetButton
    };
}