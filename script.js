
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

/* =========================================
   1. BASIC SETUP
========================================= */

const $ = id => document.getElementById(id);

const screens = {
    welcome: $('welcomeScreen'),
    message: $('messageScreen'),
    countdown: $('countdownScreen'),
    wishes: $('starWishesScreen'),
    drone: $('droneShowScreen')
};


/* =========================================
   2. BACKGROUND MUSIC + MUSIC TOGGLE
========================================= */

const backgroundMusic = $('backgroundMusic');
const musicToggle = $('musicToggle');

let musicPlaying = false;

if (backgroundMusic) {
    backgroundMusic.loop = true;
    backgroundMusic.volume = 0.45;
    backgroundMusic.preload = 'auto';
}

// Music starts ONLY when the user clicks the button.
musicToggle?.addEventListener('click', async () => {
    if (!backgroundMusic) return;

    if (!musicPlaying) {
        try {
            await backgroundMusic.play();

            musicPlaying = true;

            musicToggle.textContent = '♫ MUSIC: ON';
            musicToggle.classList.add('music-on');

        } catch (error) {
            console.warn('Background music could not start:', error);
            musicToggle.textContent = '♫ MUSIC: OFF';
        }

    } else {
        backgroundMusic.pause();

        musicPlaying = false;

        musicToggle.textContent = '♫ MUSIC: OFF';
        musicToggle.classList.remove('music-on');
    }
});


/* =========================================
   3. SCREEN NAVIGATION
========================================= */

function changeScreen(from, to, callback) {
    if (!from || !to) return;

    from.style.transition = 'opacity .8s ease';
    from.style.opacity = '0';

    setTimeout(() => {
        from.classList.remove('active');
        from.style.display = 'none';
        from.style.opacity = '1';

        to.style.display = 'flex';
        to.classList.add('active');
        to.style.opacity = '0';

        requestAnimationFrame(() => {
            to.style.transition = 'opacity .8s ease';
            to.style.opacity = '1';
        });

        if (callback) callback();
    }, 800);
}


/* =========================================
   4. STAR GENERATOR
========================================= */

function seedStars(id, count, className) {
    const container = $(id);
    if (!container) return;

    for (let i = 0; i < count; i++) {
        const star = document.createElement('i');

        star.className = className;
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';

        const size = .7 + Math.random() * 2.1;

        star.style.width = size + 'px';
        star.style.height = size + 'px';

        star.style.animationDuration =
            (2 + Math.random() * 4) + 's';

        star.style.animationDelay =
            (Math.random() * 5) + 's';

        container.appendChild(star);
    }
}

seedStars('stars', 180, 'star');
seedStars('messageStars', 190, 'message-star');
seedStars('wishStars', 230, 'wish-star');


/* =========================================
   5. SHOOTING STARS
========================================= */

function createShootingStars(id, count) {
    const container = $(id);
    if (!container) return;

    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');

        star.className = 'shooting-star';

        star.style.left = (20 + Math.random() * 100) + '%';
        star.style.top = (Math.random() * 75) + '%';

        star.style.animationDuration =
            (4 + Math.random() * 7) + 's';

        star.style.animationDelay =
            (Math.random() * 10) + 's';

        container.appendChild(star);
    }
}

createShootingStars('messageShootingStars', 9);
createShootingStars('wishShootingStars', 8);


/* =========================================
   6. GOLDEN FLOATING PARTICLES
========================================= */

function createParticles(id, count, className) {
    const container = $(id);
    if (!container) return;

    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');

        particle.className = className;
        particle.style.left = Math.random() * 100 + '%';

        const size = 1.2 + Math.random() * 2.5;

        particle.style.width = size + 'px';
        particle.style.height = size + 'px';

        particle.style.animationDuration =
            (8 + Math.random() * 15) + 's';

        particle.style.animationDelay =
            (-Math.random() * 20) + 's';

        container.appendChild(particle);
    }
}

createParticles('goldenParticles', 55, 'golden-particle');
createParticles('messageParticles', 45, 'message-particle');
createParticles('wishParticles', 65, 'message-particle');


/* =========================================
   7. FIRST PAGE FIREWORKS
========================================= */

const fireworksContainer = $('fireworks');

