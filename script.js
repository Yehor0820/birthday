const gift = document.getElementById("gift");
const title = document.getElementById("title");
const intro = document.getElementById("intro");
const letterScreen = document.getElementById("letterScreen");
const paper = document.getElementById("paper");
const letterText = document.getElementById("letterText");
const letterBtn = document.getElementById("letterBtn");
const gallery = document.getElementById("gallery");

const LETTER = `​З днем народження, Люба❤️❤️❤️. 
Я так радий, що можу привітати тебе з 18-річчям. 
Хочу багато чого тобі сказати, але не завжди вдається правильно 
підібрати слова, чи сміливості про це сказати. 
Просто бажаю тобі всього найкращого. Знаю, що 
зараз не найпростіші часи, але світлі дні 
обов'язково настануть — навіть не сумнівайся.
 ​Хочу, щоб ти знала: я роблю все можливе, 
аби ти могла попросити в мене що завгодно, 
і я міг тобі це дати. Найголовніше для мене — 
щоб ти завжди почувалася щасливою і у тебе було все добре.
Щоправда, частіше всього, в мене це виходить 
якось погано. Знаю, що часом кажу або роблю 
неприємні речі або говорю, і я дуже себе за це картаю. 
І знаю що я стал дуже нудним. Але ти стала для мене всім,
і я хочу створити для нас краще майбутнє — щоб ми жили так,
як мріємо разом, або хоча б так, як ти цього заслуговуєш.
 ​Ти для мене — як найсолодша мрія, у здійснення якої 
спочатку навіть не віриться. Але ти робиш усе, 
віддаєш усього себе, аби вона стала реальністю, 
і зрештою, коли досягаєш її, радієш, 
що пройшов цей шлях, і с кожним наступним 
світанком говориш собі — " Що я це зробив ".
Можливо, я не завжди поруч і не завжди можу 
з тобою побачитися, але я ніколи про тебе не забуваю. 
Я безмежно радий, що ти в мене є — така розумна, 
сильна і просто неймовірна людина,
хоча ти сама в це не віриш. Усе, що ти запланувала, 
обов'язково збудеться, і все що ти мрієш, буде теж.
З днем народження. Я кохаю тебе до нескінченності.💋`;

// ---------- 1. подарунок ----------
function openGift() {
  if (gift.classList.contains("open")) return;   // захист від повторного кліку
  for (let i = 0; i < 40; i++) spawnHeart(Math.random() * 1.2);
  gift.classList.add("open");
  title.textContent = "З днем народження, Ліза!!!";
  title.classList.add("show");

  setTimeout(() => intro.classList.add("out"), 2200);   // згасання
  setTimeout(() => {
    intro.hidden = true;
    showLetter();                                       // спочатку лист
  }, 3000);
}
gift.addEventListener("click", openGift);
gift.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") openGift();
});

// ---------- 2. лист ----------
let typingTimer = null;
let typingDone = false;

function finishTyping() {
  clearInterval(typingTimer);
  letterText.textContent = LETTER;
  typingDone = true;
  letterBtn.classList.add("show");
}

function showLetter() {
  letterScreen.hidden = false;
  paper.classList.add("unfold");

  let i = 0;
  setTimeout(() => {                       // даємо листу розгорнутись
    typingTimer = setInterval(() => {
      letterText.textContent = LETTER.slice(0, ++i);
      paper.scrollTop = paper.scrollHeight;
      if (i >= LETTER.length) finishTyping();
    }, 25);
  }, 900);
}

// клік по листу пропускає друкування
paper.addEventListener("click", () => { if (!typingDone) finishTyping(); });

let letterClosed = false;
function closeLetter() {
  if (letterClosed) return;
  letterClosed = true;
  paper.classList.remove("unfold");
  paper.classList.add("fold");             // лист згортається
  setTimeout(() => {
    letterScreen.hidden = true;
    gallery.hidden = false;                // і тільки тепер фото
    createCards();
    update();
  }, 750);
}
letterBtn.addEventListener("click", closeLetter);

