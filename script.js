// ===== DAHAN.COM — script.js =====


// ===== HELPERS =====

const artboard = document.getElementById("artboard");

function getUnit() {
  return artboard.offsetWidth / 1440;
}

function isMobile() {
  return window.innerHeight >= window.innerWidth && window.innerWidth < 1100;
}

function isPhone() {
  return window.innerHeight >= window.innerWidth && window.innerWidth < 700;
}


// ===== MENU =====

const menu = document.getElementById("menu");
const pill = document.getElementById("pill");
const menuLinks = document.querySelectorAll(".menu-link");
let activeLink = menuLinks[0];

function movePill(link) {
  const space = 17 * getUnit();
  pill.style.left = link.offsetLeft - space + "px";
  pill.style.width = link.offsetWidth + space * 2 + "px";
}

const hoverSound = new Audio("sound/hover.mp3");
const clickSound = new Audio("sound/click.mp3");
const startSound = new Audio("sound/start.mp3");
const eatSound = new Audio("sound/eat.mp3");
const caughtSound = new Audio("sound/caught.mp3");
const winSound = new Audio("sound/win.mp3");
const tvPickSound = new Audio("sound/tv-pick.mp3");
const tvDropSound = new Audio("sound/tv-drop.mp3");
const workHoverSound = new Audio("sound/work-hover.mp3");
const workClickSound = new Audio("sound/work-click.mp3");

let sfxOn = true;
let musicOn = true;

function playSound(sound) {
  if (sfxOn === false) {
    return;
  }
  sound.currentTime = 0;
  sound.play().catch(function () {
  });
}

for (let i = 0; i < menuLinks.length; i++) {
  menuLinks[i].addEventListener("mouseenter", function () {
    movePill(menuLinks[i]);
    playSound(hoverSound);
  });
}

menu.addEventListener("mouseleave", function () {
  movePill(activeLink);
});

window.addEventListener("resize", function () {
  movePill(activeLink);
});
document.fonts.ready.then(function () {
  movePill(activeLink);
});
movePill(activeLink);


// ===== TEXT IN THE BOARDS =====

function fitText(box, startSize, maxHeight, boxWidth) {
  if (box.offsetWidth === 0) {
    return;
  }

  const unit = box.offsetWidth / boxWidth;

  let size = startSize;
  box.style.fontSize = size * unit + "px";

  while (box.scrollHeight > maxHeight * unit && size > 10) {
    size = size - 1;
    box.style.fontSize = size * unit + "px";
  }
}

function fitAllText() {
  const boxes = document.querySelectorAll(".about-text");
  fitText(boxes[0], 30, 222, 422);
  fitText(boxes[1], 15, 128, 245);

  const toolTexts = document.querySelectorAll(".tools-text");
  fitText(toolTexts[0], 36, 145, 380);
  fitText(toolTexts[1], 22, 92, 232);

  fitText(document.getElementById("guide-box"), 26, 140, 400);
  fitText(document.getElementById("tools-guide-phone"), 20, 80, 232);
  fitText(document.querySelector(".works-text"), 30, 165, 365);
}

window.addEventListener("resize", fitAllText);
document.fonts.ready.then(fitAllText);
fitAllText();


// ===== SCENES =====

const scenes = document.querySelectorAll(".scene");
let currentScene = 1;

function showScene(number) {
  currentScene = number;

  closeWork();

  for (let i = 0; i < scenes.length; i++) {
    if (i + 1 === number) {
      scenes[i].scrollTop = 0;
      lastPageScroll = 0;
      scenes[i].classList.add("show");
    } else {
      scenes[i].classList.remove("show");
    }
  }

  activeLink.classList.remove("active");
  activeLink = menuLinks[number - 1];
  activeLink.classList.add("active");
  movePill(activeLink);

  if (number === 2) {
    tvsFalling = true;
  }

  if (number === 5) {
    typeContact();
  }
}

// ===== CONTACT =====

const typeBoxes = document.querySelectorAll(".contact-info .type");
const words = [];
const waits = [];
let typeTimer;
let pause = 0;

for (let i = 0; i < typeBoxes.length; i++) {
  const box = typeBoxes[i];
  const text = box.textContent.trim();
  const isAddress = box.parentElement.id === "col-address" && box.tagName === "P";
  const parts = text.split(" ");
  box.textContent = "";

  for (let j = 0; j < parts.length; j++) {
    if (isAddress) {
      const word = document.createElement("span");
      word.className = "word";
      word.textContent = parts[j];
      box.appendChild(word);
      words.push(word);
      waits.push(90 + pause);
      pause = 0;
    } else {
      const holder = document.createElement("span");
      holder.className = "letters";
      for (let k = 0; k < parts[j].length; k++) {
        const letter = document.createElement("span");
        letter.className = "word";
        letter.textContent = parts[j][k];
        holder.appendChild(letter);
        words.push(letter);
        waits.push(70 + pause);
        pause = 0;
      }
      box.appendChild(holder);
    }
    if (j < parts.length - 1) {
      box.appendChild(document.createTextNode(" "));
    }
  }

  pause = 250;
}

const skipBtn = document.getElementById("skip-type");

function typeContact() {
  clearTimeout(typeTimer);
  skipBtn.classList.remove("done");

  for (let i = 0; i < words.length; i++) {
    words[i].classList.remove("typed");
  }

  let count = 0;
  function typeNext() {
    if (count < words.length) {
      words[count].classList.add("typed");
      count = count + 1;
      typeTimer = setTimeout(typeNext, waits[count]);
    } else {
      skipBtn.classList.add("done");
    }
  }
  typeTimer = setTimeout(typeNext, 400);
}

// skip => show all the text right away
skipBtn.addEventListener("click", function () {
  clearTimeout(typeTimer);
  for (let i = 0; i < words.length; i++) {
    words[i].classList.add("typed");
  }
  skipBtn.classList.add("done");
  playSound(clickSound);
});

skipBtn.addEventListener("mouseenter", function () {
  playSound(hoverSound);
});