if (fireworksContainer) {
    const positions = [
        [12, 22], [82, 18], [25, 65],
        [90, 58], [65, 35], [8, 75],
        [48, 15], [75, 80], [35, 30],
        [57, 72]
    ];

    const colors = [
        '#ffd36a',
        '#ffb6a1',
        '#a9d8ff',
        '#e8b8ff',
        '#ffffff'
    ];

    positions.forEach((position, index) => {
        const firework = document.createElement('div');

        firework.className = 'firework';
        firework.style.left = position[0] + '%';
        firework.style.top = position[1] + '%';

        firework.style.animationDelay =
            (index * .65) + 's';

        firework.style.background =
            colors[index % colors.length];

        fireworksContainer.appendChild(firework);
    });
}


/* =========================================
   8. SCREEN BUTTONS
========================================= */

$('enterBtn')?.addEventListener('click', () => {
    // Music is controlled separately by the MUSIC button.
    changeScreen(screens.welcome, screens.message);
});

$('nextBtn')?.addEventListener('click', () => {
    changeScreen(screens.message, screens.countdown);
});


/* =========================================
   9. COUNTDOWN SOUND SYSTEM
========================================= */

let audio = null;

function initAudio() {
    if (!audio) {
        const AudioContext =
            window.AudioContext || window.webkitAudioContext;

        if (AudioContext) {
            audio = new AudioContext();
        }
    }

    if (audio && audio.state === 'suspended') {
        audio.resume();
    }
}

function chime(frequency = 880, delay = 0, volume = .055) {
    if (!audio) return;

    const oscillator = audio.createOscillator();
    const gain = audio.createGain();

    const start = audio.currentTime + delay;

    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;

    oscillator.connect(gain);
    gain.connect(audio.destination);

    gain.gain.setValueAtTime(.0001, start);

    gain.gain.exponentialRampToValueAtTime(
        volume,
        start + .04
    );

    gain.gain.exponentialRampToValueAtTime(
        .0001,
        start + .9
    );

    oscillator.start(start);
    oscillator.stop(start + 1);
}

function chord() {
    [659.25, 783.99, 987.77, 1174.66].forEach(
        (frequency, i) => {
            chime(frequency, i * .13);
        }
    );
}


/* =========================================
   10. COUNTDOWN
========================================= */

let countStarted = false;

$('startCountdownBtn')?.addEventListener('click', () => {
    if (countStarted) return;

    countStarted = true;

    initAudio();

    $('startCountdownBtn').hidden = true;

    let number = 10;

    const numberElement = $('countdownNumber');
    const caption = document.querySelector('.countdown-caption');
    const flash = $('flash');

    function tick() {
        if (numberElement) {
            numberElement.textContent = number;
        }

        if (caption) {
            caption.textContent =
                number > 0
                    ? 'The moment is getting closer...'
                    : 'HAPPY NEW YEAR 2027!';
        }

        chime(number <= 3 ? 1174 : 784);

        if (number === 0) {
            if (flash) {
                flash.style.transition = 'opacity .3s ease';
                flash.style.opacity = '1';

                setTimeout(() => {
                    flash.style.opacity = '0';
                }, 500);
            }

            chord();

            setTimeout(() => {
                changeScreen(
                    screens.countdown,
                    screens.wishes
                );
            }, 1500);

            return;
        }

        number--;

        setTimeout(tick, 1000);
    }

    tick();
});


/* =========================================
   11. THREE.JS INITIALIZATION
========================================= */

const canvas = $('droneCanvas');

let renderer = null;
let scene = null;
let camera = null;
let group = null;

if (canvas) {
    renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance'
    });

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, 1.75)
    );

    renderer.setSize(
        window.innerWidth,
        window.innerHeight,
        false
    );

    renderer.outputColorSpace = THREE.SRGBColorSpace;

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x02040d);

    camera = new THREE.PerspectiveCamera(
        42,
        window.innerWidth / window.innerHeight,
        .1,
        1000
    );

    camera.position.set(0, 0, 30);

    scene.add(new THREE.AmbientLight(0x9aa8d0, 1.2));

    group = new THREE.Group();
    scene.add(group);
}


/* =========================================
   12. DRONE PARTICLE SYSTEM
========================================= */

const MAX_DRONES = 9000;

let lights = null;
const dummy = new THREE.Object3D();

const palette = [
    new THREE.Color('#fff4df'),
    new THREE.Color('#ffe0a6'),
    new THREE.Color('#e8efff'),
    new THREE.Color('#f7d9e9')
];

