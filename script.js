const noteDisplay = document.getElementById("note-display");

const piano = document.getElementById("piano");



/* ========================================
   COMPUTER KEYBOARD → PIANO NOTES

   IMPORTANT:

   We use event.code.

   This means we care about the PHYSICAL
   keyboard key, not the keyboard language.
======================================== */


const notes = {


    // =====================
    // OCTAVE 1
    // 1 2 3 4 5 6 7
    // =====================

    Digit1: {
        normal: "C1",
        sharp: "C#1"
    },

    Digit2: {
        normal: "D1",
        sharp: "D#1"
    },

    Digit3: {
        normal: "E1"
    },

    Digit4: {
        normal: "F1",
        sharp: "F#1"
    },

    Digit5: {
        normal: "G1",
        sharp: "G#1"
    },

    Digit6: {
        normal: "A1",
        sharp: "A#1"
    },

    Digit7: {
        normal: "B1"
    },



    // =====================
    // OCTAVE 2
    // 8 9 0 Q W E R
    // =====================

    Digit8: {
        normal: "C2",
        sharp: "C#2"
    },

    Digit9: {
        normal: "D2",
        sharp: "D#2"
    },

    Digit0: {
        normal: "E2"
    },

    KeyQ: {
        normal: "F2",
        sharp: "F#2"
    },

    KeyW: {
        normal: "G2",
        sharp: "G#2"
    },

    KeyE: {
        normal: "A2",
        sharp: "A#2"
    },

    KeyR: {
        normal: "B2"
    },



    // =====================
    // OCTAVE 3
    // T Y U I O P A
    // =====================

    KeyT: {
        normal: "C3",
        sharp: "C#3"
    },

    KeyY: {
        normal: "D3",
        sharp: "D#3"
    },

    KeyU: {
        normal: "E3"
    },

    KeyI: {
        normal: "F3",
        sharp: "F#3"
    },

    KeyO: {
        normal: "G3",
        sharp: "G#3"
    },

    KeyP: {
        normal: "A3",
        sharp: "A#3"
    },

    KeyA: {
        normal: "B3"
    },



    // =====================
    // OCTAVE 4
    // S D F G H J K
    // =====================

    KeyS: {
        normal: "C4",
        sharp: "C#4"
    },

    KeyD: {
        normal: "D4",
        sharp: "D#4"
    },

    KeyF: {
        normal: "E4"
    },

    KeyG: {
        normal: "F4",
        sharp: "F#4"
    },

    KeyH: {
        normal: "G4",
        sharp: "G#4"
    },

    KeyJ: {
        normal: "A4",
        sharp: "A#4"
    },

    KeyK: {
        normal: "B4"
    },



    // =====================
    // OCTAVE 5
    // L Z X C V B N
    // =====================

    KeyL: {
        normal: "C5",
        sharp: "C#5"
    },

    KeyZ: {
        normal: "D5",
        sharp: "D#5"
    },

    KeyX: {
        normal: "E5"
    },

    KeyC: {
        normal: "F5",
        sharp: "F#5"
    },

    KeyV: {
        normal: "G5",
        sharp: "G#5"
    },

    KeyB: {
        normal: "A5",
        sharp: "A#5"
    },

    KeyN: {
        normal: "B5"
    },



    // =====================
    // FINAL C
    // M
    // =====================

    KeyM: {
        normal: "C6",
        sharp: "C#6"
    }

};



/* ========================================
   ALL NOTES THAT APPEAR ON THE PIANO
======================================== */


const pianoNotes = [

    // Octave 1
    "C1", "C#1",
    "D1", "D#1",
    "E1",
    "F1", "F#1",
    "G1", "G#1",
    "A1", "A#1",
    "B1",

    // Octave 2
    "C2", "C#2",
    "D2", "D#2",
    "E2",
    "F2", "F#2",
    "G2", "G#2",
    "A2", "A#2",
    "B2",

    // Octave 3
    "C3", "C#3",
    "D3", "D#3",
    "E3",
    "F3", "F#3",
    "G3", "G#3",
    "A3", "A#3",
    "B3",

    // Octave 4
    "C4", "C#4",
    "D4", "D#4",
    "E4",
    "F4", "F#4",
    "G4", "G#4",
    "A4", "A#4",
    "B4",

    // Octave 5
    "C5", "C#5",
    "D5", "D#5",
    "E5",
    "F5", "F#5",
    "G5", "G#5",
    "A5", "A#5",
    "B5",

// Octave 6
"C6", "C#6",
"D6", "D#6",
"E6",
"F6", "F#6",
"G6", "G#6",
"A6", "A#6",
"B6",

// Final C
"C7"
];



/* ========================================
   CREATE THE VISUAL PIANO
======================================== */


function createPiano() {

    pianoNotes.forEach(function(note) {

        const key = document.createElement("div");


        if (note.includes("#")) {

            key.classList.add("black-key");

        } else {

            key.classList.add("white-key");

        }


        key.dataset.note = note;


        piano.appendChild(key);

    });

}


createPiano();



/* ========================================
   FIND WHICH NOTE USER PRESSED
======================================== */


function getNote(event) {

    const keyboardKey = notes[event.code];


    if (!keyboardKey) {
        return null;
    }


    // Shift = sharp
    // but only if that note actually has a sharp

    if (event.shiftKey && keyboardKey.sharp) {

        return keyboardKey.sharp;

    }


    return keyboardKey.normal;

}



/* ========================================
   LIGHT UP KEY
======================================== */


function lightKey(note) {

    const pianoKey = document.querySelector(
        `[data-note="${note}"]`
    );


    if (pianoKey) {

        pianoKey.classList.add("active");

    }

}



/* ========================================
   TURN LIGHT OFF
======================================== */


function unlightKey(note) {

    const pianoKey = document.querySelector(
        `[data-note="${note}"]`
    );


    if (pianoKey) {

        pianoKey.classList.remove("active");

    }

}