// ===== CONTACT =====
const contactLetters = document.querySelectorAll("#contact-letters .letter");
for (let i = 0; i < contactLetters.length; i++) {
  contactLetters[i].addEventListener("mouseenter", function () {
    if (sfxOn === true) {
      const copy = tvDropSound.cloneNode();
      copy.play().catch(function () {});
    }
  });
}

document.getElementById("start").addEventListener("click", function (event) {
  event.preventDefault();
  playSound(startSound);
  showScene(2);
});

document.getElementById("start-phone").addEventListener("click", function (event) {
  event.preventDefault();
  playSound(startSound);
  showScene(2);
});


// ===== LOADING SCREEN =====

const loading = document.getElementById("loading");
let isLoading = false;

function goWithLoading(number) {
  document.body.classList.remove("menu-open");

  if (number === currentScene || isLoading === true) {
    return;
  }
  isLoading = true;

  activeLink.classList.remove("active");
  activeLink = menuLinks[number - 1];
  activeLink.classList.add("active");
  movePill(activeLink);

  loading.classList.add("show");
  setTimeout(function () {
    loading.classList.add("run");
  }, 30);

  setTimeout(function () {
    artboard.classList.add("instant");
    showScene(number);
    artboard.offsetWidth;
    artboard.classList.remove("instant");
  }, 1300);

  setTimeout(function () {
    loading.classList.remove("show");
  }, 1500);

  setTimeout(function () {
    loading.classList.remove("run");
    isLoading = false;
  }, 1850);
}

const sceneLinks = document.querySelectorAll("[data-scene]");
for (let i = 0; i < sceneLinks.length; i++) {
  sceneLinks[i].addEventListener("click", function (event) {
    event.preventDefault();
    if (sceneLinks[i].closest("#menu") || sceneLinks[i].closest("#mobile-menu")) {
      playSound(clickSound);
    }
    goWithLoading(Number(sceneLinks[i].dataset.scene));
  });
}


// ===== CHANGE PAGE BY SCROLLING / SWIPING / KEYS =====

function nextScene() {
  if (currentScene < 5) {
    showScene(currentScene + 1);
  }
}

function prevScene() {
  if (currentScene > 1) {
    showScene(currentScene - 1);
  }
}

function pageCanScroll(goingDown) {
  const page = scenes[currentScene - 1];
  if (getComputedStyle(page).overflowY === "visible") {
    return false;
  }
  if (page.scrollHeight <= page.clientHeight) {
    return false;
  }
  if (goingDown) {
    return page.scrollTop + page.clientHeight < page.scrollHeight - 2;
  } else {
    return page.scrollTop > 2;
  }
}

let scrollAmount = 0;
let waiting = false;
let scrollTimer;
let pageScrolling = false;
let pageScrollTimer;
let lastPageScroll = 0;

window.addEventListener("wheel", function (event) {
  if (waiting === true || popupOpen === true || isLoading === true) {
    return;
  }

  const page = scenes[currentScene - 1];
  const pageMoved = page.scrollTop !== lastPageScroll;
  lastPageScroll = page.scrollTop;

  if (pageCanScroll(event.deltaY > 0) || pageMoved) {
    scrollAmount = 0;
    pageScrolling = true;
    clearTimeout(pageScrollTimer);
    pageScrollTimer = setTimeout(function () {
      pageScrolling = false;
    }, 600);
    return;
  }

  if (pageScrolling === true) {
    clearTimeout(pageScrollTimer);
    pageScrollTimer = setTimeout(function () {
      pageScrolling = false;
    }, 600);
    return;
  }

  scrollAmount += event.deltaY;

  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(function () {
    scrollAmount = 0;
  }, 200);

  if (scrollAmount > 60) {
    nextScene();
  } else if (scrollAmount < -60) {
    prevScene();
  } else {
    return;
  }

  scrollAmount = 0;
  waiting = true;
  setTimeout(function () {
    waiting = false;
  }, 1000);
});

let touchStartY = 0;
let touchStartScroll = 0;

window.addEventListener("touchstart", function (event) {
  touchStartY = event.touches[0].clientY;
  touchStartScroll = scenes[currentScene - 1].scrollTop;
});

window.addEventListener("touchend", function (event) {
  if (popupOpen === true) {
    return;
  }
  const moved = touchStartY - event.changedTouches[0].clientY;

  if (scenes[currentScene - 1].scrollTop !== touchStartScroll || pageCanScroll(moved > 0)) {
    return;
  }

  if (moved > 60) {
    nextScene();
  } else if (moved < -60) {
    prevScene();
  }
});

window.addEventListener("keydown", function (event) {
  if (event.key === "PageDown") {
    nextScene();
  } else if (event.key === "PageUp") {
    prevScene();
  }
});


// ===== PHONE / IPAD =====

document.getElementById("bug-button").addEventListener("click", function (event) {
  event.preventDefault();
  document.body.classList.toggle("menu-open");
});


// ===== WORKS =====

const popup = document.getElementById("work-popup");
const popupTitle = document.getElementById("popup-title");
let popupOpen = false;

