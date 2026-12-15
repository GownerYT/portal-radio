const {
    playButton,
    stopButton,
    resetButton
} = require("./main.js");

// Agrupamos los tests de las funciones de audio.
describe("Audio button functions", () => {

    let audio;

    // Se ejecuta antes de cada test.
    beforeEach(() => {
        audio = {
            play: jest.fn(),
            pause: jest.fn(),
            currentTime: 15
        };
    });

    test("playButton should call audio.play()", () => {
        playButton(audio);

        expect(audio.play).toHaveBeenCalled();
    });

    test("stopButton should call audio.pause()", () => {
        stopButton(audio);

        expect(audio.pause).toHaveBeenCalled();
    });

    test("resetButton should set currentTime to 0", () => {
        resetButton(audio);

        expect(audio.currentTime).toBe(0);
    });

});