// ---------- 3. галерея ----------
const DATA = [
  { photo: "photos/1.jpg", caption: "Наш яскравий початок", text: "Чим більше часу ми разом, тим більше я радію. Мені так жалко, що не всі фото у мене збереглися с тих часів(" },
  { photo: "photos/2.jpg", caption: "Ти і я", text: "Ти наповнюєш моє життя, радістю. Тоді с тобою я дуже класно провів час, дуже цікаво було" },
  { photo: "photos/3.jpg", caption: "Колись так буде)", text: "Попереду все буде. Но треба мені сказати тобі, що АІ це триндець, і це сама нормальна фотка яка получилася, там таке виходило, я не я, ти не ти, якісь вообще ліві люди получалися, я це фігею" },
  { photo: "photos/4.jpg", caption: "Посміхайся частіше", text: "Твоя посмішка - як найкращій напій у світі, настільки зігріває мене, ти навіть не уявляєш" },
  { photo: "photos/5.jpg", caption: "Якаж ти гарна", text: "Стільки всього сталося, а ти тільки гарнієш с кожним днем" },
  { photo: "photos/6.jpg", caption: "Навіть не уявляв, що буду с тобою", text: "Я колись говир Артему - що чомусь мені здавалося, що я не ским не буду, нікого я не полюблю, як і мене. Але через пару тижнів, з'явилася ти, і я вже не міг всістися рівно, для мене так довго плинув час, коли ми збиралися вечорами зустрічатися. Я дивився постійно на годиник с думками: коли ж я зустрінусь с тобою " },
  { photo: "photos/7.jpg", caption: "Кожну хвилину, я думав лише про тебе", text: "Коли я піднівся на говерлу, я тільки думав коли я сможу хоча б почути тебе. Тоді я так чекав що ти мені напишеш, чи позвониш. Я так за тобою сумував, і переживав" },
  { photo: "photos/8.jpg", caption: "Тоді ти мене зачарувала", text: "Тоді я не міг не налюбуватися тобою. І я дуже вдячний, що ти мене вивела в переше на коток, мені було так весело, і так приємно с тобою туди піти. І хоча б я навчився падати красиво, та почуствувати себе коровой на льду)). НУ і мабуть рекорд я поставив, за 50 хв впасти більше 40-50 разів" },
  { photo: "photos/9.jpg", caption: "А це просто я, хаха", text: "Неміг не добавити це шикарне фото, я туту якись альфа-самец, я тобі отвечаю, хахаха, я би хотів щоб обличе було завжди таким)))" }
];

const stage = document.getElementById("stage");
const cards = [];
let active = 0;

function createCards() {
  DATA.forEach((c, i) => {
    const el = document.createElement("div");
    el.className = "card";
    el.innerHTML = `
      <div class="inner">
        <div class="face front"><img src="${c.photo}" alt=""><span>${c.caption}</span></div>
        <div class="face back"><div class="back-text">${c.text}</div></div>
      </div>`;
    el.addEventListener("click", () => onCardClick(i, el));
    stage.appendChild(el);
    cards.push(el);
  });
}

function update() {
  const n = cards.length;
  cards.forEach((el, i) => {
    let d = i - active;                 // відстань до активної картки
    if (d > n / 2)  d -= n;             // найкоротший шлях по колу
    if (d < -n / 2) d += n;
    const a = Math.abs(d);

    el.style.transform =
      `translate(-50%, -50%) translateX(${d * 58}%) translateZ(${-a * 140}px) rotateY(${-d * 32}deg)`;
    el.style.zIndex = 10 - a;
    el.style.opacity = a > 2 ? 0 : 1;
    el.style.pointerEvents = a > 2 ? "none" : "auto";
    if (d !== 0) el.classList.remove("flipped");   // неактивні картки повертаються лицем
  });
  document.getElementById("count").textContent = `${active + 1} / ${n}`;
}

function go(i) {
  active = (i + cards.length) % cards.length;   // коло: після останньої йде перша
  update();
}

document.getElementById("prev").addEventListener("click", () => go(active - 1));
document.getElementById("next").addEventListener("click", () => go(active + 1));

document.addEventListener("keydown", e => {
  if (gallery.hidden) return;
  if (e.key === "ArrowLeft")  go(active - 1);
  if (e.key === "ArrowRight") go(active + 1);
});

// свайп пальцем
let startX = null, swiped = false;
stage.addEventListener("pointerdown", e => { startX = e.clientX; swiped = false; });
stage.addEventListener("pointerup", e => {
  if (startX === null) return;
  const dx = e.clientX - startX;
  startX = null;
  if (Math.abs(dx) > 40) {
    swiped = true;
    go(active + (dx < 0 ? 1 : -1));
    setTimeout(() => (swiped = false), 0);   // щоб свайп не вважався кліком
  }
});
stage.addEventListener("pointercancel", () => { startX = null; });   // прокрутка тексту

function onCardClick(i, el) {
  if (swiped) return;
  if (i === active) el.classList.toggle("flipped");   // активну перевертаємо
  else go(i);                                         // бічну виводимо в центр
}

// ---------- сердечка ----------
const SYMBOLS = ["💖", "💗", "💕", "❤️"];

function spawnHeart(delay = 0) {
  const h = document.createElement("span");
  h.className = "heart";
  h.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
  h.style.left = Math.random() * 100 + "%";
  h.style.fontSize = 12 + Math.random() * 20 + "px";
  h.style.setProperty("--r", (Math.random() * 360 - 180) + "deg");
  h.style.animationDuration = 6 + Math.random() * 6 + "s";
  h.style.animationDelay = delay + "s";
  h.addEventListener("animationend", () => h.remove());   // прибираємо, щоб не копичились
  document.getElementById("hearts").appendChild(h);
}

setInterval(() => spawnHeart(), 700);   // постійно по сердечку