const works = {
  1: {
    title: "My First Illustration",
    image: "images/work-4-illustration.jpg",
    about: `
      <h4>Beyond Tradition</h4>
      <p class="about-info">COMM2750 Digital Media Studio 1: Production &middot; RMIT Vietnam &middot; 2026 &middot; Digital illustration</p>

      <h5>About the project</h5>
      <p>My first illustration started from one question: how can traditional Vietnamese culture
      become a modern experience through a digital image? A robot pours tea for a woman in
      traditional clothes, showing that the future can support the past instead of replacing it.
      Blue tones stand for technology, and red and gold stand for tradition.</p>

      <h5>Process</h5>
      <p>I went through five ideas, from a holographic &aacute;o d&agrave;i to a "Doll House" made fully in
      Blender, which was too hard for my skills at the time. In the final idea the tea flows upward in a
      floating, surreal space to connect the two characters and give the picture a curved line.</p>

    `
  },
  2: {
    title: "Abstract Video",
    youtube: "jJRo_9d9is0?si=CCCVDNHQarwU-O5d",
    about: `
      <h4>Abstract Music Video</h4>
      <p class="about-info">COMM2756 Digital Video &middot; RMIT Vietnam &middot; 2026 &middot; After Effects</p>

      <h5>About the project</h5>
      <p>A one-minute abstract music video. A pink ball is an art student working on a project.
      It starts bright and full of ideas, then the colours turn cold and dark as a creative block
      sets in, and black shapes close in like stress and deadlines. The ball keeps bouncing and
      pushing against the walls until a black wall finally shatters: the moment the problem is solved.</p>

      <h5>Why this music</h5>
      <p>The track starts anxious and tense and ends calm and peaceful, the same feeling as racing
      a deadline. I built every scene on the beat and let one scene flow into the next.</p>

      <h5>Made only in After Effects</h5>
      <p>Everything in this video was made from scratch inside After Effects. I didn't use any
      outside footage, stock clips, images or plug-ins: every shape, colour, liquid line and
      transition was built with After Effects' own tools and effects.</p>

      <h5>What I learned</h5>
      <p>At first I could only make about 10 seconds a day. After practising every day I got much
      faster in After Effects, learned to combine effects, and fell in love with the liquid style.</p>
    `
  },
  3: {
    title: "Self Portrait Movie",
    youtube: "F_Qb17OlJnY?si=AJ4CZbW5wjCUgqG6",
    about: `
      <h4>Self Portrait Movie</h4>
      <p class="about-info">COMM2756 Digital Video &middot; RMIT Vietnam &middot; 2026 &middot; Sony A7 IV + After Effects</p>

      <h5>About the project</h5>
      <p>A short film about somnambulism (sleepwalking). The dark, hazy music reminded me of my own
      dreams, so every scene feels like a piece of a dream. It continues my Abstract Video: the stress
      and pressure can't stay inside the mind anymore and start to move the body, blurring the line
      between dream and reality.</p>

      <h5>Three scenes</h5>
      <ul>
        <li>A nightmare: darkness slowly closes in around the sleeping character.</li>
        <li>Sleepwalking: a mirror effect turns the room into a dizzy kaleidoscope, and my Abstract
        Video waits at the end of the path.</li>
        <li>The doors: many doors appear as ways out, but every door leads back to the Abstract Video.
        The ending is open, so the viewer decides if she can really escape.</li>
      </ul>

      <h5>Filming + editing</h5>
      <p>I filmed with a Sony Alpha 7 IV (50mm and 90mm lenses), a tripod and extra lights for the
      dark rooms. In After Effects I used roto brush and motion tracking to cut out the character
      and pin the doors into the scenes.</p>

      <h5>What I learned</h5>
      <p>Before this I couldn't even turn on a professional camera. Now I can set it up, plan my
      compositions, and use rotoscoping and tracking with confidence. I also learned to ask for
      help: my team re-borrowed the camera to help me reshoot a missing shot.</p>
    `
  },
  4: {
    title: "Meownagement",
    youtube: "RB62GgTJutY?si=SiMD5Tn5dRobixhE",
    about: `
      <h4>Meownagement</h4>
      <p class="about-info">GRAP2589 Digital Media Studio 2: Collaboration &middot; RMIT Vietnam &middot; 2026 &middot; Group project &middot; Figma</p>

      <h5>About the project</h5>
      <p>An interactive infographic that teaches cat owners about neutering through a playful,
      game-like journey. You play as the owner of Mimi the cat and go through 7 steps, from booking
      the appointment and fasting to the surgery and caring for him at home. Cute characters, humour
      and small interactions make a scary medical topic feel calm and easy to remember, and help
      people see how neutering keeps cats healthy and reduces stray cats.</p>

      <h5>My role</h5>
      <ul>
        <li>Research and storyboard for one of our first ideas</li>
        <li>Scene elements and assets, including the elements for the surgery steps</li>
        <li>Figma prototype for scenes 4 to 6 (pre-operation, operation, post-operation)</li>
        <li>Presentation research and presenter</li>
      </ul>

      <h5>Team</h5>
      <p class="team">
        <a href="https://www.instagram.com/thyyytr_/" target="_blank">@thyyytr_</a>
        <a href="https://www.instagram.com/oyasumj_/" target="_blank">@oyasumj_</a>
        <a href="https://www.instagram.com/trinhnguyen.ehe/" target="_blank">@trinhnguyen.ehe</a>
        <a href="https://www.instagram.com/ngoctuyen_10/" target="_blank">@ngoctuyen_10</a>
      </p>
    `
  },
  5: {
    title: "The Siren's Call",
    youtube: "6I53QspQHwU?si=2oV0asJtuHrQT59o",
    about: `
      <h4>The Siren's Call</h4>
      <p class="about-info">GRAP2589 Digital Media Studio 2: Collaboration &middot; RMIT Vietnam &middot; 2026 &middot; Group project &middot; Figma + Blender + Spline</p>

      <h5>About the project</h5>
      <p>A website for a made-up electronic music rave and ticket booking, inspired by siren myths.
      Sirens enchant people with their voices, so here they become DJs who turn their voices into
      electronic music. Like the big screens behind real DJs, a 3D siren VJ moves and reacts as you
      explore the site. Sirens, EDM, glowing sea creatures and underwater visuals make it feel like
      finding a hidden rave under the sea.</p>

      <h5>My role</h5>
      <ul>
        <li>Research and desktop sketches for one of our first ideas</li>
        <li>Designed the Shop and Cart layouts and icons</li>
        <li>Made the Shop section of the website in Figma</li>
        <li>Animation for the Map and Playlist (desktop + mobile)</li>
        <li>Prototyped the pop-up menu, the mobile Cart and the Checkout</li>
        <li>Presentation slides, process journal and presenter</li>
      </ul>

      <h5>Team</h5>
      <p class="team">
        <a href="https://www.instagram.com/thyyytr_/" target="_blank">@thyyytr_</a>
        <a href="https://www.instagram.com/oyasumj_/" target="_blank">@oyasumj_</a>
        <a href="https://www.instagram.com/trinhnguyen.ehe/" target="_blank">@trinhnguyen.ehe</a>
        <a href="https://www.instagram.com/ngoctuyen_10/" target="_blank">@ngoctuyen_10</a>
      </p>
    `
  },
  6: {
    title: "The Happily Ever After",
    icons: [
      { file: "01-puss-in-boots.svg", name: "The Tom Cat", story: "Puss in Boots" },
      { file: "02-rapunzel.svg", name: "Rapunzel", story: "Rapunzel" },
      { file: "03-tom-thumb.svg", name: "Tom", story: "Tom Thumb" },
      { file: "04-hansel-gretel.svg", name: "Gretel & Hansel", story: "Hansel and Gretel" },
      { file: "05-tailor.svg", name: "The Little Tailor", story: "The Valiant Little Tailor" },
      { file: "06-mother-hulda.svg", name: "The Two Daughters", story: "Mother Hulda" },
      { file: "07-snow-white.svg", name: "Snow White", story: "Snow White" },
      { file: "08-cat-and-mouse.svg", name: "The Cat & the Mouse", story: "Cat and Mouse in Partnership" },
      { file: "09-little-red.svg", name: "The Little Red", story: "Little Red Riding Hood" },
      { file: "10-goose-girl.svg", name: "The Princess", story: "The Goose Girl" },
      { file: "11-frog-king.svg", name: "The Frog King", story: "The Frog King" },
      { file: "12-briar-rose.svg", name: "Rosamond", story: "Little Briar Rose" }
    ],
    about: `
      <h4>The Happily Ever After</h4>
      <p class="about-info">GRAP2589 Digital Media Studio 2: Collaboration &middot; RMIT Vietnam &middot; 2026 &middot; Group project &middot; 12 icons</p>

      <h5>About the project</h5>
      <p>A set of 12 icons based on the original Brothers Grimm fairy tales. Each icon shows one
      character in the one scene that carries the lesson of their story, instead of retelling the
      whole tale. We read the original Grimm texts and imagined how a child hearing them for the
      first time would picture them.</p>
      <p>The outfits come from early 1800s Germany, when the tales were published (Empire and
      Biedermeier styles, and traditional Tracht for working people). The palette is only orange,
      white and black: orange is a child's warm imagination, the black and white is how those
      memories fade as we grow up, and the black also stands for the lessons that stay with us.
      Every icon sits in the same simple black and white frame with a few small flowers, and comes
      in 256, 128 and 48 px.</p>

      <h5>The 12 icons</h5>
      <ol class="icon-list">
        <li>The Tom Cat &ndash; <i>Puss in Boots</i></li>
        <li>Rapunzel &ndash; <i>Rapunzel</i></li>
        <li>Tom &ndash; <i>Tom Thumb</i></li>
        <li>Gretel &amp; Hansel &ndash; <i>Hansel and Gretel</i></li>
        <li>The Little Tailor &ndash; <i>The Valiant Little Tailor</i></li>
        <li>The Two Daughters &ndash; <i>Mother Hulda</i></li>
        <li>Snow White &ndash; <i>Snow White</i></li>
        <li>The Cat &amp; the Mouse &ndash; <i>Cat and Mouse in Partnership</i></li>
        <li>The Little Red &ndash; <i>Little Red Riding Hood</i></li>
        <li>The Princess &ndash; <i>The Goose Girl</i></li>
        <li>The Frog King &ndash; <i>The Frog King</i></li>
        <li>Rosamond &ndash; <i>Little Briar Rose</i></li>
      </ol>

      <h5>My role</h5>
      <ul>
        <li>First draft sketches for our first ideas</li>
        <li>Research on the Grimm tales and notes for the characters</li>
        <li>Finalized the sketches</li>
        <li>Colouring the icons</li>
        <li>Presenter</li>
      </ul>

      <h5>Team</h5>
      <p class="team">
        <a href="https://www.instagram.com/thyyytr_/" target="_blank">@thyyytr_</a>
        <a href="https://www.instagram.com/oyasumj_/" target="_blank">@oyasumj_</a>
        <a href="https://www.instagram.com/trinhnguyen.ehe/" target="_blank">@trinhnguyen.ehe</a>
        <a href="https://www.instagram.com/ngoctuyen_10/" target="_blank">@ngoctuyen_10</a>
      </p>
    `
  },
  7: {
    title: "In Due Time",
    youtube: "TI6SYp3uyJQ?si=ZZOCiDUJkm5GS-Bb",
    about: `
      <h4>In Due Time</h4>
      <p class="about-info">OART1033 Interactive Media &middot; RMIT Vietnam &middot; 2026 &middot; Solo project &middot; HTML + CSS</p>

      <h5>About the project</h5>
      <p>An interactive web-based poem. The poem "In Due Time" was written with the help of AI,
      and I turned it into a scrolling story of 8 scenes. A girl waits alone beneath the moon, watching the stars and time
      go by, wondering where she belongs. Slowly a little light starts to glow, and by the end she is
      ready to spread her wings and shine. It is about being patient with yourself and trusting
      that your moment will come.</p>

      <h5>How I made it</h5>
      <ul>
        <li>Used AI to write the poem, then drew the storyboard for every scene</li>
        <li>Drew all the artwork (the girl, the moon, stars and clouds) in Illustrator</li>
        <li>Coded the whole site in HTML and CSS: the words of the poem appear one by one, and the
        clouds, stars and the girl move with CSS keyframe animations</li>
        <li>Added small things to click (the moon, a star, a clock) that change the scene</li>
        <li>Added background music, so headphones are recommended</li>
      </ul>

      <p class="about-info">Music: "Twinkle Like a Star" by MondayHopes &ndash; Pixabay</p>
    `
  }
};