let current = [];
let from = [];
let target = [];

let currentColors = [];
let fromColors = [];
let targetColors = [];

let activeCount = 0;
let moveStart = 0;
let moveDuration = 3500;
let sceneName = '';

if (renderer) {
    const pointGeometry = new THREE.SphereGeometry(
        .045,
        7,
        7
    );

    const pointMaterial = new THREE.MeshBasicMaterial({
        color: 0xffffff
    });

    lights = new THREE.InstancedMesh(
        pointGeometry,
        pointMaterial,
        MAX_DRONES
    );

    lights.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    lights.count = 0;

    group.add(lights);
}


/* =========================================
   13. RESIZE
========================================= */

function resize() {
    if (!renderer || !camera) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    renderer.setSize(width, height, false);

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
}

window.addEventListener('resize', resize);


/* =========================================
   14. IMAGE TARGET GENERATOR
========================================= */

function projectImageTargets() {
    return new Promise((resolve, reject) => {
        if (!camera) {
            reject(new Error('Camera not initialized'));
            return;
        }

        const img = new Image();

        img.onload = () => {
            const width = 440;
            const height = 440;

            const offscreen = document.createElement('canvas');

            offscreen.width = width;
            offscreen.height = height;

            const context = offscreen.getContext('2d', {
                willReadFrequently: true
            });

            context.clearRect(0, 0, width, height);

            const scale = Math.min(
                width / img.naturalWidth,
                height / img.naturalHeight
            );

            const imageWidth = img.naturalWidth * scale;
            const imageHeight = img.naturalHeight * scale;

            context.drawImage(
                img,
                (width - imageWidth) / 2,
                (height - imageHeight) / 2,
                imageWidth,
                imageHeight
            );

            const data = context.getImageData(
                0, 0, width, height
            ).data;

            const points = [];
            const imageColors = [];

            const visibleHeight =
                2 * camera.position.z *
                Math.tan(
                    THREE.MathUtils.degToRad(camera.fov / 2)
                );

            const visibleWidth =
                visibleHeight * camera.aspect;

            // Original portrait sizing preserved.
            const worldScale = Math.min(
                visibleWidth * .55 / width,
                visibleHeight * .57 / height
            );

            for (let y = 1; y < height - 1; y += 2) {
                for (let x = 1; x < width - 1; x += 2) {
                    const index = (y * width + x) * 4;

                    const alpha = data[index + 3] / 255;

                    if (alpha < .18) continue;

                    const r = data[index];
                    const g = data[index + 1];
                    const b = data[index + 2];

                    const luminance =
                        (r * .2126 + g * .7152 + b * .0722) / 255;

                    const probability = .76 + luminance * .18;

                    if (Math.random() > probability) continue;

                    const xPosition =
                        (x - width / 2) * worldScale;

                    const yPosition =
                        (height / 2 - y) * worldScale + 1.5;

                    const zPosition =
                        (Math.random() - .5) * .12;

                    points.push(
                        new THREE.Vector3(
                            xPosition,
                            yPosition,
                            zPosition
                        )
                    );

                    imageColors.push(
                        new THREE.Color(`rgb(${r},${g},${b})`)
                    );
                }
            }

            // Shuffle points and matching colors together.
            for (let i = points.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));

                [points[i], points[j]] =
                    [points[j], points[i]];

                [imageColors[i], imageColors[j]] =
                    [imageColors[j], imageColors[i]];
            }

            if (points.length > 7600) {
                points.length = 7600;
                imageColors.length = 7600;
            }

            console.info('Portrait drones:', points.length);

            resolve({
                points,
                colors: imageColors
            });
        };

        img.onerror = () => {
            reject(
                new Error(
                    'Could not load assets/images/israt.webp'
                )
            );
        };

        img.src = 'assets/images/israt.webp';
    });
}


/* =========================================
   15. TEXT TARGET GENERATOR
========================================= */