function createNoteParticle(note) {

    const particleArea =
        document.getElementById("note-particles");

    const pianoKey =
        document.querySelector(
            `[data-note="${note}"]`
        );

    if (!pianoKey) {
        return;
    }


    // Position of the actual piano key
    const keyRect =
        pianoKey.getBoundingClientRect();

    const sceneRect =
        document
            .querySelector(".piano-scene")
            .getBoundingClientRect();


    const startX =
        keyRect.left
        - sceneRect.left
        + keyRect.width / 2;

    const startY =
        sceneRect.bottom
        - keyRect.top
        - 30;


    // =========================
    // MAIN GLOWING NOTE
    // =========================

    const particle =
        document.createElement("div");

    particle.classList.add("note-particle");


    // Only show note name
    // Example: C4, F#3
    particle.textContent = note;


    particle.style.left =
        startX + "px";

    particle.style.bottom =
        startY + "px";


    // Every note moves slightly differently

    const drift =
        Math.random() * 80 - 40;

    const rotation =
        Math.random() * 16 - 8;

    particle.style.setProperty(
        "--drift",
        drift + "px"
    );

    particle.style.setProperty(
        "--rotation",
        rotation + "deg"
    );


    particleArea.appendChild(particle);



    // =========================
    // SMALL LIGHT PARTICLES
    // =========================

    for (let i = 0; i < 5; i++) {

        const spark =
            document.createElement("div");

        spark.classList.add("note-spark");


        spark.style.left =
            startX + "px";

        spark.style.bottom =
            startY + "px";


        const sparkDrift =
            Math.random() * 120 - 60;

        const sparkRise =
            100 + Math.random() * 180;

        const delay =
            Math.random() * 0.25;


        spark.style.setProperty(
            "--spark-drift",
            sparkDrift + "px"
        );

        spark.style.setProperty(
            "--spark-rise",
            sparkRise + "px"
        );

        spark.style.animationDelay =
            delay + "s";


        particleArea.appendChild(spark);


        setTimeout(function() {

            spark.remove();

        }, 1800);

    }



    // Remove main note after animation

    setTimeout(function() {

        particle.remove();

    }, 2800);

}




const soundFiles = {

    // OCTAVE 1
    "C1": "sounds/C1.wav",
    "C#1": "sounds/Cs1.wav",
    "D1": "sounds/D1.wav",
    "D#1": "sounds/Ds1.wav",
    "E1": "sounds/E1.wav",
    "F1": "sounds/F1.wav",
    "F#1": "sounds/Fs1.wav",
    "G1": "sounds/G1.wav",
    "G#1": "sounds/Gs1.wav",
    "A1": "sounds/A1.wav",
    "A#1": "sounds/As1.wav",
    "B1": "sounds/B1.wav",

    // OCTAVE 2
    "C2": "sounds/C2.wav",
    "C#2": "sounds/Cs2.wav",
    "D2": "sounds/D2.wav",
    "D#2": "sounds/Ds2.wav",
    "E2": "sounds/E2.wav",
    "F2": "sounds/F2.wav",
    "F#2": "sounds/Fs2.wav",
    "G2": "sounds/G2.wav",
    "G#2": "sounds/Gs2.wav",
    "A2": "sounds/A2.wav",
    "A#2": "sounds/As2.wav",
    "B2": "sounds/B2.wav",

    // OCTAVE 3
    "C3": "sounds/C3.wav",
    "C#3": "sounds/Cs3.wav",
    "D3": "sounds/D3.wav",
    "D#3": "sounds/Ds3.wav",
    "E3": "sounds/E3.wav",
    "F3": "sounds/F3.wav",
    "F#3": "sounds/Fs3.wav",
    "G3": "sounds/G3.wav",
    "G#3": "sounds/Gs3.wav",
    "A3": "sounds/A3.wav",
    "A#3": "sounds/As3.wav",
    "B3": "sounds/B3.wav",

    // OCTAVE 4
    "C4": "sounds/C4.wav",
    "C#4": "sounds/Cs4.wav",
    "D4": "sounds/D4.wav",
    "D#4": "sounds/Ds4.wav",
    "E4": "sounds/E4.wav",
    "F4": "sounds/F4.wav",
    "F#4": "sounds/Fs4.wav",
    "G4": "sounds/G4.wav",
    "G#4": "sounds/Gs4.wav",
    "A4": "sounds/A4.wav",
    "A#4": "sounds/As4.wav",
    "B4": "sounds/B4.wav",

    // OCTAVE 5
    "C5": "sounds/C5.wav",
    "C#5": "sounds/Cs5.wav",
    "D5": "sounds/D5.wav",
    "D#5": "sounds/Ds5.wav",
    "E5": "sounds/E5.wav",
    "F5": "sounds/F5.wav",
    "F#5": "sounds/Fs5.wav",
    "G5": "sounds/G5.wav",
    "G#5": "sounds/Gs5.wav",
    "A5": "sounds/A5.wav",
    "A#5": "sounds/As5.wav",
    "B5": "sounds/B5.wav",

    // OCTAVE 6
    "C6": "sounds/C6.wav",
    "C#6": "sounds/Cs6.wav",
    "D6": "sounds/D6.wav",
    "D#6": "sounds/Ds6.wav",
    "E6": "sounds/E6.wav",
    "F6": "sounds/F6.wav",
    "F#6": "sounds/Fs6.wav",
    "G6": "sounds/G6.wav",
    "G#6": "sounds/Gs6.wav",
    "A6": "sounds/A6.wav",
    "A#6": "sounds/As6.wav",
    "B6": "sounds/B6.wav",

    // OCTAVE 7
    "C7": "sounds/C7.wav"


    

};

let pianoFont = 1;
function getSoundFile(note) {
    const noteName = note.replace("#", "s");
    const velocity = noteVelocity <= 63 ? "soft" : "hard";
    const prefix = pianoFont === 2 ? "Font2" : "";
    return "sounds/" + prefix + noteName + velocity + ".wav";
}


const pianoFontSelect =
    document.getElementById("piano-font");

pianoFontSelect.addEventListener("change", function() {
    pianoFont = Number(pianoFontSelect.value);
});


/* ========================================
   SUSTAIN SYSTEM
======================================== */


const sustainButton =
    document.getElementById("sustain-button");


// Sustain starts ON
let sustainAlwaysOn = true;


// Is Space currently being held?
let spaceHeld = false;


// Every sound currently playing
const voices = [];


// Which piano sound belongs to each
// physical computer key currently held
const pressedVoices = {};



/* ========================================
   IS SUSTAIN ACTIVE RIGHT NOW?
======================================== */


function isSustainActive() {

    /*
        Button ON:
        normal = sustain
        Space = no sustain

        Button OFF:
        normal = no sustain
        Space = sustain
    */

    if (sustainAlwaysOn) {

        return !spaceHeld;

    } else {

        return spaceHeld;

    }

}