const popupVideo = document.getElementById("popup-video");
const popupAbout = document.getElementById("popup-about");

function openWork(number) {
  const work = works[number];

  if (work) {
    popupTitle.textContent = work.title;
    popup.classList.add("has-work");

    if (work.icons) {
      let grid = '<div class="icon-grid">';
      for (let i = 0; i < work.icons.length; i++) {
        const icon = work.icons[i];
        grid +=
          '<figure>' +
          '<img src="images/icons/' + icon.file + '" alt="' + icon.name + ' - ' + icon.story + '" />' +
          '<figcaption>' + icon.name + '<span>' + icon.story + '</span></figcaption>' +
          '</figure>';
      }
      grid += '</div>';
      popupVideo.innerHTML = grid;
    } else if (work.image) {
      popupVideo.innerHTML = '<img class="popup-image" src="' + work.image + '" alt="' + work.title + '" />';
    } else if (work.youtube !== "") {
      popupVideo.innerHTML =
        '<iframe width="560" height="315" src="https://www.youtube.com/embed/' + work.youtube + '" ' +
        'title="YouTube video player" frameborder="0" ' +
        'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ' +
        'referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>' +
        '<a class="yt-link" href="https://youtu.be/' + work.youtube + '" target="_blank">watch on YouTube &gt;&gt;</a>';
    } else {
      popupVideo.innerHTML = '<p class="video-soon">YouTube video coming soon...</p>';
    }
    popupAbout.innerHTML = work.about;
    popupAbout.scrollTop = 0;
    document.querySelector(".popup-body").scrollTop = 0;
  } else {
    popupTitle.textContent = "Work 0" + number;
    popup.classList.remove("has-work");
  }

  popup.classList.add("open");
  popupOpen = true;
  bgMusic.pause();
  document.body.classList.add("popup-open");
}