function sampleText(text, fontSize, yOffset = 0) {
    const offscreen = document.createElement('canvas');

    offscreen.width = 1200;
    offscreen.height = 220;

    const context = offscreen.getContext('2d', {
        willReadFrequently: true
    });

    context.clearRect(0, 0, 1200, 220);

    context.fillStyle = '#ffffff';
    context.textAlign = 'center';
    context.textBaseline = 'middle';

    let size = fontSize;

    context.font = `700 ${size}px Georgia`;

    while (
        context.measureText(text).width > 1120 &&
        size > 25
    ) {
        size -= 3;
        context.font = `700 ${size}px Georgia`;
    }

    context.fillText(text, 600, 110);

    const data = context.getImageData(
        0, 0, 1200, 220
    ).data;

    const points = [];

    const visibleHeight =
        2 * camera.position.z *
        Math.tan(
            THREE.MathUtils.degToRad(camera.fov / 2)
        );

    const visibleWidth =
        visibleHeight * camera.aspect;

    const scale = Math.min(
        visibleWidth * .76 / 1200,
        visibleHeight * .13 / 220
    );

    for (let y = 0; y < 220; y += 3) {
        for (let x = 0; x < 1200; x += 3) {
            const index = (y * 1200 + x) * 4;

            if (data[index + 3] < 80) continue;
            if (Math.random() > .9) continue;

            points.push(
                new THREE.Vector3(
                    (x - 600) * scale,
                    (110 - y) * scale + yOffset,
                    (Math.random() - .5) * .12
                )
            );
        }
    }

    return points;
}


/* =========================================
   16. PORTRAIT + ISRAT NAME FORMATION
========================================= */

function createPortraitFormation(portrait) {
    // Original working portrait formation preserved.

    const namePoints = sampleText('ISRAT', 190, -6.7);

    const combinedPoints = [
        ...portrait.points,
        ...namePoints
    ];

    const combinedColors = [
        ...portrait.colors
    ];

    for (let i = 0; i < namePoints.length; i++) {
        combinedColors.push(
            new THREE.Color(
                i % 5 === 0 ? '#fff8df' : '#f3d58c'
            )
        );
    }

    return {
        points: combinedPoints,
        colors: combinedColors
    };
}


/* =========================================
   17. BEAUTIFUL ROSE BOUQUET FORMATION
========================================= */