/* ========================================
   PLAY SOUND
======================================== */
function transposeNote(note, semitones) {

    const noteNames = [
        "C", "C#",
        "D", "D#",
        "E",
        "F", "F#",
        "G", "G#",
        "A", "A#",
        "B"
    ];

    const match = note.match(/^([A-G]#?)(\d+)$/);

    if (!match) {
        return note;
    }

    const noteName = match[1];
    const octave = Number(match[2]);

    const noteIndex =
        noteNames.indexOf(noteName);

    const absoluteNote =
        octave * 12 +
        noteIndex +
        semitones;

    const newOctave =
        Math.floor(absoluteNote / 12);

    const newNoteName =
        noteNames[
            ((absoluteNote % 12) + 12) % 12
        ];

    return newNoteName + newOctave;
}


function playSound(note, keyboardCode) {

    // Move the note according to transpose
    const transposedNote =
        transposeNote(note, transpose);


    // Find the WAV of the NEW note
    const soundFile =
        getSoundFile(transposedNote);


    if (!soundFile) {

        console.log(
            "No sound found for:",
            transposedNote
        );

        return;
    }


    console.log(
        note,
        "→",
        transposedNote
    );

const audio =
    new Audio(soundFile);

audio.volume =
    masterVolume;
    
    const voice = {

        audio: audio,

        note: transposedNote,

        keyboardCode: keyboardCode,

        released: false,

        stopping: false

    };


    voices.push(voice);


    pressedVoices[keyboardCode] = voice;


    audio.play().catch(function(error) {
        console.error("Audio:", audio.src, error);
        removeVoice(voice);
    });


    // Clean it up when the WAV naturally finishes

    audio.addEventListener("ended", function() {

        removeVoice(voice);

    });

}



/* ========================================
   REMOVE FINISHED SOUND
======================================== */


function removeVoice(voice) {

    const index = voices.indexOf(voice);


    if (index !== -1) {

        voices.splice(index, 1);

    }


    if (
        pressedVoices[voice.keyboardCode]
        === voice
    ) {

        delete pressedVoices[
            voice.keyboardCode
        ];

    }

}



/* ========================================
   FADE OUT SOUND
======================================== */


function stopVoice(voice) {

    if (!voice) {
        return;
    }


    if (voice.stopping) {
        return;
    }


    voice.stopping = true;


    const audio = voice.audio;


    const fadeTime = 180;

    const fadeSteps = 12;

    const intervalTime =
        fadeTime / fadeSteps;


    const volumeStep =
        audio.volume / fadeSteps;


    const fade = setInterval(function() {

        if (audio.volume > volumeStep) {

            audio.volume -= volumeStep;

        } else {

            clearInterval(fade);

            audio.pause();

            audio.currentTime = 0;

            removeVoice(voice);

        }

    }, intervalTime);

}



/* ========================================
   STOP RELEASED SUSTAINED NOTES
======================================== */

function stopSustainedVoices() {

    voices
        .slice()
        .forEach(function(voice) {

            stopVoice(voice);

        });

}


/* ========================================
   SUSTAIN BUTTON
======================================== */


sustainButton.addEventListener(
    "click",
    function() {


        const sustainWasActive =
            isSustainActive();


        sustainAlwaysOn =
            !sustainAlwaysOn;


        if (sustainAlwaysOn) {

           
            sustainButton.classList.add(
                "sustain-on"
            );

        } else {

           

            sustainButton.classList.remove(
                "sustain-on"
            );

        }


        const sustainIsActive =
            isSustainActive();


        /*
            If this click just turned
            sustain OFF, release any
            notes that were being sustained.
        */

        if (
            sustainWasActive &&
            !sustainIsActive
        ) {

            stopSustainedVoices();

        }

    }
);


/* ========================================
   PERFORMANCE SLIDERS
======================================== */

const trailLengthSlider =
    document.getElementById(
        "trail-length-slider"
    );

const barGlowSlider =
    document.getElementById(
        "bar-glow-slider"
    );

const trailLengthValue =
    document.getElementById(
        "trail-length-value"
    );

const barGlowValue =
    document.getElementById(
        "bar-glow-value"
    );


function updatePerformanceSliders() {

    performanceTrailLength =
        Number(
            trailLengthSlider.value
        ) / 100;

    performanceBarGlow =
        Number(
            barGlowSlider.value
        ) / 100;


    document.documentElement.style
        .setProperty(
            "--performance-trail-length",
            performanceTrailLength
        );


    document.documentElement.style
        .setProperty(
            "--performance-bar-glow",
            performanceBarGlow
        );


    trailLengthValue.textContent =
        trailLengthSlider.value + "%";

    barGlowValue.textContent =
        barGlowSlider.value + "%";


    savePerformanceSettings();

}


trailLengthSlider.addEventListener(
    "input",
    updatePerformanceSliders
);


barGlowSlider.addEventListener(
    "input",
    updatePerformanceSliders
);

/* ========================================
   PERFORMANCE MODE
======================================== */

let performanceStyle = "notes";

let performanceTrailLength = 1;
let performanceBarGlow = 1;


/* ========================================
   PERFORMANCE BUTTONS
======================================== */

const performanceButtons =
    document.querySelectorAll(
        ".performance-option"
    );

const barSettings =
    document.getElementById(
        "bar-settings"
    );


function updatePerformanceSettings() {

    const usesBars =
        performanceStyle === "bars" ||
        performanceStyle === "hybrid";


    barSettings.classList.toggle(
        "hidden",
        !usesBars
    );

}


performanceButtons.forEach(
    function(button) {

        button.addEventListener(
            "click",
            function() {

                performanceStyle =
                    button.dataset.performance;


                performanceButtons.forEach(
                    function(item) {

                        item.classList.toggle(
                            "active",
                            item === button
                        );

                    }
                );


                updatePerformanceSettings();

                savePerformanceSettings();

            }
        );

    }
);

/* ========================================
   LIVE PERFORMANCE BARS
======================================== */

const activeLightBars = [];

const performanceBarSpeed = 55;
const performanceBarMaxTravel = 850;


/* ========================================
   START NEW BAR
======================================== */

function createLightBar(note) {

    const pianoKey =
        document.querySelector(
            `[data-note="${note}"]`
        );

    const scene =
        document.querySelector(".piano-scene");

    if (!pianoKey || !scene) {
        return;
    }


    const keyRect =
        pianoKey.getBoundingClientRect();

    const sceneRect =
        scene.getBoundingClientRect();


    const bar =
        document.createElement("div");

    bar.classList.add(
        "performance-light-bar"
    );


    /* CENTER ON EXACT KEY */

    const keyCenter =
        keyRect.left -
        sceneRect.left +
        keyRect.width / 2;


    const barWidth =
        pianoKey.classList.contains("black-key")
            ? Math.max(keyRect.width * 0.28, 4)
            : Math.max(keyRect.width * 0.24, 5);


    bar.style.width =
        barWidth + "px";

    bar.style.left =
        (keyCenter - barWidth / 2) + "px";


    /* START ABOVE PIANO */

    const startBottom =
        sceneRect.bottom -
        keyRect.top +
        28;


    bar.style.bottom =
        startBottom + "px";


    scene.appendChild(bar);

requestAnimationFrame(function() {

    requestAnimationFrame(function() {

        bar.style.opacity = "0.92";
        bar.style.filter = "blur(0px)";

    });

});

    /* NEW BAR INSTANCE */

    activeLightBars.push({

        note: note,

        element: bar,

        height: 5,

        bottom: startBottom,

        released: false,

        lastTime: performance.now()

    });


    startPerformanceAnimation();
}


/* ========================================
   RELEASE MOST RECENT HELD BAR
======================================== */

function removeLightBar(note) {

    /*
       Search backwards so we release
       the newest bar for this note.
    */

    for (
        let i = activeLightBars.length - 1;
        i >= 0;
        i--
    ) {

        const data =
            activeLightBars[i];


        if (
            data.note === note &&
            !data.released
        ) {

            data.released = true;

            return;
        }
    }
}


/* ========================================
   ANIMATION
======================================== */

let performanceAnimationRunning = false;


function startPerformanceAnimation() {

    if (performanceAnimationRunning) {
        return;
    }

    performanceAnimationRunning = true;

    requestAnimationFrame(
        animatePerformanceBars
    );
}


function animatePerformanceBars(now) {

    for (
        let i = activeLightBars.length - 1;
        i >= 0;
        i--
    ) {

        const data =
            activeLightBars[i];


        const delta =
            Math.min(
                (now - data.lastTime) / 1000,
                0.05
            );

        data.lastTime = now;


        const movement =
            performanceBarSpeed *
            delta;


        /* STILL HOLDING */

        if (!data.released) {

            data.height += movement;

            data.element.style.height =
                data.height + "px";

        }


        /* RELEASED */

        else {

            data.bottom += movement;

            data.element.style.bottom =
                data.bottom + "px";


            /*
               Dreamy fade as it travels
            */

            const progress =
                Math.min(
                    data.bottom /
                    performanceBarMaxTravel,
                    1
                );

if (progress > 0.55) {

    const fadeProgress =
        (progress - 0.55) / 0.45;

    const fade =
        Math.max(
            1 - fadeProgress,
            0
        );

    data.element.style.opacity =
        fade * 0.92;

    data.element.style.filter =
        `blur(${fadeProgress * 6}px)`;
}


            /* FINISHED */

            if (
                data.bottom >=
                performanceBarMaxTravel
            ) {

                data.element.remove();

                activeLightBars.splice(
                    i,
                    1
                );
            }
        }
    }


    if (activeLightBars.length > 0) {

        requestAnimationFrame(
            animatePerformanceBars
        );

    } else {

        performanceAnimationRunning = false;
    }
}

function createPerformanceEffect(note) {

    triggerStormFlash();


    switch (performanceStyle) {

        case "notes":

            createNoteParticle(note);

            break;


        case "bars":

            createLightBar(note);

            break;


        case "hybrid":

            createNoteParticle(note);

            createLightBar(note);

            break;


        case "glow":

            /*
               Nothing extra is created.

               lightKey(note) already makes
               the physical piano key glow.
            */

            break;


        case "off":

            /*
               No floating visual effect.
            */

            break;

    }

}


/* ========================================
   KEY DOWN
======================================== */


document.addEventListener(
    "keydown",
    function(event) {
        if (event.target instanceof Element &&
            event.target.closest("#sheets-panel input, #sheets-panel textarea, #sheets-panel select, [contenteditable='true']")) {
            return;
        }



        /* SPACE = TEMPORARY INVERSION */

        if (event.code === "Space") {

            event.preventDefault();


            if (event.repeat) {
                return;
            }


            const sustainWasActive =
                isSustainActive();


            spaceHeld = true;


            const sustainIsActive =
                isSustainActive();


            /*
                Example:

                Sustain button ON
                + press Space
                = sustain turns OFF

                Therefore stop any notes
                that had already been released.
            */

            if (
                sustainWasActive &&
                !sustainIsActive
            ) {

                stopSustainedVoices();

            }


            return;
        }



        /* NORMAL PIANO KEYS */

        if (event.repeat) {
            return;
        }


        const note = getNote(event);


        if (!note) {
            return;
        }


        noteDisplay.textContent = note;


      
playSound(note, event.code);
lightKey(note);
createPerformanceEffect(note);

    }
);

document.addEventListener(
    "keyup",
    function(event) {
        if (event.target instanceof Element &&
            event.target.closest("#sheets-panel input, #sheets-panel textarea, #sheets-panel select, [contenteditable='true']") &&
            !pressedVoices[event.code] &&
            !(event.code === "Space" && spaceHeld)) {
            return;
        }





        /* SPACE RELEASED */

        if (event.code === "Space") {

            event.preventDefault();


            const sustainWasActive =
                isSustainActive();


            spaceHeld = false;


            const sustainIsActive =
                isSustainActive();


            /*
                Example:

                Sustain button OFF
                + Space held
                = sustain ON

                Release Space
                = sustain turns OFF

                So release sustained notes.
            */

            if (
                sustainWasActive &&
                !sustainIsActive
            ) {

                stopSustainedVoices();

            }


            return;
        }



        /* PIANO KEY RELEASED */

        const keyboardKey =
            notes[event.code];


        if (!keyboardKey) {
            return;
        }



        // Turn visual key off

        unlightKey(
            keyboardKey.normal
        );


        if (keyboardKey.sharp) {

            unlightKey(
                keyboardKey.sharp
            );

        }

        /* Remove performance light bars */

removeLightBar(
    keyboardKey.normal
);

if (keyboardKey.sharp) {

    removeLightBar(
        keyboardKey.sharp
    );

}


        // Find the sound created by
        // this physical computer key

        const voice =
            pressedVoices[event.code];


        if (!voice) {
            return;
        }


        voice.released = true;


        delete pressedVoices[
            event.code
        ];



        /*
            If sustain is OFF,
            fade the sound immediately.

            If sustain is ON,
            leave it playing.
        */

        if (!isSustainActive()) {

            stopVoice(voice);

        }

    }
);/* ========================================
   MASTER CONTROLS
======================================== */

let masterVolume = 0.8;

let noteVelocity = 90;

const velocitySlider =
    document.getElementById("velocity-slider");

const velocityValue =
    document.getElementById("velocity-value");

velocitySlider.addEventListener("input", function() {
    noteVelocity = Number(velocitySlider.value);
    velocityValue.textContent = noteVelocity;
});

let transpose = 0;

/* ========================================
   TRANSPOSE CONTROL
======================================== */

const transposeDown =
    document.getElementById("transpose-down");

const transposeUp =
    document.getElementById("transpose-up");

const transposeValue =
    document.getElementById("transpose-value");


function updateTransposeDisplay() {

    if (transpose > 0) {

        transposeValue.textContent =
            "+" + transpose;

    } else {

        transposeValue.textContent =
            transpose;

    }

}


transposeDown.addEventListener(
    "click",
    function() {

        if (transpose > -12) {

            transpose--;

            updateTransposeDisplay();

        }

    }
);


transposeUp.addEventListener(
    "click",
    function() {

        if (transpose < 12) {

            transpose++;

            updateTransposeDisplay();

        }

    }
);


/* ========================================
   CUSTOMIZE PANEL
======================================== */

const customizeButton =
    document.getElementById("customize-button");

const customizePanel =
    document.getElementById("customize-panel");

const customizeOverlay =
    document.getElementById("customize-overlay");

const closeCustomize =
    document.getElementById("close-customize");


function openCustomize() {
    customizePanel.classList.add("open");
    customizeOverlay.classList.add("open");

    customizeButton.classList.add("customize-hidden");
    cinematicButton.classList.add("customize-hidden");
}


function closeCustomizePanel() {
    customizePanel.classList.remove("open");
    customizeOverlay.classList.remove("open");

    customizeButton.classList.remove("customize-hidden");
    cinematicButton.classList.remove("customize-hidden");
}

customizeButton.addEventListener(
    "click",
    openCustomize
);


closeCustomize.addEventListener(
    "click",
    closeCustomizePanel
);


customizeOverlay.addEventListener(
    "click",
    closeCustomizePanel
);

/* ========================================
   CUSTOMIZATION SETTINGS
======================================== */

const customInputs = {
    accent: document.getElementById("accent-color"),
    background: document.getElementById("background-color"),
    piano: document.getElementById("piano-color"),

    whiteKey: document.getElementById("white-key-color"),
    blackKey: document.getElementById("black-key-color"),
    keyPress: document.getElementById("key-press-color"),

    particle: document.getElementById("particle-color"),
    text: document.getElementById("text-color"),

    bloom: document.getElementById("bloom-slider"),
    keyGlow: document.getElementById("key-glow-slider"),
    backgroundGlow: document.getElementById("background-glow-slider"),
    reflection: document.getElementById("reflection-slider"),
    brightness: document.getElementById("brightness-slider"),
    warmth: document.getElementById("warmth-slider"),

    keyBrightness: document.getElementById("key-brightness-slider"),
    keyContrast: document.getElementById("key-contrast-slider"),
    keyShadow: document.getElementById("key-shadow-slider"),
    blackShine: document.getElementById("black-shine-slider"),

    particles: document.getElementById("particles-slider"),
    particleGlow: document.getElementById("particle-glow-slider"),
    particleSize: document.getElementById("particle-size-slider")
};


/* ========================================
   UPDATE APPEARANCE
======================================== */

function updateAppearance() {

    const root = document.documentElement.style;

    /* COLORS */

    root.setProperty("--accent-color", customInputs.accent.value);
    root.setProperty("--accent", customInputs.accent.value);

    root.setProperty("--background-color", customInputs.background.value);
    root.setProperty("--piano-color", customInputs.piano.value);

    root.setProperty("--white-key-color", customInputs.whiteKey.value);
    root.setProperty("--black-key-color", customInputs.blackKey.value);
    root.setProperty("--key-press-color", customInputs.keyPress.value);

    root.setProperty("--particle-color", customInputs.particle.value);
    root.setProperty("--text-color", customInputs.text.value);


    /* LIGHTING */

    root.setProperty(
        "--bloom",
        Number(customInputs.bloom.value) / 100
    );

    root.setProperty(
        "--key-glow",
        Number(customInputs.keyGlow.value) / 100
    );

    root.setProperty(
        "--background-glow",
        Number(customInputs.backgroundGlow.value) / 100
    );

    root.setProperty(
        "--piano-reflection",
        Number(customInputs.reflection.value) / 100
    );

    root.setProperty(
        "--brightness",
        Number(customInputs.brightness.value) / 100
    );

    root.setProperty(
        "--warmth",
        Number(customInputs.warmth.value) / 100
    );


    /* KEYS */

    root.setProperty(
        "--key-brightness",
        Number(customInputs.keyBrightness.value) / 100
    );

    root.setProperty(
        "--key-contrast",
        Number(customInputs.keyContrast.value) / 100
    );

    root.setProperty(
        "--key-shadow",
        Number(customInputs.keyShadow.value) / 100
    );

    root.setProperty(
        "--black-key-shine",
        Number(customInputs.blackShine.value) / 100
    );


    /* PARTICLES */

    root.setProperty(
        "--particle-intensity",
        Number(customInputs.particles.value) / 100
    );

    root.setProperty(
        "--particle-glow",
        Number(customInputs.particleGlow.value) / 100
    );

    root.setProperty(
        "--particle-size",
        Number(customInputs.particleSize.value) / 100
    );

    updateLabels();
    saveAppearance();
}


/* ========================================
   UPDATE LABELS
======================================== */

function updateLabels() {

    const labels = {
        "bloom-value": customInputs.bloom,
        "key-glow-value": customInputs.keyGlow,
        "background-glow-value": customInputs.backgroundGlow,
        "reflection-value": customInputs.reflection,
        "brightness-value": customInputs.brightness,
        "warmth-value": customInputs.warmth,

        "key-brightness-value": customInputs.keyBrightness,
        "key-contrast-value": customInputs.keyContrast,
        "key-shadow-value": customInputs.keyShadow,
        "black-shine-value": customInputs.blackShine,

        "particles-value": customInputs.particles,
        "particle-glow-value": customInputs.particleGlow,
        "particle-size-value": customInputs.particleSize
    };

    Object.entries(labels).forEach(function ([id, input]) {

        const label = document.getElementById(id);

        if (label) {
            label.textContent = input.value + "%";
        }

    });
}


/* ========================================
   INPUT EVENTS
======================================== */

Object.values(customInputs).forEach(function (input) {

    if (!input) return;

    input.addEventListener("input", function () {

        document
            .querySelectorAll(".preset-button")
            .forEach(function (button) {
                button.classList.remove("active");
            });

        updateAppearance();

    });

});


/* ========================================
   PRESETS
======================================== */

const presets = {

    original: {
        accent: "#e9bd67",
        background: "#080706",
        piano: "#15110d",
        whiteKey: "#eee9df",
        blackKey: "#080808",
        keyPress: "#f1bd59",
        particle: "#e9bd67",
        text: "#e8dfcf",

        bloom: 100,
        keyGlow: 100,
        backgroundGlow: 100,
        reflection: 100,
        brightness: 100,
        warmth: 100,

        keyBrightness: 100,
        keyContrast: 100,
        keyShadow: 100,
        blackShine: 100,

        particles: 100,
        particleGlow: 100,
        particleSize: 100
    },

    bw: {
        accent: "#ffffff",
        background: "#000000",
        piano: "#080808",
        whiteKey: "#ffffff",
        blackKey: "#000000",
        keyPress: "#ffffff",
        particle: "#ffffff",
        text: "#ffffff",

        bloom: 15,
        keyGlow: 70,
        backgroundGlow: 0,
        reflection: 25,
        brightness: 100,
        warmth: 0,

        keyBrightness: 105,
        keyContrast: 115,
        keyShadow: 100,
        blackShine: 30,

        particles: 50,
        particleGlow: 60,
        particleSize: 90
    },

    midnight: {
        accent: "#557cff",
        background: "#02030a",
        piano: "#050712",
        whiteKey: "#dce4ff",
        blackKey: "#02030a",
        keyPress: "#557cff",
        particle: "#6b8cff",
        text: "#dce4ff",

        bloom: 90,
        keyGlow: 130,
        backgroundGlow: 70,
        reflection: 60,
        brightness: 95,
        warmth: 0,

        keyBrightness: 100,
        keyContrast: 110,
        keyShadow: 110,
        blackShine: 80,

        particles: 90,
        particleGlow: 130,
        particleSize: 90
    },

    ice: {
        accent: "#9fe9ff",
        background: "#03090d",
        piano: "#081116",
        whiteKey: "#effcff",
        blackKey: "#031015",
        keyPress: "#9fe9ff",
        particle: "#b9f2ff",
        text: "#e9fbff",

        bloom: 75,
        keyGlow: 120,
        backgroundGlow: 70,
        reflection: 80,
        brightness: 105,
        warmth: 0,

        keyBrightness: 110,
        keyContrast: 105,
        keyShadow: 90,
        blackShine: 90,

        particles: 90,
        particleGlow: 120,
        particleSize: 90
    },

    neon: {
        accent: "#ff2bd6",
        background: "#050008",
        piano: "#0b0610",
        whiteKey: "#f7eaff",
        blackKey: "#050007",
        keyPress: "#00eaff",
        particle: "#ff2bd6",
        text: "#fff0fc",

        bloom: 160,
        keyGlow: 180,
        backgroundGlow: 120,
        reflection: 80,
        brightness: 100,
        warmth: 0,

        keyBrightness: 100,
        keyContrast: 120,
        keyShadow: 120,
        blackShine: 110,

        particles: 150,
        particleGlow: 180,
        particleSize: 110
    }
};


function applyPreset(name) {

    const preset = presets[name];

    if (!preset) return;

    Object.entries(preset).forEach(function ([key, value]) {

        if (customInputs[key]) {
            customInputs[key].value = value;
        }

    });

    document
        .querySelectorAll(".preset-button")
        .forEach(function (button) {

            button.classList.toggle(
                "active",
                button.dataset.preset === name
            );

        });

    updateAppearance();
}


document
    .querySelectorAll(".preset-button")
    .forEach(function (button) {

        button.addEventListener("click", function () {
            applyPreset(button.dataset.preset);
        });

    });


/* ========================================
   PIANO FINISH
======================================== */

let currentFinish = "glossy";

document
    .querySelectorAll(".finish-option")
    .forEach(function (button) {

        button.addEventListener("click", function () {

            currentFinish = button.dataset.finish;

            document.body.dataset.pianoFinish =
                currentFinish;

            document
                .querySelectorAll(".finish-option")
                .forEach(function (item) {

                    item.classList.toggle(
                        "active",
                        item === button
                    );

                });

            saveAppearance();

        });

    });


/* ========================================
   SAVE APPEARANCE
======================================== */

function saveAppearance() {

    const settings = {};

    Object.entries(customInputs)
        .forEach(function ([key, input]) {

            if (input) {
                settings[key] = input.value;
            }

        });

    settings.finish = currentFinish;

    localStorage.setItem(
        "virtualPianoAppearance",
        JSON.stringify(settings)
    );
}


/* ========================================
   LOAD APPEARANCE
======================================== */

function loadAppearance() {

    const saved =
        localStorage.getItem(
            "virtualPianoAppearance"
        );

    if (!saved) {
        applyPreset("original");
        return;
    }

    try {

        const settings = JSON.parse(saved);

        Object.entries(settings)
            .forEach(function ([key, value]) {

                if (customInputs[key]) {
                    customInputs[key].value = value;
                }

            });

        currentFinish =
            settings.finish || "glossy";

        document.body.dataset.pianoFinish =
            currentFinish;

        document
            .querySelectorAll(".finish-option")
            .forEach(function (button) {

                button.classList.toggle(
                    "active",
                    button.dataset.finish === currentFinish
                );

            });

        updateAppearance();

    } catch (error) {

        localStorage.removeItem(
            "virtualPianoAppearance"
        );

        applyPreset("original");
    }
}


/* ========================================
   RESET
======================================== */

const resetCustomize =
    document.getElementById("reset-customize");

resetCustomize.addEventListener("click", function () {

    localStorage.removeItem(
        "virtualPianoAppearance"
    );

    currentFinish = "glossy";

    document.body.dataset.pianoFinish =
        "glossy";

    applyPreset("original");

});


loadAppearance();

/* ========================================
   SAVE PERFORMANCE SETTINGS
======================================== */

function savePerformanceSettings() {

    const settings = {

        style:
            performanceStyle,

        trailLength:
            trailLengthSlider.value,

        barGlow:
            barGlowSlider.value

    };


    localStorage.setItem(
        "virtualPianoPerformance",
        JSON.stringify(settings)
    );

}


/* ========================================
   LOAD PERFORMANCE SETTINGS
======================================== */

function loadPerformanceSettings() {

    const saved =
        localStorage.getItem(
            "virtualPianoPerformance"
        );


    if (saved) {

        try {

            const settings =
                JSON.parse(saved);


            performanceStyle =
                settings.style ||
                "notes";


            trailLengthSlider.value =
                settings.trailLength ||
                100;


            barGlowSlider.value =
                settings.barGlow ||
                100;

        }

        catch (error) {

            performanceStyle =
                "notes";

        }

    }


    performanceButtons.forEach(
        function(button) {

            button.classList.toggle(
                "active",

                button.dataset.performance ===
                performanceStyle
            );

        }
    );


    updatePerformanceSettings();

    updatePerformanceSliders();

}


loadPerformanceSettings();

/* ========================================
   IMMERSIVE BACKGROUND MODES
======================================== */

let backgroundMode = "classic";

const backgroundButtons =
    document.querySelectorAll(
        ".background-mode-button"
    );

const backgroundLayers =
    document.querySelectorAll(
        ".background-mode-layer"
    );


function setBackgroundMode(mode) {


    backgroundMode = mode;

    document.body.dataset.world = mode;

    backgroundButtons.forEach(function(button) {

        button.classList.toggle(
            "active",
            button.dataset.background === mode
        );

    });


    backgroundLayers.forEach(function(layer) {

        layer.classList.toggle(
            "active",
            layer.dataset.bgLayer === mode
        );

    });

}


backgroundButtons.forEach(function(button) {

    button.addEventListener(
        "click",
        function() {

            setBackgroundMode(
                button.dataset.background
            );

        }
    );

});


/* ========================================
   STORM REACTION
======================================== */

function triggerStorm() {

    if (backgroundMode !== "storm") {
        return;
    }


    const lightningLayer =
        document.getElementById(
            "lightning-layer"
        );


    /* SCREEN FLASH */

    const flash =
        document.createElement("div");

    flash.className = "storm-flash";

    lightningLayer.appendChild(flash);


    /* LIGHTNING */

    const bolt =
        document.createElement("div");

    bolt.className =
        "lightning-bolt";


    bolt.style.left =
        (15 + Math.random() * 70)
        + "%";


    bolt.style.setProperty(
        "--bolt-angle",
        (-12 + Math.random() * 24)
        + "deg"
    );


    lightningLayer.appendChild(
        bolt
    );


    setTimeout(function() {

        flash.remove();
        bolt.remove();

    }, 500);

}


/* ========================================
   STORM WORLD
======================================== */

const stormWorld =
    document.getElementById("storm-world");


let stormHits = [];

function triggerStormFlash() {

    if (document.body.dataset.world !== "storm") {
        return;
    }

    const now = performance.now();

    // Guardamos las notas tocadas durante los últimos 180ms
    stormHits.push(now);

    stormHits = stormHits.filter(function(time) {
        return now - time < 180;
    });

    const intensity =
        Math.min(stormHits.length, 5);


    // Reiniciar animación
    stormWorld.classList.remove(
        "flash",
        "flash-medium",
        "flash-strong"
    );

    void stormWorld.offsetWidth;


    // Una nota
    if (intensity === 1) {

        stormWorld.classList.add("flash");

    }

    // Pequeño acorde
    else if (intensity <= 3) {

        stormWorld.classList.add("flash-medium");

    }

    // Acorde grande / muchas notas
    else {

        stormWorld.classList.add("flash-strong");

    }


    setTimeout(function() {

        stormWorld.classList.remove(
            "flash",
            "flash-medium",
            "flash-strong"
        );

    }, 1100);

}

const cinematicButton =
    document.getElementById("cinematic-button");

cinematicButton.addEventListener("click", function() {
    document.body.classList.toggle("cinematic");

    if (document.body.classList.contains("cinematic")) {
        cinematicButton.textContent = "EXIT";
    } else {
        cinematicButton.textContent = "◉ CINEMATIC";
    }
});

const toggleChordsButton = document.getElementById("toggle-chords");
toggleChordsButton.addEventListener("click", function () {
    noteDisplay.classList.toggle("hidden-chords");

    if (noteDisplay.classList.contains("hidden-chords")) {
        toggleChordsButton.textContent = "SHOW CHORDS";
    } else {
        toggleChordsButton.textContent = "HIDE CHORDS";
    }
});

(function() {
    const panel = document.getElementById("sheets-panel");
    const toggle = document.getElementById("sheets-button");
    const select = document.getElementById("sheet-select");
    const editor = document.getElementById("sheet-editor");
    const title = document.getElementById("sheet-title");
    const text = document.getElementById("sheet-text");
    const reader = document.getElementById("sheet-reader");
    const tools = document.getElementById("sheets-play-tools");
    const edit = document.getElementById("sheet-edit");
    const status = document.getElementById("sheet-status");
    const scrollButton = document.getElementById("sheet-scroll");
    const speed = document.getElementById("sheet-speed");
    const fontValue = document.getElementById("sheet-font-value");
    const storageKey = "pianowbSheetsV1";
    let sheets = [];
    let activeId = null;
    let fontSize = 18;
    let scrolling = false;
    let frame = 0;
    let lastTime = 0;
    let remainder = 0;

    function makeSheet() {
        return { id: Date.now().toString(36) + Math.random().toString(36).slice(2), title: "", text: "" };
    }

    try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
        if (saved) {
            sheets = Array.isArray(saved.sheets) ? saved.sheets.filter(function(sheet) {
                return sheet && typeof sheet.id === "string" && typeof sheet.title === "string" && typeof sheet.text === "string";
            }) : [];
            activeId = saved.activeId;
            fontSize = Math.max(12, Math.min(36, Number(saved.fontSize) || 18));
            speed.value = Math.max(5, Math.min(100, Number(saved.speed) || 25));
        }
    } catch (error) {
        console.warn("Could not load sheets:", error);
    }

    if (!sheets.length) sheets.push(makeSheet());
    if (!sheets.some(function(sheet) { return sheet.id === activeId; })) activeId = sheets[0].id;

    function current() {
        return sheets.find(function(sheet) { return sheet.id === activeId; });
    }

    function save() {
        try {
            localStorage.setItem(storageKey, JSON.stringify({ sheets, activeId, fontSize, speed: Number(speed.value) }));
            status.textContent = "";
        } catch (error) {
            status.textContent = "Storage unavailable or full. Copy your sheet before closing.";
        }
    }

    function refreshSelect() {
        select.replaceChildren();
        sheets.forEach(function(sheet) {
            const option = document.createElement("option");
            option.value = sheet.id;
            option.textContent = sheet.title.trim() || "Untitled sheet";
            select.appendChild(option);
        });
        select.value = activeId;
    }

    function setFont() {
        reader.style.fontSize = fontSize + "px";
        text.style.fontSize = fontSize + "px";
        fontValue.textContent = fontSize + "px";
    }

    function stopScroll() {
        scrolling = false;
        cancelAnimationFrame(frame);
        scrollButton.textContent = "▶ Auto-scroll";
        scrollButton.setAttribute("aria-pressed", "false");
        lastTime = 0;
        remainder = 0;
    }

    function tick(now) {
        if (!scrolling) return;
        if (lastTime) {
            remainder += Math.min((now - lastTime) / 1000, 0.1) * Number(speed.value);
            const step = Math.floor(remainder);
            if (step) {
                reader.scrollTop += step;
                remainder -= step;
            }
        }
        lastTime = now;
        if (reader.scrollTop + reader.clientHeight >= reader.scrollHeight - 1) {
            stopScroll();
            return;
        }
        frame = requestAnimationFrame(tick);
    }

    function setEditing(value) {
        stopScroll();
        editor.hidden = !value;
        reader.hidden = value;
        tools.hidden = value;
        edit.textContent = value ? "Done" : "Edit";
        if (value) {
            text.focus();
        } else {
            reader.textContent = current().text || "Your sheet is empty. Click Edit to paste notes.";
            reader.scrollTop = 0;
            if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
        }
    }

    function loadSheet() {
        const sheet = current();
        title.value = sheet.title;
        text.value = sheet.text;
        refreshSelect();
        setEditing(!sheet.text.trim());
        save();
    }

    function updateSheet() {
        const sheet = current();
        sheet.title = title.value;
        sheet.text = text.value;
        refreshSelect();
        save();
    }

    function closePanel() {
        stopScroll();
        panel.hidden = true;
        document.body.classList.remove("sheets-open");
        toggle.setAttribute("aria-expanded", "false");
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    }

    toggle.addEventListener("click", function() {
        if (!panel.hidden) {
            closePanel();
            return;
        }
        panel.hidden = false;
        document.body.classList.add("sheets-open");
        toggle.setAttribute("aria-expanded", "true");
        loadSheet();
        toggle.blur();
    });

    document.getElementById("sheets-close").addEventListener("click", closePanel);
    document.getElementById("customize-button").addEventListener("click", closePanel);
    title.addEventListener("input", updateSheet);
    text.addEventListener("input", updateSheet);

    select.addEventListener("change", function() {
        activeId = select.value;
        loadSheet();
        select.blur();
    });

    document.getElementById("sheet-new").addEventListener("click", function() {
        const sheet = makeSheet();
        sheets.push(sheet);
        activeId = sheet.id;
        loadSheet();
        title.focus();
    });

    edit.addEventListener("click", function() {
        updateSheet();
        setEditing(editor.hidden);
    });

    document.getElementById("sheet-save").addEventListener("click", function() {
        updateSheet();
        setEditing(false);
    });

    document.getElementById("sheet-delete").addEventListener("click", function() {
        if (!window.confirm("Delete this sheet?")) return;
        sheets = sheets.filter(function(sheet) { return sheet.id !== activeId; });
        if (!sheets.length) sheets.push(makeSheet());
        activeId = sheets[0].id;
        loadSheet();
    });

    document.getElementById("sheet-font-down").addEventListener("click", function() {
        fontSize = Math.max(12, fontSize - 2);
        setFont();
        save();
        this.blur();
    });

    document.getElementById("sheet-font-up").addEventListener("click", function() {
        fontSize = Math.min(36, fontSize + 2);
        setFont();
        save();
        this.blur();
    });

    scrollButton.addEventListener("click", function() {
        if (scrolling) {
            stopScroll();
        } else if (reader.scrollHeight > reader.clientHeight) {
            if (reader.scrollTop + reader.clientHeight >= reader.scrollHeight - 1) reader.scrollTop = 0;
            scrolling = true;
            scrollButton.textContent = "Ⅱ Pause";
            scrollButton.setAttribute("aria-pressed", "true");
            frame = requestAnimationFrame(tick);
        }
        this.blur();
    });

    speed.addEventListener("input", save);
    speed.addEventListener("change", function() { this.blur(); });
    document.getElementById("sheet-top").addEventListener("click", function() {
        stopScroll();
        reader.scrollTop = 0;
        this.blur();
    });

    setFont();
    refreshSelect();
})();

(function() {
    const panel = document.getElementById("sheets-panel");
    const header = panel.querySelector(".sheets-header");
    const handle = document.createElement("div");
    handle.id = "sheet-resize-handle";
    handle.title = "Resize sheets";
    panel.appendChild(handle);

    const margin = 8;
    const clamp = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max));

    function bounds() {
        return { width: window.innerWidth, height: window.innerHeight };
    }

    function fit() {
        if (panel.hidden) return;
        const rect = panel.getBoundingClientRect();
        const size = bounds();
        const width = Math.min(rect.width, size.width - margin * 2);
        const height = Math.min(rect.height, size.height - margin * 2);
        panel.style.width = width + "px";
        panel.style.height = height + "px";
        panel.style.left = clamp(rect.left, margin, size.width - width - margin) + "px";
        panel.style.top = clamp(rect.top, margin, size.height - height - margin) + "px";
    }

    function start(event, resizing) {
        if (event.button !== 0 || (!resizing && event.target.closest("button, select, input, textarea, label"))) return;
        event.preventDefault();
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
        fit();
        const rect = panel.getBoundingClientRect();
        const target = event.currentTarget;
        const pointer = event.pointerId;
        const x = event.clientX;
        const y = event.clientY;
        target.setPointerCapture(pointer);

        function move(e) {
            if (e.pointerId !== pointer) return;
            const size = bounds();
            const dx = e.clientX - x;
            const dy = e.clientY - y;
            if (resizing) {
                const maxWidth = size.width - rect.left - margin;
                const maxHeight = size.height - rect.top - margin;
                panel.style.width = clamp(rect.width + dx, Math.min(320, maxWidth), maxWidth) + "px";
                panel.style.height = clamp(rect.height + dy, Math.min(200, maxHeight), maxHeight) + "px";
            } else {
                panel.style.left = clamp(rect.left + dx, margin, size.width - rect.width - margin) + "px";
                panel.style.top = clamp(rect.top + dy, margin, size.height - rect.height - margin) + "px";
            }
        }

        function end(e) {
            if (e.pointerId !== pointer) return;
            target.removeEventListener("pointermove", move);
            target.removeEventListener("pointerup", end);
            target.removeEventListener("pointercancel", end);
            target.removeEventListener("lostpointercapture", end);
            if (target.hasPointerCapture(pointer)) target.releasePointerCapture(pointer);
        }

        target.addEventListener("pointermove", move);
        target.addEventListener("pointerup", end);
        target.addEventListener("pointercancel", end);
        target.addEventListener("lostpointercapture", end);
    }

    header.addEventListener("pointerdown", event => start(event, false));
    handle.addEventListener("pointerdown", event => start(event, true));
    document.getElementById("sheets-button").addEventListener("click", fit);
    window.addEventListener("resize", fit);
})();