function closeWork() {
  if (popupOpen === true && musicOn === true) {
    bgMusic.play().catch(function () {});
  }
  popup.classList.remove("open");
  popupOpen = false;
  document.body.classList.remove("popup-open");
  popupVideo.innerHTML = "";
}

const workOfSquare = {
  3: 1,
  1: 2,
  2: 3,
  4: 4,
  5: 5,
  7: 6,
  6: 7
};

function setupSquare(square) {
  const hitArea = document.getElementById("hit-" + square);
  const tile = document.getElementById("tile-" + square);
  const number = workOfSquare[square];

  const link = document.getElementById("link-" + number);

  hitArea.addEventListener("mouseenter", function () {
    playSound(workHoverSound);
    tile.classList.add("up");
    link.classList.add("on");
  });

  hitArea.addEventListener("mouseleave", function () {
    tile.classList.remove("up");
    link.classList.remove("on");
  });

  hitArea.addEventListener("click", function () {
    playSound(workClickSound);
    openWork(number);
  });

  link.addEventListener("mouseenter", function () {
    playSound(workHoverSound);
    tile.classList.add("up");
    link.classList.add("on");
  });

  link.addEventListener("mouseleave", function () {
    tile.classList.remove("up");
    link.classList.remove("on");
  });

  link.addEventListener("click", function (event) {
    event.preventDefault();
    playSound(workClickSound);
    openWork(number);
  });
}

for (let square = 1; square <= 7; square++) {
  setupSquare(square);
}

document.getElementById("popup-close").addEventListener("click", function (event) {
  event.preventDefault();
  playSound(workClickSound);
  closeWork();
});

popup.addEventListener("click", function (event) {
  if (event.target === popup) {
    closeWork();
  }
});

window.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeWork();
  }
});


// ===== ABOUT: PILE OF FALLING TVs =====

const tvImages = document.querySelectorAll(".tv");
const GRAVITY = 0.7;
const MAX_SPEED = 30;

let leftWall = 0;
let rightWall = 0;
let topWall = 0;
let floor = 0;

let tvs = [];
let tvsFalling = false;
let dragging = null;
let grabX = 0;
let grabY = 0;
let topLayer = 20;

function updateWalls() {
  const unit = getUnit();
  const screenW = window.innerWidth / unit;
  const screenH = window.innerHeight / unit;

  if (isMobile()) {
    leftWall = 0;
    rightWall = screenW;
    topWall = 0;
    floor = screenH;
  } else {
    leftWall = 7.5;
    rightWall = screenW - 9.5;
    topWall = 87;
    floor = screenH - 15;
  }
}

function makeTv(img, i) {
  const unit = getUnit();
  const w = img.offsetWidth / unit;
  const h = img.offsetHeight / unit;
  let x = Number(img.dataset.x);

  let startY = -400 - i * 220;
  if (isPhone() && img.dataset.px) {
    const mu = Math.min(window.innerWidth / 390, window.innerHeight / 844);
    const mx = (window.innerWidth - 390 * mu) / 2;
    x = (mx + Number(img.dataset.px) * mu) / unit;
    startY = -400 - Number(img.dataset.order) * 220;
  } else if (isMobile()) {
    x = 720 - w / 2 + (x - 1095) * 2.2;
  } else {
    if (img.dataset.dx) {
      x = Number(img.dataset.dx);
    }
    const artboardLeft = artboard.offsetLeft / unit;
    x = x + artboardLeft + Math.max(0, artboardLeft);
  }

  if (x + w > rightWall) {
    x = rightWall - w;
  }

  return {
    img: img,
    w: w,
    h: h,
    x: x,
    y: startY,
    speedX: 0,
    speedY: 0,
    tilt: Number(img.dataset.tilt),
    inside: false
  };
}

function setupTvs() {
  updateWalls();

  for (let i = 0; i < tvImages.length; i++) {
    const img = tvImages[i];

    if (img.offsetWidth === 0) {
      continue;
    }

    const tv = makeTv(img, i);
    img.style.zIndex = 10 + i;
    tvs.push(tv);

    img.addEventListener("mousedown", function (event) {
      event.preventDefault();
      if (isMobile() === false) {
        pickUp(tv, event);
      }
    });

    img.addEventListener("click", function () {
      if (isMobile()) {
        tv.speedY = -MAX_SPEED;
        tv.speedX = Math.random() * 12 - 6;
        tv.inside = true;
        topLayer = topLayer + 1;
        tv.img.style.zIndex = topLayer;
        tvsFalling = true;
        playSound(tvPickSound);
      }
    });
  }
}

function hitBox(tv) {
  return {
    left: tv.x + tv.w * 0.08,
    right: tv.x + tv.w * 0.92,
    top: tv.y + tv.h * 0.22,
    bottom: tv.y + tv.h * 0.97
  };
}

