
const chapters = [
  {
    title: "The Girl Behind These Pages",
    style: "regular",
    image: "images/girl1.png",
    caption: "A girl with a thousand little dreams",
    content: [
      "Somewhere between ordinary days and extraordinary dreams…",
      "— A girl with a thousand little dreams ♡"
    ]
  },
  {
    title: "The Little Things That Feel Like Magic",
    style: "regular",
    image: "images/girl2.png",
    caption: "Happiness in little things",
    content: [
      "Little things can instantly make her laugh and feel happy, but her mood can change just as quickly, like the weather.",
      "Whenever she misses someone, she quietly gets lost in her thoughts and feels a little lonely.",
      "An understanding conversation with her close ones can make even her worst day feel a little better."
    ]
  },
  {
    title: "Somewhere Between Stars & Dreams",
    style: "regular",
    image: "images/girl3.png",
    caption: "Dreaming of a bigger world",
    content: [
      "She's an engineering student still struggling with coding, but dreams of pursuing higher studies abroad. With so many family restrictions holding her back from even going out alone, she hopes to one day live independently, explore the world, enjoy life, and experience the freedom she's always wished for."
    ]
  },
  {
    title: "If You're Reading This, It's Me",
    style: "regular",
    image: "images/girl4.png",
    caption: "Exactly as she is",
    content: [
      "She's not perfect, and she doesn't have everything figured out yet. She's still learning, growing, making mistakes, and dreaming of things she hasn't experienced.",
      "These pages hold little pieces of her — her thoughts, her dreams, her changing moods, and all the things she couldn't always say out loud.",
      "Maybe one day, she'll look back at these pages and realise just how far she's come.",
      "Until then, this is her, exactly as she is. ♡"
    ]
  },
  {
    title: "An Unwritten Chapter",
    style: "vintage",
    image: "images/girl5.png",
    caption: "Some stories are better left unnamed",
    content: [
      "Some moments happen unexpectedly, some people become part of our everyday thoughts, and sometimes the smallest things leave the biggest smiles. Funny how a few ordinary days can become something worth remembering.",
      "She's a little hopeless about what the future holds, because she has no idea how this story is meant to unfold."
    ]
  }
];

let currentPage = 0;

function openBook() {
  document.getElementById("cover").classList.add("hidden");
  document.getElementById("diary").classList.remove("hidden");
  showPage();
}

function closeBook() {
  document.getElementById("diary").classList.add("hidden");
  document.getElementById("cover").classList.remove("hidden");
}

function changePage(direction) {
  const next = currentPage + direction;

  if (next < 0 || next >= chapters.length) {
    return;
  }

  currentPage = next;
  showPage();
}

function showPage() {
  const chapter = chapters[currentPage];

  const diary = document.getElementById("diary");
  const leftPage = document.getElementById("leftPage");
  const rightPage = document.getElementById("rightPage");

  diary.classList.toggle("vintage", chapter.style === "vintage");

  document.getElementById("chapterNumber").textContent =
    "CHAPTER " + String(currentPage + 1).padStart(2, "0");

  document.getElementById("chapterTitle").textContent =
    chapter.title;

  document.getElementById("illustration").innerHTML = `
    <div class="illustration-sparkles">✧ ♡ ✧</div>

    <img
      class="girl-image"
      src="${chapter.image}"
      alt="${chapter.caption}"
    >

    <div class="illustration-caption">
      ${chapter.caption}
    </div>

    <div class="flowers">🌷 ✿ 🌸</div>
  `;

  document.getElementById("chapterContent").innerHTML =
    chapter.content
      .map(paragraph => `<p>${paragraph}</p>`)
      .join("");

  document.getElementById("pageCount").textContent =
    String(currentPage + 1).padStart(2, "0") +
    " / " +
    String(chapters.length).padStart(2, "0");

  document.querySelector(".previous").style.visibility =
    currentPage === 0 ? "hidden" : "visible";

  document.querySelector(".next").style.visibility =
    currentPage === chapters.length - 1 ? "hidden" : "visible";

  leftPage.animate(
    [
      { opacity: 0.3, transform: "translateX(-8px)" },
      { opacity: 1, transform: "translateX(0)" }
    ],
    { duration: 400 }
  );

  rightPage.animate(
    [
      { opacity: 0.3, transform: "translateX(8px)" },
      { opacity: 1, transform: "translateX(0)" }
    ],
    { duration: 400 }
  );
}

showPage();