function createBouquetFormation() {
    const points = [];
    const colors = [];

    function addPoint(x, y, z, color) {
        points.push(new THREE.Vector3(x, y, z));
        colors.push(new THREE.Color(color));
    }

    function addLine(start, end, count, color, spread = 0.035) {
        for (let i = 0; i < count; i++) {
            const t = i / (count - 1);

            addPoint(
                THREE.MathUtils.lerp(start.x, end.x, t) +
                    (Math.random() - 0.5) * spread,
                THREE.MathUtils.lerp(start.y, end.y, t) +
                    (Math.random() - 0.5) * spread,
                THREE.MathUtils.lerp(start.z || 0, end.z || 0, t),
                color
            );
        }
    }

    function createRose(cx, cy, radius, variation = 0) {
        const roseColors = [
            '#ffb2c8',
            '#ff8eae',
            '#f46c99',
            '#ffd0dc',
            '#e95c8b'
        ];

        for (let layer = 0; layer < 5; layer++) {
            const layerRadius = radius * (1 - layer * 0.145);
            const petalCount = 150 - layer * 12;

            for (let i = 0; i < petalCount; i++) {
                const angle = Math.random() * Math.PI * 2;
                const distance = Math.sqrt(Math.random()) * layerRadius;

                const petalWave =
                    Math.sin(angle * 5 + layer * 1.4) * 0.12;

                const r = distance * (1 + petalWave);

                const z =
                    Math.cos(distance / radius * Math.PI) * 0.22 +
                    layer * 0.035 +
                    (Math.random() - 0.5) * 0.12;

                addPoint(
                    cx + Math.cos(angle) * r,
                    cy + Math.sin(angle) * r,
                    z,
                    roseColors[
                        (layer + variation) % roseColors.length
                    ]
                );
            }
        }

        for (let i = 0; i < 45; i++) {
            const angle = Math.random() * Math.PI * 2;
            const r = Math.random() * radius * 0.18;

            addPoint(
                cx + Math.cos(angle) * r,
                cy + Math.sin(angle) * r,
                0.32,
                i % 3 === 0 ? '#fff3b0' : '#ffcf83'
            );
        }
    }

    const roses = [
        { x: -4.1, y: 3.0, r: 1.15 },
        { x: -2.15, y: 3.85, r: 1.2 },
        { x: 0, y: 4.15, r: 1.3 },
        { x: 2.15, y: 3.85, r: 1.2 },
        { x: 4.1, y: 3.0, r: 1.15 }
    ];

    roses.forEach((rose, i) => {
        createRose(rose.x, rose.y, rose.r, i);
    });

    const stemBase = { x: 0, y: -4.5, z: 0 };

    roses.forEach((rose, i) => {
        addLine(
            { x: rose.x, y: rose.y - 0.8, z: 0 },
            {
                x: stemBase.x + (i - 2) * 0.12,
                y: stemBase.y,
                z: 0
            },
            110,
            i % 2 === 0 ? '#65c779' : '#31995a',
            0.06
        );
    });

    function createLeaf(cx, cy, angle, length, color) {
        for (let i = 0; i < 230; i++) {
            const t = Math.random();
            const side = (Math.random() - 0.5) * 2;

            const width = Math.sin(t * Math.PI) * length * 0.25;

            const x = t * length;
            const y = side * width;

            const rotatedX =
                x * Math.cos(angle) - y * Math.sin(angle);

            const rotatedY =
                x * Math.sin(angle) + y * Math.cos(angle);

            addPoint(
                cx + rotatedX,
                cy + rotatedY,
                0.12 + Math.random() * 0.08,
                color
            );
        }

        addLine(
            { x: cx, y: cy, z: 0.2 },
            {
                x: cx + Math.cos(angle) * length,
                y: cy + Math.sin(angle) * length,
                z: 0.2
            },
            35,
            '#c0e79b'
        );
    }

    createLeaf(-2.3, -0.2, 2.55, 3.0, '#48b96a');
    createLeaf(2.3, -0.2, 0.58, 3.0, '#48b96a');
    createLeaf(-1.7, -1.7, 2.8, 2.3, '#31995a');
    createLeaf(1.7, -1.7, 0.34, 2.3, '#31995a');

    const ribbonY = -3.8;

    for (let i = 0; i < 180; i++) {
        const t = i / 180 * Math.PI * 2;

        addPoint(
            -0.45 + Math.cos(t) * 0.8,
            ribbonY + Math.sin(t) * 0.48,
            0.4,
            '#fff0dc'
        );
    }

    for (let i = 0; i < 180; i++) {
        const t = i / 180 * Math.PI * 2;

        addPoint(
            0.45 + Math.cos(t) * 0.8,
            ribbonY + Math.sin(t) * 0.48,
            0.4,
            '#fff0dc'
        );
    }

    for (let i = 0; i < 100; i++) {
        const angle = Math.random() * Math.PI * 2;
        const r = Math.random() * 0.3;

        addPoint(
            Math.cos(angle) * r,
            ribbonY + Math.sin(angle) * r,
            0.55,
            '#ffe0a6'
        );
    }

    addLine(
        { x: -0.3, y: ribbonY - 0.1, z: 0.3 },
        { x: -1.3, y: -5.2, z: 0.3 },
        100,
        '#fff0dc'
    );

    addLine(
        { x: 0.3, y: ribbonY - 0.1, z: 0.3 },
        { x: 1.3, y: -5.2, z: 0.3 },
        100,
        '#fff0dc'
    );

    return { points, colors };
}


/* =========================================
   18. FORMATION TRANSITION
========================================= */

function startFormation(
    points,
    name,
    duration = 3.5,
    newColors = null
) {
    sceneName = name;

    activeCount = Math.min(points.length, MAX_DRONES);

    target = points.slice(0, activeCount);

    targetColors = [];

    for (let i = 0; i < activeCount; i++) {
        targetColors.push(
            newColors?.[i]
                ? newColors[i].clone()
                : palette[i % palette.length].clone()
        );
    }

    from = [];
    fromColors = [];

    for (let i = 0; i < activeCount; i++) {
        if (current[i]) {
            from.push(current[i].clone());

            fromColors.push(
                currentColors[i]
                    ? currentColors[i].clone()
                    : palette[i % 4].clone()
            );
        } else {
            const angle = Math.random() * Math.PI * 2;
            const radius = 10 + Math.random() * 24;

            from.push(
                new THREE.Vector3(
                    Math.cos(angle) * radius,
                    Math.sin(angle) * radius,
                    (Math.random() - .5) * 18
                )
            );

            fromColors.push(
                palette[
                    Math.floor(Math.random() * palette.length)
                ].clone()
            );
        }
    }

    current = from.map(p => p.clone());
    currentColors = fromColors.map(c => c.clone());

    moveStart = performance.now();
    moveDuration = duration * 1000;

    const captions = {
        sphere: 'A SKY FULL OF LIGHT',
        portrait: '',
        bouquet: '',
        finale: ''
    };

    if ($('sceneCaption')) {
        $('sceneCaption').textContent =
            captions[name] || '';

        $('sceneCaption').style.opacity =
            captions[name] ? '1' : '0';
    }

    chord();
}