function landSound(tv, speed) {
  if (tv.lastHit === undefined) {
    tv.lastHit = 0;
  }
  if (Math.abs(speed) > 3 && Date.now() - tv.lastHit > 250) {
    tv.lastHit = Date.now();
    if (sfxOn === true) {
      const copy = tvDropSound.cloneNode();
      copy.play().catch(function () {});
    }
  }
}

function keepInside(tv) {
  const box = hitBox(tv);

  if (box.bottom > floor) {
    landSound(tv, tv.speedY);
    tv.y = tv.y - (box.bottom - floor);
    if (tv.speedY > 0) {
      tv.speedY = -tv.speedY * 0.2;
    }
    if (Math.abs(tv.speedY) < 1) {
      tv.speedY = 0;
    }
    tv.speedX = tv.speedX * 0.8;
  }

  if (box.top > topWall) {
    tv.inside = true;
  }
  if (tv.inside === true && box.top < topWall) {
    landSound(tv, tv.speedY);
    tv.y = tv.y + (topWall - box.top);
    if (tv.speedY < 0) {
      tv.speedY = -tv.speedY * 0.3;
    }
  }

  if (box.left < leftWall) {
    landSound(tv, tv.speedX);
    tv.x = tv.x + (leftWall - box.left);
    tv.speedX = -tv.speedX * 0.3;
  }
  if (box.right > rightWall) {
    landSound(tv, tv.speedX);
    tv.x = tv.x - (box.right - rightWall);
    tv.speedX = -tv.speedX * 0.3;
  }
}

function bump(a, b) {
  const boxA = hitBox(a);
  const boxB = hitBox(b);

  const overlapX = Math.min(boxA.right, boxB.right) - Math.max(boxA.left, boxB.left);
  const overlapY = Math.min(boxA.bottom, boxB.bottom) - Math.max(boxA.top, boxB.top);

  if (overlapX <= 0 || overlapY <= 0) {
    return;
  }

  const hitSpeed = Math.abs(a.speedX - b.speedX) + Math.abs(a.speedY - b.speedY);
  landSound(a, hitSpeed);
  landSound(b, hitSpeed);

  if (overlapY < overlapX) {
    let upper = a;
    let lower = b;
    if (boxA.top > boxB.top) {
      upper = b;
      lower = a;
    }

    if (upper === dragging) {
      lower.y = lower.y + overlapY;
    } else {
      upper.y = upper.y - overlapY;
      if (upper.speedY > lower.speedY) {
        upper.speedY = lower.speedY;
      }
      upper.speedX = upper.speedX * 0.85 + lower.speedX * 0.15;

      const lean = (upper.x + upper.w / 2) - (lower.x + lower.w / 2);
      if (lean > lower.w * 0.25) {
        upper.speedX = upper.speedX + 0.8;
      } else if (lean < -lower.w * 0.25) {
        upper.speedX = upper.speedX - 0.8;
      }
    }
  } else {
    let leftTv = a;
    let rightTv = b;
    if (boxA.left > boxB.left) {
      leftTv = b;
      rightTv = a;
    }

    if (leftTv === dragging) {
      rightTv.x = rightTv.x + overlapX;
      rightTv.speedX = Math.max(rightTv.speedX, dragging.speedX * 0.6);
    } else if (rightTv === dragging) {
      leftTv.x = leftTv.x - overlapX;
      leftTv.speedX = Math.min(leftTv.speedX, dragging.speedX * 0.6);
    } else {
      leftTv.x = leftTv.x - overlapX / 2;
      rightTv.x = rightTv.x + overlapX / 2;
      const middle = (leftTv.speedX + rightTv.speedX) / 2;
      leftTv.speedX = middle * 0.5;
      rightTv.speedX = middle * 0.5;
    }
  }
}

function moveTvs() {
  for (let i = 0; i < tvs.length; i++) {
    const tv = tvs[i];
    if (tv === dragging) {
      continue;
    }
    tv.speedY = tv.speedY + GRAVITY;
    tv.speedX = tv.speedX * 0.99;

    tv.speedX = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, tv.speedX));
    tv.speedY = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, tv.speedY));

    tv.x = tv.x + tv.speedX;
    tv.y = tv.y + tv.speedY;
  }

  for (let round = 0; round < 6; round++) {
    for (let i = 0; i < tvs.length; i++) {
      for (let j = i + 1; j < tvs.length; j++) {
        bump(tvs[i], tvs[j]);
      }
      keepInside(tvs[i]);
    }
  }
}

function drawTvs() {
  const unit = getUnit();
  for (let i = 0; i < tvs.length; i++) {
    const tv = tvs[i];
    tv.img.style.left = tv.x * unit + "px";
    tv.img.style.top = tv.y * unit + "px";
    tv.img.style.transform = "rotate(" + tv.tilt + "deg)";
  }
}

function tvLoop() {
  if (tvsFalling === true) {
    moveTvs();
  }
  drawTvs();
  requestAnimationFrame(tvLoop);
}


function mouseX(event) {
  return event.clientX / getUnit();
}

function mouseY(event) {
  return event.clientY / getUnit();
}

function pickUp(tv, event) {
  tvsFalling = true;
  tv.inside = true;
  dragging = tv;
  grabX = mouseX(event) - tv.x;
  grabY = mouseY(event) - tv.y;

  topLayer = topLayer + 1;
  tv.img.style.zIndex = topLayer;
  tv.img.classList.add("grabbing");
  playSound(tvPickSound);
}

window.addEventListener("mousemove", function (event) {
  if (dragging === null) {
    return;
  }
  const newX = mouseX(event) - grabX;
  const newY = mouseY(event) - grabY;

  dragging.speedX = newX - dragging.x;
  dragging.speedY = newY - dragging.y;
  dragging.x = newX;
  dragging.y = newY;
  keepInside(dragging);
});

window.addEventListener("mouseup", function () {
  if (dragging !== null) {
    dragging.img.classList.remove("grabbing");
    dragging = null;
  }
});

window.addEventListener("resize", updateWalls);


// ===== TOOLS: CAT GAME =====

