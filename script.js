/**
 * Graphic Studio | Template Data & Logic
 */

const templates = {
    all: [
        {
            title: 'Instagram thumbnail',
            img: '1a-Instagram-home-page_Instagram-1.webp',
            category: 'social',
            editable: 'canvas',
            layers: [
                { text: 'INSTAGRAM POST', style: 'font-size: 32px; top: 40%; left: 50%; color: #333; font-weight: 900; letter-spacing: 2px;' },
                { text: 'Share your story...', style: 'font-size: 18px; top: 48%; left: 50%; color: #666; font-weight: 500;' }
            ]
        },

        {
            title: 'Poster',
            img: 'section8_poster_maker.webp',
            category: 'business'
        },
        {
            title: 'YouTube Templates',
            img: 'yt_post.jpg',
            action: 'youtube_page',
            actionText: 'Browse Gallery',
            category: 'social'
        },
        { title: 'Business Leaflet', img: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80', category: 'business' },
        {
            title: 'Facebook Cover',
            img: 'Facebook-Profile-Simplification_Header.webp',
            action: 'fb_page',
            actionText: 'Browse Gallery',
            category: 'social'
        },
        {
            title: 'Invitation Templates',
            img: 'diwali_rangoli.jpg',
            action: 'invitation_page',
            actionText: 'Browse Gallery',
            category: 'party'
        },
        {
            title: 'Business Promo',
            img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
            category: 'business',
            actionText: 'Apply'
        },
        {
            title: 'Wedding Invitation',
            img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
            category: 'party',
            actionText: 'Apply'
        },
        {
            title: 'Modern Resume',
            img: 'resume 2.jpg',
            category: 'docs',
            actionText: 'Apply'
        }
    ],
    youtube: [
        {
            title: 'Summer Mix Music Album',
            img: 'summer_mix.jpg',
            type: 'youtube',
            category: 'music',
            editable: 'circle',
            layers: [
                { text: 'SUMMER', style: 'font-size: 140px; top: 10px; left: 40px; transform: rotate(-12deg);', class: 'handwritten' },
                { text: 'Written by Putu', style: 'font-size: 48px; bottom: 40px; right: 40px; transform: rotate(10deg);', class: 'handwritten' }
            ]
        },


        {
            title: 'Pro Gaming Stream',
            img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80',
            type: 'youtube',
            category: 'gaming',
            editable: 'canvas',
            layers: [
                { text: 'LIVE NOW', style: 'font-size: 30px; top: 5%; right: 5%; color: #ff0000; font-weight: 900;' }
            ]
        },
        {
            title: 'Master Chef Recipes',
            img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80',
            type: 'youtube',
            category: 'cooking',
            editable: 'canvas',
            layers: [
                { text: 'DELICIOUS', style: 'font-size: 50px; top: 50%; left: 50%; transform: translate(-50%, -50%); color: #fff; font-weight: 900; letter-spacing: 4px;' }
            ]
        },
        {
            title: 'Healthy Life Diet',
            img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80',
            type: 'youtube',
            category: 'food',
            editable: 'canvas',
            layers: [
                { text: 'Eat Healthy', style: 'font-size: 40px; top: 20%; left: 10%; color: #4ade80; font-weight: bold;' }
            ]
        },
        {
            title: 'Lofi Chill Beats',
            img: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=800&q=80',
            type: 'youtube',
            category: 'music',
            editable: 'canvas',
            layers: [
                { text: 'LOFI BEATS', style: 'font-size: 50px; top: 10%; left: 10%; color: #fff; font-weight: 800; text-shadow: 2px 2px 10px rgba(0,0,0,0.5);' },
                { text: 'Study & Relax', style: 'font-size: 20px; top: 25%; left: 10%; color: #ffdd99;' }
            ]
        },
        {
            title: 'Minecraft Survival Ep. 1',
            img: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&q=80',
            type: 'youtube',
            category: 'gaming',
            editable: 'canvas',
            layers: [
                { text: '100 DAYS', style: 'font-size: 60px; top: 50%; left: 50%; transform: translate(-50%, -50%); color: #fff; font-weight: 900; -webkit-text-stroke: 2px #000;' }
            ]
        },
        {
            title: 'Authentic Italian Pasta',
            img: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=800&q=80',
            type: 'youtube',
            category: 'cooking',
            editable: 'canvas',
            layers: [
                { text: 'ITALIAN SECRETS', style: 'font-size: 40px; bottom: 15%; right: 10%; color: #fff; font-weight: 800;' }
            ]
        },
        {
            title: 'Street Food Tour',
            img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
            type: 'youtube',
            category: 'food',
            editable: 'canvas',
            layers: [
                { text: 'BEST PIZZA', style: 'font-size: 45px; top: 15%; left: 50%; transform: translateX(-50%); color: #fff; font-weight: 900;' }
            ]
        }
    ],
    invitations: [
        // ---- FESTIVAL GATHERINGS ----
        {
            title: 'Happy Diwali Celebration',
            img: 'diwali_rangoli.jpg',
            category: 'festival',
            editable: 'diwali'
        },
        {
            title: 'Makar Sankranti Festival',
            img: 'sankranti_thumb.mp4',
            category: 'festival'
        },
        {
            title: 'Neon Music Night',
            img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80',
            category: 'festival'
        },
        {
            title: 'Grand Charity Ball',
            img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
            category: 'festival'
        },
        {
            title: 'Happy New Year Party',
            img: 'https://images.unsplash.com/photo-1546706887-9333189da3b1?w=800&q=80',
            category: 'festival'
        },
        // ---- BIRTHDAY ----
        {
            title: 'Birthday Party Blast',
            img: 'diwali_rangoli.jpg',
            category: 'birthday'
        },
        {
            title: 'Royal Birthday Invitation',
            img: 'https://images.unsplash.com/photo-1530103043960-ef38714abb15?w=800&q=80',
            category: 'birthday',
            editable: 'canvas',
            layers: [
                { text: 'Happy Birthday', style: 'font-size: 36px; top: 15%; left: 50%; transform: translateX(-50%); color: #fbbf24; font-weight: 900;', class: 'arabic-font' }
            ]
        },
        {
            title: 'Neon Birthday Bash',
            img: 'https://images.unsplash.com/photo-1513623935135-c896b59073c1?w=800&q=80',
            category: 'birthday'
        },
        // ---- WEDDING ----
        {
            title: 'Wedding Invitation',
            img: 'invitation_wedding.mp4',
            category: 'wedding'
        },
        {
            title: 'Elegant Wedding Gala',
            img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
            category: 'wedding'
        },
        {
            title: 'Luxury Wedding Soiree',
            img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80',
            category: 'wedding'
        },
        // ---- CORPORATE PARTY ----
        {
            title: 'Corporate Gala Night',
            img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80',
            category: 'corporate'
        },
        {
            title: 'Modern Business Summit',
            img: 'https://images.unsplash.com/photo-1540575861501-7c0011e475ed?w=800&q=80',
            category: 'corporate'
        },
        {
            title: 'Annual Awards Night',
            img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80',
            category: 'corporate'
        }
    ],
    facebook: [
        {
            title: 'Modern Profile Header',
            img: 'Facebook-Profile-Simplification_Header.webp',
            category: 'modern',
            editable: 'canvas',
            layers: [
                { text: 'HELLO WORLD', style: 'font-size: 30px; top: 20%; left: 5%; color: white; font-weight: 800;' },
                { text: 'Graphic Designer', style: 'font-size: 14px; top: 40%; left: 5%; color: #8b3dff;' }
            ]
        },
        {
            title: 'Inspirational Quote',
            img: 'quote.png',
            category: 'quotes',
            editable: 'canvas',
            layers: [
                { text: 'DREAM BIG', style: 'font-size: 40px; top: 30%; left: 20%; font-weight: 900;' },
                { text: 'BE BRAVE', style: 'font-size: 20px; top: 50%; left: 30%;' }
            ]
        },
        {
            title: 'Diwali Facebook Cover',
            img: 'Gold and Brown Modern Diwali Greetings Instagram Post.jpg',
            category: 'festival',
            editable: 'canvas',
            layers: [
                { text: 'Happy Diwali', style: 'font-size: 32px; top: 20%; right: 10%;', class: 'neon' },
                { text: 'Celebrate Together', style: 'font-size: 20px; top: 40%; right: 10%;', class: 'gold' }
            ]
        },
        {
            title: 'Diwali Rangoli Cover',
            img: 'diwali_rangoli.jpg',
            category: 'festival',
            editable: 'canvas',
            layers: [
                { text: 'Happy Diwali', style: 'font-size: 28px; top: 10%; left: 50%; transform: translateX(-50%);', class: 'neon' },
                { text: 'Light & Happiness', style: 'font-size: 24px; top: 25%; left: 50%; transform: translateX(-50%);', class: 'gold' },
                { text: 'Celebrate Together', style: 'font-size: 26px; top: 40%; left: 50%; transform: translateX(-50%);', class: 'text3d' }
            ]
        }
    ],
    instagram: [
        {
            title: 'Food Photography',
            img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80',
            category: 'food',
            editable: 'canvas',
            layers: [
                { text: 'Delicious', style: 'font-size: 40px; bottom: 20%; left: 50%; transform: translateX(-50%); color:#fff; font-weight:900;' }
            ]
        },
        {
            title: 'Fashion Quote',
            img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
            category: 'fashion',
            editable: 'canvas',
            layers: [
                { text: 'Style is Everything', style: 'font-size: 30px; top: 10%; left: 50%; transform: translateX(-50%); color:#fff; font-weight:800;' }
            ]
        }
    ],
    resumes: [
        {
            title: 'Professional Resume',
            img: 'resume 1.jpg',
            category: 'professional'
        },
        {
            title: 'Modern Resume',
            img: 'resume 2.jpg',
            category: 'modern'
        },
        {
            title: 'Creative Resume',
            img: 'resume 3.jpg',
            category: 'creative'
        }
    ]
};

/**
 * Loads a collection of templates into the grid
 * @param {string} collection - The collection key (all, youtube, etc)
 * @param {string} filter - Optional sub-category filter (music, video, etc)
 */
function loadCollection() {
  const el = document.getElementById("something");

  if (!el) {
    console.log("Missing element: something");
    return;
  }

  el.style.display = "block";
}

/**
 * Live Editing Engine
 * Handles dragging and resizing of template layers directly in the gallery
 */
function initLiveEditing() {
    const boxes = document.querySelectorAll(".canva-text-box");

    boxes.forEach(box => {
        let isDragging = false, offsetX, offsetY;

        box.addEventListener("mousedown", (e) => {
            if (e.target.classList.contains("canva-resizer") || e.target.contentEditable === "true") return;

            isDragging = true;
            const rect = box.getBoundingClientRect();
            offsetX = e.clientX - rect.left;
            offsetY = e.clientY - rect.top;
            box.style.zIndex = 1000;
        });

        document.addEventListener("mousemove", (e) => {
            if (!isDragging) return;
            const container = box.parentElement.getBoundingClientRect();
            let x = e.clientX - container.left - offsetX;
            let y = e.clientY - container.top - offsetY;
            box.style.left = (x / container.width * 100) + "%";
            box.style.top = (y / container.height * 100) + "%";
        });

        document.addEventListener("mouseup", () => {
            isDragging = false;
            box.style.zIndex = "";
        });
    });

    // Resize logic
    document.querySelectorAll(".canva-resizer").forEach(resizer => {
        let isResizing = false;

        resizer.addEventListener("mousedown", (e) => {
            e.stopPropagation();
            e.preventDefault();
            isResizing = true;
            let box = resizer.parentElement;

            const onMouseMove = (e) => {
                if (!isResizing) return;
                const boxRect = box.getBoundingClientRect();
                const newWidth = e.clientX - boxRect.left;
                box.style.width = newWidth + "px";

                const textElement = box.querySelector('.editable');
                if (textElement) {
                    const currentSize = parseFloat(window.getComputedStyle(textElement).fontSize);
                    const scaleFactor = newWidth / boxRect.width;
                    if (!isNaN(scaleFactor) && scaleFactor !== 1) {
                        textElement.style.fontSize = (currentSize * scaleFactor) + "px";
                    }
                }
            };

            const onMouseUp = () => {
                isResizing = false;
                document.removeEventListener("mousemove", onMouseMove);
                document.removeEventListener("mouseup", onMouseUp);
            };

            document.addEventListener("mousemove", onMouseMove);
            document.addEventListener("mouseup", onMouseUp);
        });
    });
}

function openTemplate(name) {
    const isMainPage = document.getElementById('templatesSection');
    const title = document.querySelector('.dynamic-category-title');

    if (name === 'Happy Diwali Celebration') {
        window.location.href = 'diwali-card.html';
    } else if (name === 'YouTube Templates') {
        window.location.href = 'yt-templates.html';
    } else if (name === 'Instagram thumbnail') {
        window.location.href = 'insta-templates.html';
    } else if (name === 'Invitation Templates') {
        window.location.href = 'invitation-templates.html';
    } else if (name === 'Resume Templates') {
        if (isMainPage) {
            title.innerHTML = `Resume <span class="text-[#8b3dff]">Templates</span>`;
            loadCollection('resumes');
            const dropdown = document.querySelector('.category-dropdown');
            if (dropdown) dropdown.value = 'docs';
            return;
        }
        window.location.href = 'resume-templates.html';
    } else if (name === 'Facebook Cover') {
        if (isMainPage) {
            title.innerHTML = `Facebook <span class="text-[#8b3dff]">Templates</span>`;
            loadCollection('facebook');
            const dropdown = document.querySelector('.category-dropdown');
            if (dropdown) dropdown.value = 'social';
            return;
        }
        window.location.href = 'fb-templates.html';
    } else {
        window.location.href = 'template-details.html?template=' + encodeURIComponent(name);
    }
}

/**
 * AI Voice Generation Logic
 */
function startVoiceProcess() {
    const initialState = document.getElementById('initialState');
    const processingState = document.getElementById('processingState');
    const resultState = document.getElementById('resultState');
    const statusText = document.getElementById('statusText');
    const progressBar = document.getElementById('progressBar');

    // Hide Initial State
    initialState.style.opacity = '0';
    initialState.style.transform = 'scale(0.9)';

    setTimeout(() => {
        initialState.classList.add('hidden');
        processingState.classList.remove('hidden');

        // Show Processing State
        setTimeout(() => {
            processingState.style.opacity = '1';
            processingState.style.transform = 'scale(1)';
            progressBar.style.width = '100%';
        }, 50);

        // Stage 1: Listening
        setTimeout(() => {
            statusText.innerText = 'Analyzing your voice...';
        }, 1500);

        // Stage 2: Tailoring
        setTimeout(() => {
            statusText.innerText = 'Crafting your visual template...';
        }, 2200);

        // Show Final Result
        setTimeout(() => {
            processingState.style.opacity = '0';
            processingState.style.transform = 'scale(1.1)';

            setTimeout(() => {
                processingState.classList.add('hidden');
                resultState.classList.remove('hidden');

                setTimeout(() => {
                    resultState.style.opacity = '1';
                    resultState.style.transform = 'translateY(0)';
                }, 50);
            }, 500);
        }, 3500);
    }, 500);
}

function resetGenerator() {
    const initialState = document.getElementById('initialState');
    const processingState = document.getElementById('processingState');
    const resultState = document.getElementById('resultState');
    const progressBar = document.getElementById('progressBar');
    const statusText = document.getElementById('statusText');

    resultState.style.opacity = '0';
    resultState.style.transform = 'translateY(10px)';

    setTimeout(() => {
        resultState.classList.add('hidden');
        initialState.classList.remove('hidden');
        processingState.classList.add('hidden');

        // Reset Progress
        progressBar.style.transition = 'none';
        progressBar.style.width = '0%';
        statusText.innerText = 'Listening to your vision...';

        setTimeout(() => {
            initialState.style.opacity = '1';
            initialState.style.transform = 'scale(1)';
            progressBar.style.transition = 'all 3000ms ease-linear';
        }, 50);
    }, 500);
}

// Cinematic Experience Logic
const cinematicOverlay = document.getElementById('cinematicOverlay');
const cinematicBg = document.getElementById('cinematicBg');
const subtitleBox = document.getElementById('subtitleBox');
const subtitleText = document.getElementById('subtitleText');
const hologramContainer = document.getElementById('hologramContainer');

const cinematicSequence = [
    {
        subtitle: "Kal deadline hai… aur stress sky-high!",
        bg: 'stressed_student.png',
        duration: 3000,
        class: 'camera-shake'
    },
    {
        subtitle: "Ye student? Full panic mode!",
        bg: 'stressed_student.png',
        duration: 2500,
        zoom: true
    },
    {
        subtitle: "Tabhi dost bolta hai — yaar, Graphic AI Studio try kar!",
        bg: 'stressed_student.png',
        duration: 3000,
        bam: true
    },
    {
        subtitle: "BAM! Room turant badal jata hai — ekdum futuristic workspace!",
        bg: 'futuristic_workspace.png',
        duration: 4000,
        transform: true
    },
    {
        subtitle: "Waveforms blast… templates fly… creativity ON!",
        bg: 'futuristic_workspace.png',
        duration: 3500,
        holograms: ['Waveform Tool', 'Auto-Aligner', 'Magic Palette']
    },
    {
        subtitle: "Bas drag karo, drop karo… project DONE!",
        bg: 'futuristic_workspace.png',
        duration: 3000,
        holograms: ['Template Library', 'Drag & Drop Editor']
    },
    {
        subtitle: "Graphic AI Studio — stress ko banao SUPERPOWER!",
        bg: 'futuristic_workspace.png',
        duration: 4000,
        final: true
    }
];

function startCinematicExperience() {
    cinematicOverlay.style.display = 'block';
    runSequence(0);
}

function runSequence(index) {
    if (index >= cinematicSequence.length) {
        subtitleText.innerText = "Abhi try karo!";
        setTimeout(() => closeCinematic(), 3000);
        return;
    }

    const stage = cinematicSequence[index];

    // Set Background
    cinematicBg.style.backgroundImage = `url('${stage.bg}')`;
    cinematicBg.style.opacity = '1';

    // Effects
    if (stage.zoom) cinematicBg.style.transform = 'scale(1.2)';
    else cinematicBg.style.transform = 'scale(1)';

    if (stage.bam) {
        createExplosion();
    }

    if (stage.transform) {
        document.body.classList.add('camera-shake');
        setTimeout(() => document.body.classList.remove('camera-shake'), 500);
    }

    if (stage.holograms) {
        renderHolograms(stage.holograms);
    }

    // Subtitles
    subtitleBox.style.opacity = '1';
    subtitleText.innerText = stage.subtitle;

    setTimeout(() => {
        if (index < cinematicSequence.length - 1) {
            if (cinematicSequence[index + 1].bg !== stage.bg) {
                cinematicBg.style.opacity = '0';
            }
        }
        subtitleBox.style.opacity = '0';

        setTimeout(() => runSequence(index + 1), 500);
    }, stage.duration);
}

function createExplosion() {
    for (let i = 0; i < 40; i++) {
        const shard = document.createElement('div');
        shard.className = 'shard';
        shard.style.setProperty('--x', `${(Math.random() - 0.5) * 1000}px`);
        shard.style.setProperty('--y', `${(Math.random() - 0.5) * 1000}px`);
        shard.style.left = '50%';
        shard.style.top = '50%';
        shard.style.animation = `shard-explode 1s forwards`;
        hologramContainer.appendChild(shard);
        setTimeout(() => shard.remove(), 1000);
    }
}

function renderHolograms(items) {
    hologramContainer.innerHTML = '';
    items.forEach((item, i) => {
        const card = document.createElement('div');
        card.className = 'hologram-card';
        card.innerHTML = `
            <div class="text-xl font-black">${item}</div>
            <div class="w-full h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                <div class="h-full bg-purple-500 w-2/3 animate-pulse"></div>
            </div>
        `;
        card.style.left = `${20 + (i * 25)}%`;
        card.style.top = `${30 + (i * 10)}%`;
        hologramContainer.appendChild(card);
        setTimeout(() => card.classList.add('active'), 100 * i);
    });
}

function closeCinematic() {
    cinematicOverlay.style.opacity = '0';
    setTimeout(() => {
        cinematicOverlay.style.display = 'none';
        cinematicOverlay.style.opacity = '1';
    }, 1000);
}

// Initial Call
window.onload = function () {
  loadCollection();
};

// PRO TEMPLATE EDITOR LOGIC
(function () {
    let proToolbar = document.getElementById("toolbar");
    let proCanvas = document.getElementById("canvas");
    let addTextBtn = document.getElementById("addText");

    if (!proToolbar || !addTextBtn) return;

    let addRectBtn = document.getElementById("addRect");
    let addCircleBtn = document.getElementById("addCircle");
    let addIconBtn = document.getElementById("addIcon");

    let textColorPanel = document.getElementById("textColor");
    let fontSelector = document.getElementById("fontFamily");
    let bgUploadPanel = document.getElementById("bgUpload");

    let saveAction = document.getElementById("saveBtn");
    let loadAction = document.getElementById("loadBtn");
    let loadFileInput = document.getElementById("loadFile");

    let activeEl = null;
    let dragging = false;

    // --------------- CREATE RESIZER ------------
    function createResizer(el) {
        let r = document.createElement("div");
        r.className = "drag-handle";
        el.appendChild(r);

        r.onmousedown = e => {
            e.stopPropagation();
            let startX = e.clientX;
            let startSize = parseInt(window.getComputedStyle(el).fontSize) || 16;

            document.onmousemove = e2 => {
                let newSize = startSize + (e2.clientX - startX);
                el.style.fontSize = newSize + "px";
            };
            document.onmouseup = () => document.onmousemove = null;
        };
    }

    // --------------- DRAG MOVEMENT ------------
    function enableDrag(el) {
        let offsetX, offsetY;

        el.addEventListener("mousedown", e => {
            // DO NOT DRAG WHILE TYPING
            if (e.target.isContentEditable) {
                dragging = false;
                return;
            }

            dragging = true;
            setActive(el);

            offsetX = e.clientX - el.offsetLeft;
            offsetY = e.clientY - el.offsetTop;

            document.onmousemove = e2 => {
                if (!dragging) return;
                el.style.left = (e2.clientX - offsetX) + "px";
                el.style.top = (e2.clientY - offsetY) + "px";
            };

            document.onmouseup = () => {
                dragging = false;
                document.onmousemove = null;
            };
        });
    }

    // --------------- SET ACTIVE ELEMENT ------------
    function setActive(el) {
        if (activeEl) activeEl.classList.remove("active");
        activeEl = el;
        activeEl.classList.add("active");
    }

    // --------------- ADD TEXT ------------
    addTextBtn.onclick = () => {
        let div = document.createElement("div");
        div.className = "element text";
        div.contentEditable = "true";

        div.innerText = "Edit your text";
        div.style.left = "100px";
        div.style.top = "100px";
        div.style.fontSize = "32px";
        div.style.fontFamily = "Arial";

        createResizer(div);
        enableDrag(div);
        proCanvas.appendChild(div);
        setActive(div);
    };

    // --------------- ADD RECTANGLE ------------
    addRectBtn.onclick = () => {
        let rect = document.createElement("div");
        rect.className = "element shape";
        rect.style.width = "150px";
        rect.style.height = "80px";
        rect.style.background = "#0003";
        rect.style.left = "100px";
        rect.style.top = "150px";

        enableDrag(rect);
        proCanvas.appendChild(rect);
        setActive(rect);
    };

    // --------------- ADD CIRCLE ------------
    addCircleBtn.onclick = () => {
        let c = document.createElement("div");
        c.className = "element shape";
        c.style.width = "120px";
        c.style.height = "120px";
        c.style.borderRadius = "50%";
        c.style.background = "#0003";
        c.style.left = "150px";
        c.style.top = "200px";

        enableDrag(c);
        proCanvas.appendChild(c);
        setActive(c);
    };

    // --------------- ADD ICON ------------
    addIconBtn.onclick = () => {
        let icon = document.createElement("div");
        icon.className = "element icon";
        icon.innerHTML = "⭐";
        icon.style.left = "200px";
        icon.style.top = "250px";

        enableDrag(icon);
        proCanvas.appendChild(icon);
        setActive(icon);
    };

    // --------------- TEXT COLOR PANEL ------------
    textColorPanel.oninput = () => {
        if (activeEl) activeEl.style.color = textColorPanel.value;
    };

    // --------------- FONT FAMILY SELECTOR ------------
    fontSelector.onchange = () => {
        if (activeEl) activeEl.style.fontFamily = fontSelector.value;
    };

    // --------------- BACKGROUND IMAGE UPLOAD ------------
    bgUploadPanel.onchange = e => {
        let file = e.target.files[0];
        let url = URL.createObjectURL(file);
        proCanvas.style.background = `url(${url}) center/cover`;
    };

    // --------------- SAVE TEMPLATE ------------
    saveAction.onclick = () => {
        let data = [];

        proCanvas.querySelectorAll(".element").forEach(el => {
            data.push({
                type: el.classList.contains("text") ? "text"
                    : el.classList.contains("icon") ? "icon"
                        : el.classList.contains("shape") ? "shape" : "other",

                html: el.innerHTML,
                x: el.offsetLeft,
                y: el.offsetTop,
                width: el.offsetWidth,
                height: el.offsetHeight,
                fontSize: el.style.fontSize,
                color: el.style.color,
                fontFamily: el.style.fontFamily,
                radius: el.style.borderRadius || "0"
            });
        });

        let json = JSON.stringify(data, null, 2);
        let blob = new Blob([json], { type: "application/json" });
        let a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "template.json";
        a.click();
    };

    // --------------- LOAD TEMPLATE ------------
    loadAction.onclick = () => loadFileInput.click();

    loadFileInput.onchange = function () {
        let file = this.files[0];
        let reader = new FileReader();

        reader.onload = () => {
            let data = JSON.parse(reader.result);
            proCanvas.innerHTML = "";

            data.forEach(item => {
                let el = document.createElement("div");
                el.className = "element";
                el.innerHTML = item.html;

                el.style.left = item.x + "px";
                el.style.top = item.y + "px";
                el.style.width = item.width + "px";
                el.style.height = item.height + "px";
                el.style.fontSize = item.fontSize;
                el.style.color = item.color;
                el.style.fontFamily = item.fontFamily;
                el.style.borderRadius = item.radius;

                if (item.type === "text") el.classList.add("text");
                if (item.type === "shape") el.classList.add("shape");
                if (item.type === "icon") el.classList.add("icon");

                if (item.type === "text") createResizer(el);
                enableDrag(el);
                proCanvas.appendChild(el);
            });
        };

        reader.readAsText(file);
    };
})();
/**
 * Reveals the social media templates section with animation
 */
function revealSocialTemplates() {
    const section = document.getElementById("templatesSection");
    const triggerBox = document.getElementById("socialMediaBox");

    // Show section
    section.classList.add("visible");

    // Smooth scroll to it
    section.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    // Optional: Hide the trigger box or change it
    triggerBox.style.opacity = "0.7";
}

// API base URL helpers — override by setting `window.API_BASE_URL` or pass `baseUrl` to functions
function _getApiBase(baseUrl) {
    if (baseUrl) return baseUrl.replace(/\/$/, '');
    if (window.API_BASE_URL) return window.API_BASE_URL.replace(/\/$/, '');
    return 'http://127.0.0.1:5000';
}

async function checkServer(baseUrl) {
    const url = _getApiBase(baseUrl);
    try {
        await fetch(url, { method: 'GET', cache: 'no-store' });
        return true;
    } catch (err) {
        return false;
    }
}

// Helper: fetch with timeout and unified error alert
function fetchWithAlert(url, options = {}, timeout = 15000) {
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
            const err = new Error('Server not responding (timeout)');
            console.error(err);
            alert('Server not responding');
            reject(err);
        }, timeout);

        fetch(url, options)
            .then(async (res) => {
                clearTimeout(timer);
                if (!res.ok) {
                    const text = await res.text().catch(() => '');
                    const err = new Error(text || 'Server error');
                    console.error(err);
                    alert('Server not responding');
                    reject(err);
                    return;
                }
                resolve(res);
            })
            .catch((err) => {
                clearTimeout(timer);
                console.error(err);
                alert('Server not responding');
                reject(err);
            });
    });
}

// Upload formData to remove-bg endpoint. Accepts a FormData object and optional baseUrl.
async function upload(formData, baseUrl) {
    const apiUrl = _getApiBase(baseUrl) + '/remove-bg';
    try {
        const res = await fetch(apiUrl, {
            method: 'POST',
            body: formData
        });

        if (!res.ok) throw new Error('Server error');
        return res;
    } catch (err) {
        alert('Server not running. Please try again.');
        throw err;
    }
}

// Expose utilities and a setter for convenience
window.apiUtils = window.apiUtils || {};
window.apiUtils.checkServer = checkServer;
window.apiUtils.upload = upload;
window.apiUtils.setBaseUrl = (url) => {
    window.API_BASE_URL = url ? url.replace(/\/$/, '') : '';
    window.apiUtils.baseUrl = window.API_BASE_URL;
};

const box = document.getElementById("something");

if (box) {
  box.style.display = "block";
}