/* =========================================
   19. UPDATE FORMATION
========================================= */

function updateFormation(now) {
    if (!activeCount || !lights) return;

    const progress = Math.min(
        1,
        (now - moveStart) / moveDuration
    );

    const eased = 1 - Math.pow(1 - progress, 3);

    for (let i = 0; i < activeCount; i++) {
        const a = from[i];
        const b = target[i];

        const wobble = progress >= 1 ? .012 : .045;

        const x =
            THREE.MathUtils.lerp(a.x, b.x, eased) +
            Math.sin(now * .001 + i) * wobble;

        const y =
            THREE.MathUtils.lerp(a.y, b.y, eased) +
            Math.cos(now * .0013 + i * .7) * wobble;

        const z =
            THREE.MathUtils.lerp(a.z, b.z, eased);

        current[i].set(x, y, z);

        dummy.position.set(x, y, z);

        const pulse =
            .88 + Math.sin(now * .003 + i) * .12;

        dummy.scale.setScalar(pulse);
        dummy.updateMatrix();

        lights.setMatrixAt(i, dummy.matrix);

        currentColors[i].lerpColors(
            fromColors[i],
            targetColors[i],
            eased
        );

        lights.setColorAt(i, currentColors[i]);
    }

    lights.count = activeCount;
    lights.instanceMatrix.needsUpdate = true;

    if (lights.instanceColor) {
        lights.instanceColor.needsUpdate = true;
    }
}


/* =========================================
   20. CINEMATIC DRONE SKY
========================================= */

const skyStarLayers = [];
const shootingStars = [];

if (scene) {
    const starLayerSettings = [
        { count: 650, size: .065, opacity: .65, color: 0x9ebcff },
        { count: 420, size: .11, opacity: .85, color: 0xdce8ff },
        { count: 180, size: .17, opacity: 1, color: 0xffffff }
    ];

    starLayerSettings.forEach((settings, layerIndex) => {
        const geometry = new THREE.BufferGeometry();
        const positions = [];

        for (let i = 0; i < settings.count; i++) {
            positions.push(
                (Math.random() - .5) * 58,
                (Math.random() - .5) * 34,
                -8 - Math.random() * 12
            );
        }

        geometry.setAttribute(
            'position',
            new THREE.Float32BufferAttribute(positions, 3)
        );

        const material = new THREE.PointsMaterial({
            color: settings.color,
            size: settings.size,
            transparent: true,
            opacity: settings.opacity,
            depthWrite: false,
            sizeAttenuation: true
        });

        const starField = new THREE.Points(geometry, material);

        scene.add(starField);

        skyStarLayers.push({
            object: starField,
            baseOpacity: settings.opacity,
            phase: Math.random() * Math.PI * 2,
            speed: .001 + layerIndex * .0005
        });
    });

    const glowGeometry = new THREE.BufferGeometry();
    const glowPositions = [];

    for (let i = 0; i < 90; i++) {
        glowPositions.push(
            (Math.random() - .5) * 48,
            (Math.random() - .5) * 25,
            -9 - Math.random() * 4
        );
    }

    glowGeometry.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(glowPositions, 3)
    );

    const glowMaterial = new THREE.PointsMaterial({
        color: 0x789bff,
        size: .12,
        transparent: true,
        opacity: .3,
        depthWrite: false
    });

    scene.add(new THREE.Points(glowGeometry, glowMaterial));
}


function updateSkyStars(time) {
    skyStarLayers.forEach(layer => {
        const pulse =
            .65 + .35 * Math.sin(
                time * layer.speed + layer.phase
            );

        layer.object.material.opacity =
            layer.baseOpacity * pulse;
    });
}