/*
  PSEUDO CODE

  WHEN the page starts:
    put the cat at its start
    put the 4 deadline monsters at their starts, each walks in a random direction
    score = 0

  EVERY FRAME (about 60 times a second), IF the tools page is open:
    // 1. move the cat
    IF an arrow key / button is held THEN
      try to move the cat one step that way
      IF it hits a wall or leaves the game box THEN stay where it was

    // 2. monsters walk around
    FOR each monster:
      walk one step
      IF it hits a wall, leaves the box or walks into the cat's start area THEN
        go back and pick a new direction
      sometimes pick a new direction anyway

    // 3. the cat eats tools
    FOR each tool not eaten yet:
      IF the cat touches it THEN the tool disappears, score + 1
      IF all 5 are eaten THEN everything stops and "replay>>" blinks

    // 4. the cat gets caught
    IF the cat touches a monster AND is not blinking THEN
      the cat blinks for 1 second
      then goes back to its start
*/

const gameCat = document.getElementById("game-cat");
const scoreText = document.getElementById("score");
const scoreBig = document.getElementById("score-big");
const toolNote = document.getElementById("tool-note");
const toolsHud = document.getElementById("tools-hud");
const guideBox = document.getElementById("guide-box");
let won = false;

const GAME_LEFT = 566;
const GAME_RIGHT = 1355;
const GAME_TOP = 251;
const GAME_BOTTOM = 908;

const walls = [
  { x: 597, y: 853, w: 430, h: 32 },
  { x: 601, y: 271, w: 184, h: 34 },
  { x: 1039, y: 267, w: 278, h: 34 },
  { x: 1286, y: 267, w: 31, h: 264 },
  { x: 1196, y: 499, w: 119, h: 34 },
  { x: 1197, y: 500, w: 34, h: 155 },
  { x: 1107, y: 624, w: 124, h: 34 },
  { x: 994, y: 717, w: 34, h: 168 },
  { x: 596, y: 663, w: 34, h: 223 },
  { x: 596, y: 661, w: 258, h: 32 },
  { x: 827, y: 532, w: 99, h: 32 },
  { x: 599, y: 275, w: 34, h: 180 },
  { x: 602, y: 423, w: 105, h: 34 },
  { x: 674, y: 426, w: 34, h: 84 },
  { x: 813, y: 394, w: 332, h: 34 },
  { x: 823, y: 533, w: 34, h: 161 },
  { x: 1111, y: 770, w: 155, h: 34 }
];

const startZone = { x: 566, y: 460, w: 160, h: 200 };

const tools = [
  { x: 880, y: 271, w: 89, h: 87, img: document.getElementById("tool-ps"), eaten: false, note: "Photoshop: editing photos + painting textures." },
  { x: 1183, y: 321, w: 89, h: 87, img: document.getElementById("tool-ai"), eaten: false, note: "Illustrator: all the vector art on this site." },
  { x: 647, y: 722, w: 89, h: 87, img: document.getElementById("tool-ae"), eaten: false, note: "After Effects: making things move." },
  { x: 1143, y: 812, w: 89, h: 87, img: document.getElementById("tool-blender"), eaten: false, note: "Blender: 3D scenes for my works." },
  { x: 1247, y: 553, w: 89, h: 87, img: document.getElementById("tool-figma"), eaten: false, note: "Figma: planning every layout first." }
];

const CAT_START_X = 561;
const CAT_START_Y = 506;
const cat = {
  x: CAT_START_X,
  y: CAT_START_Y,
  speed: 3.5,
  hurt: false
};

function catBox(x, y) {
  return { x: x + 38, y: y + 38, w: 44, h: 54 };
}

const monsters = [
  { startX: 668, startY: 326, img: document.getElementById("monster-1") },
  { startX: 901, startY: 773, img: document.getElementById("monster-2") },
  { startX: 1152, startY: 680, img: document.getElementById("monster-3") },
  { startX: 1061, startY: 441, img: document.getElementById("monster-4") }
];

function monsterBox(x, y) {
  return { x: x + 6, y: y + 8, w: 65, h: 56 };
}

function touching(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function hitWall(box) {
  if (box.x < GAME_LEFT || box.x + box.w > GAME_RIGHT || box.y < GAME_TOP || box.y + box.h > GAME_BOTTOM) {
    return true;
  }
  for (let i = 0; i < walls.length; i++) {
    if (touching(box, walls[i])) {
      return true;
    }
  }
  return false;
}

function newDirection(monster) {
  const pick = Math.floor(Math.random() * 4);
  monster.dx = 0;
  monster.dy = 0;
  if (pick === 0) {
    monster.dx = 1;
  } else if (pick === 1) {
    monster.dx = -1;
  } else if (pick === 2) {
    monster.dy = 1;
  } else {
    monster.dy = -1;
  }
}

function resetMonsters() {
  for (let i = 0; i < monsters.length; i++) {
    monsters[i].x = monsters[i].startX;
    monsters[i].y = monsters[i].startY;
    newDirection(monsters[i]);
  }
}
resetMonsters();


const keys = { up: false, down: false, left: false, right: false };

window.addEventListener("keydown", function (event) {
  if (currentScene !== 3) {
    return;
  }
  if (event.key === "ArrowUp") { keys.up = true; }
  if (event.key === "ArrowDown") { keys.down = true; }
  if (event.key === "ArrowLeft") { keys.left = true; }
  if (event.key === "ArrowRight") { keys.right = true; }

  if (event.key.startsWith("Arrow")) {
    event.preventDefault();
  }
});

window.addEventListener("keyup", function (event) {
  if (event.key === "ArrowUp") { keys.up = false; }
  if (event.key === "ArrowDown") { keys.down = false; }
  if (event.key === "ArrowLeft") { keys.left = false; }
  if (event.key === "ArrowRight") { keys.right = false; }
});

function setupPadButton(id, direction) {
  const button = document.getElementById(id);

  function press(event) {
    event.preventDefault();
    keys[direction] = true;
  }

  function release() {
    keys[direction] = false;
  }

  button.addEventListener("touchstart", press);
  button.addEventListener("touchend", release);
  button.addEventListener("mousedown", press);
  button.addEventListener("mouseup", release);
  button.addEventListener("mouseleave", release);
}

setupPadButton("pad-up", "up");
setupPadButton("pad-down", "down");
setupPadButton("pad-left", "left");
setupPadButton("pad-right", "right");


function moveCat() {
  if (cat.hurt === true) {
    return;
  }

  let stepX = 0;
  let stepY = 0;
  if (keys.left) { stepX = -cat.speed; }
  if (keys.right) { stepX = cat.speed; }
  if (keys.up) { stepY = -cat.speed; }
  if (keys.down) { stepY = cat.speed; }

  if (hitWall(catBox(cat.x + stepX, cat.y)) === false) {
    cat.x = cat.x + stepX;
  }
  if (hitWall(catBox(cat.x, cat.y + stepY)) === false) {
    cat.y = cat.y + stepY;
  }
}

function moveMonsters() {
  for (let i = 0; i < monsters.length; i++) {
    const monster = monsters[i];
    const speed = 1.6;
    const newX = monster.x + monster.dx * speed;
    const newY = monster.y + monster.dy * speed;
    const box = monsterBox(newX, newY);

    if (hitWall(box) || touching(box, startZone)) {
      newDirection(monster);
    } else {
      monster.x = newX;
      monster.y = newY;
    }

    if (Math.random() < 0.005) {
      newDirection(monster);
    }
  }
}

function eatTools() {
  let score = 0;
  let ateOne = false;

  for (let i = 0; i < tools.length; i++) {
    const tool = tools[i];
    if (tool.eaten === false && touching(catBox(cat.x, cat.y), tool)) {
      tool.eaten = true;
      tool.img.classList.add("eaten");
      ateOne = true;
      toolNote.textContent = tool.note;
    }
    if (tool.eaten === true) {
      score = score + 1;
    }
  }

  scoreText.textContent = score;
  scoreBig.textContent = score;

  if (score === tools.length) {
    won = true;
    guideBox.classList.add("won");
    toolsHud.classList.add("won");
    playSound(winSound);
  } else if (ateOne === true) {
    playSound(eatSound);
  }
}

function checkCaught() {
  if (cat.hurt === true) {
    return;
  }
  for (let i = 0; i < monsters.length; i++) {
    if (touching(catBox(cat.x, cat.y), monsterBox(monsters[i].x, monsters[i].y))) {
      cat.hurt = true;
      gameCat.classList.add("hurt");
      playSound(caughtSound);

      setTimeout(function () {
        cat.x = CAT_START_X;
        cat.y = CAT_START_Y;
        gameCat.classList.remove("hurt");
        cat.hurt = false;
      }, 1000);
    }
  }
}

function resetGame() {
  for (let i = 0; i < tools.length; i++) {
    tools[i].eaten = false;
    tools[i].img.classList.remove("eaten");
  }
  cat.x = CAT_START_X;
  cat.y = CAT_START_Y;
  resetMonsters();
  scoreText.textContent = 0;
  scoreBig.textContent = 0;
  toolNote.textContent = "Eat a tool to see what I use it for.";
  guideBox.classList.remove("won");
  toolsHud.classList.remove("won");
  won = false;
}

document.getElementById("replay").addEventListener("click", function (event) {
  event.preventDefault();
  playSound(workClickSound);
  resetGame();
});

document.getElementById("replay-hud").addEventListener("click", function (event) {
  event.preventDefault();
  playSound(workClickSound);
  resetGame();
});

function placeInGame(img, x, y) {
  img.style.left = "calc(" + x + " * var(--u))";
  img.style.top = "calc(" + y + " * var(--u))";
}

function drawGame() {
  placeInGame(gameCat, cat.x, cat.y);
  for (let i = 0; i < monsters.length; i++) {
    placeInGame(monsters[i].img, monsters[i].x, monsters[i].y);
  }
}

function gameLoop() {
  if (currentScene === 3 && won === false) {
    moveCat();
    moveMonsters();
    eatTools();
    checkCaught();
  }
  drawGame();
  requestAnimationFrame(gameLoop);
}

gameLoop();


// ===== START =====
window.addEventListener("load", function () {
  setupTvs();
  tvLoop();
});


// ===== SETTINGS =====

const bgMusic = new Audio("sound/music.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.4;

bgMusic.addEventListener("ended", function () {
  bgMusic.currentTime = 0;
  if (musicOn === true) {
    bgMusic.play().catch(function () {});
  }
});

function startMusic() {
  if (musicOn === true && popupOpen === false) {
    bgMusic.play().catch(function () {
    });
  }
}

const settings = document.getElementById("settings");
const musicBtns = document.querySelectorAll(".music-toggle");
const sfxBtns = document.querySelectorAll(".sfx-toggle");

function showOnOff(buttons, isOn) {
  for (let i = 0; i < buttons.length; i++) {
    if (isOn === true) {
      buttons[i].classList.remove("off");
      buttons[i].querySelector("span").textContent = "ON";
    } else {
      buttons[i].classList.add("off");
      buttons[i].querySelector("span").textContent = "OFF";
    }
  }
}

document.getElementById("settings-btn").addEventListener("click", function () {
  settings.classList.toggle("open");
  playSound(clickSound);
});

for (let i = 0; i < musicBtns.length; i++) {
  musicBtns[i].addEventListener("click", function (event) {
    event.stopPropagation();
    musicOn = !musicOn;
    showOnOff(musicBtns, musicOn);
    if (musicOn === true) {
      startMusic();
    } else {
      bgMusic.pause();
    }
    playSound(clickSound);
  });
}

for (let i = 0; i < sfxBtns.length; i++) {
  sfxBtns[i].addEventListener("click", function (event) {
    event.stopPropagation();
    if (sfxOn === true) {
      playSound(clickSound);
    }
    sfxOn = !sfxOn;
    showOnOff(sfxBtns, sfxOn);
    if (sfxOn === true) {
      playSound(clickSound);
    }
  });
}

const settingButtons = document.querySelectorAll("#settings-btn, .setting-btn");
for (let i = 0; i < settingButtons.length; i++) {
  settingButtons[i].addEventListener("mouseenter", function () {
    playSound(hoverSound);
  });
}

document.addEventListener("click", startMusic, { once: true });