function createSkyShootingStar() {
    if (!scene) return;

    const startX = (Math.random() - .5) * 42;
    const startY = 7 + Math.random() * 9;

    const start = new THREE.Vector3(
        startX,
        startY,
        -5 - Math.random() * 3
    );

    const end = new THREE.Vector3(
        startX - 7 - Math.random() * 5,
        startY - 5 - Math.random() * 4,
        start.z
    );

    const geometry = new THREE.BufferGeometry().setFromPoints([
        start,
        start.clone()
    ]);

    const material = new THREE.LineBasicMaterial({
        color: Math.random() > .5 ? 0xffffff : 0x9fcaff,
        transparent: true,
        opacity: .9
    });

    const line = new THREE.Line(geometry, material);

    scene.add(line);

    shootingStars.push({
        line,
        start,
        end,
        progress: 0,
        speed: .009 + Math.random() * .008
    });
}


let lastShootingStar = 0;

function updateShootingStars(time) {
    if (!scene) return;

    if (time - lastShootingStar > 1600 + Math.random() * 1700) {
        createSkyShootingStar();
        lastShootingStar = time;
    }

    for (let i = shootingStars.length - 1; i >= 0; i--) {
        const star = shootingStars[i];

        star.progress += star.speed;

        const position = new THREE.Vector3().lerpVectors(
            star.start,
            star.end,
            Math.min(star.progress, 1)
        );

        const trailStart = new THREE.Vector3().lerpVectors(
            star.start,
            star.end,
            Math.max(0, star.progress - .16)
        );

        star.line.geometry.setFromPoints([
            trailStart,
            position
        ]);

        star.line.material.opacity =
            Math.max(0, 1 - star.progress);

        if (star.progress >= 1) {
            scene.remove(star.line);
            star.line.geometry.dispose();
            star.line.material.dispose();

            shootingStars.splice(i, 1);
        }
    }
}


/* =========================================
   21. ADVANCED DRONE SHOW FIREWORKS
========================================= */

const fireworks = [];

const fireworkGeometry = new THREE.SphereGeometry(
    .065,
    7,
    7
);

const fireworkColors = [
    '#ffd36a',
    '#ffb6a1',
    '#a9d8ff',
    '#e8b8ff',
    '#ffffff',
    '#ff8fb1',
    '#9be8ff'
];


function burst(options = {}) {
    if (!scene) return;

    const small = options.small === true;
    const portraitMode = options.portrait === true;

    let x, y, z;

    if (portraitMode) {
        const side = Math.random() < .5 ? -1 : 1;

        x = side * (9.5 + Math.random() * 3.5);
        y = -0.2 + Math.random() * 8;
        z = -5.5 - Math.random() * 2;

    } else if (small) {
        const side = Math.random() < .5 ? -1 : 1;

        x = side * (8 + Math.random() * 4);
        y = -1 + Math.random() * 7;
        z = -4;

    } else {
        x = (Math.random() - .5) * 23;
        y = (Math.random() - .2) * 10;
        z = -2 + Math.random() * 2;
    }

    const count = portraitMode
        ? 55 + Math.floor(Math.random() * 25)
        : small ? 25 : 42;

    const speedMin = portraitMode ? .045 : small ? .025 : .05;
    const speedMax = portraitMode ? .11 : small ? .075 : .13;

    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;

        const speed =
            speedMin + Math.random() * (speedMax - speedMin);

        const material = new THREE.MeshBasicMaterial({
            color: fireworkColors[
                Math.floor(Math.random() * fireworkColors.length)
            ],
            transparent: true,
            opacity: 1,
            depthWrite: false
        });

        const particle = new THREE.Mesh(
            fireworkGeometry,
            material
        );

        particle.position.set(
            x,
            y,
            z + (Math.random() - .5) * .5
        );

        const particleScale = portraitMode
            ? .8 + Math.random() * .8
            : 1;

        particle.scale.setScalar(particleScale);

        scene.add(particle);

        fireworks.push({
            mesh: particle,
            velocity: new THREE.Vector3(
                Math.cos(angle) * speed,
                Math.sin(angle) * speed,
                (Math.random() - .5) * speed
            ),
            life: portraitMode ? 1.15 : small ? .75 : 1,
            decay: portraitMode ? .012 : small ? .022 : .014,
            gravity: portraitMode ? .00065 : .001
        });
    }
}


function updateFireworks() {
    for (let i = fireworks.length - 1; i >= 0; i--) {
        const firework = fireworks[i];

        firework.mesh.position.add(firework.velocity);

        firework.velocity.y -= firework.gravity;

        firework.life -= firework.decay;

        firework.mesh.material.opacity = Math.max(
            0,
            firework.life
        );

        const scale = Math.max(.15, firework.life);

        firework.mesh.scale.setScalar(scale);

        if (firework.life <= 0) {
            scene.remove(firework.mesh);
            firework.mesh.material.dispose();

            fireworks.splice(i, 1);
        }
    }
}


/* =========================================
   22. DRONE SHOW TIMELINE
========================================= */

let showStarted = false;

async function runDroneShow() {
    if (showStarted || !renderer || !scene) return;

    showStarted = true;

    initAudio();

    if ($('droneIntro')) {
        $('droneIntro').style.transition =
            'opacity 1.2s ease';

        $('droneIntro').style.opacity = '0';

        setTimeout(() => {
            $('droneIntro').style.display = 'none';
        }, 1300);
    }

    try {
        const portrait = await projectImageTargets();

        // Formation 1: 3D sphere.
        const sphere = [];

        for (let i = 0; i < 1400; i++) {
            const y = 1 - 2 * (i + .5) / 1400;
            const radius = Math.sqrt(1 - y * y);

            const angle =
                i * Math.PI * (3 - Math.sqrt(5));

            sphere.push(
                new THREE.Vector3(
                    Math.cos(angle) * radius * 5.4,
                    y * 5.4,
                    Math.sin(angle) * radius * 2.4
                )
            );
        }

        // Formation 2: Original portrait + ISRAT.
        const portraitFormation =
            createPortraitFormation(portrait);

        // Formation 3: Bouquet.
        const bouquetFormation =
            createBouquetFormation();

        // Formation 4: Happy New Year.
        const finalPoints = sampleText(
            'HAPPY NEW YEAR ISRAT',
            92,
            0
        );

        const timeline = [
            {
                at: 0,
                name: 'sphere',
                points: sphere,
                duration: 3.3
            },
            {
                at: 5.5,
                name: 'portrait',
                points: portraitFormation.points,
                colors: portraitFormation.colors,
                duration: 4.8
            },
            {
                at: 18,
                name: 'bouquet',
                points: bouquetFormation.points,
                colors: bouquetFormation.colors,
                duration: 5.5
            },
            {
                at: 29,
                name: 'finale',
                points: finalPoints,
                duration: 4.0
            }
        ];

        let currentScene = -1;

        const started = performance.now();

        let lastBurst = 0;

        function animate(time) {
            requestAnimationFrame(animate);

            if (!screens.drone?.classList.contains('active')) {
                return;
            }

            const elapsed = (time - started) / 1000;

            let nextScene = 0;

            for (let i = 0; i < timeline.length; i++) {
                if (elapsed >= timeline[i].at) {
                    nextScene = i;
                }
            }

            if (nextScene !== currentScene) {
                currentScene = nextScene;

                const item = timeline[currentScene];

                startFormation(
                    item.points,
                    item.name,
                    item.duration,
                    item.colors || null
                );
            }

            updateFormation(time);

            updateSkyStars(time);
            updateShootingStars(time);

            // Portrait fireworks on both sides.
            if (
                sceneName === 'portrait' &&
                time - lastBurst > 500 &&
                fireworks.length < 260
            ) {
                burst({ portrait: true });
                lastBurst = time;
            }

            // Occasional extra portrait fireworks.
            if (
                sceneName === 'portrait' &&
                time - lastBurst > 280 &&
                Math.random() > .65 &&
                fireworks.length < 260
            ) {
                burst({ small: true, portrait: true });
            }

            // Finale fireworks.
            if (
                sceneName === 'finale' &&
                time - lastBurst > 350 &&
                fireworks.length < 300
            ) {
                burst();
                lastBurst = time;
            }

            updateFireworks();

            renderer.render(scene, camera);
        }

        requestAnimationFrame(animate);

        console.info('Drone show successfully started.');

    } catch (error) {
        console.error('Drone show error:', error);

        if ($('sceneCaption')) {
            $('sceneCaption').textContent =
                'Could not load portrait — check assets/images/israt.webp';

            $('sceneCaption').style.opacity = '1';
        }
    }
}


/* =========================================
   23. START DRONE SHOW
========================================= */

$('wishNextBtn')?.addEventListener('click', () => {
    changeScreen(
        screens.wishes,
        screens.drone,
        runDroneShow
    );
});


console.info('Three.js drone show initialized successfully.');
