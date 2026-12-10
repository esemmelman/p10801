const vocabulary = [
  ["la cerámica","pottery"],
  ["la escultura","sculpture"],
  ["el mural","mural"],
  ["la pintura","painting"],
  ["el autorretrato","self-portrait"],
  ["la naturaleza muerta","still life"],
  ["el retrato","portrait"],
  ["la paleta","palette"],
  ["el pincel","brush"],
  ["el / la escritor(a)","writer"],
  ["el / la escultor(a)","sculptor"],
  ["el / la poeta","poet"],
  ["abstracto, -a","abstract"],
  ["expresar(se)","to express (oneself)"],
  ["famoso, -a","famous"],
  ["la figura","figure"],
  ["el fondo","background"],
  ["la fuente de inspiración","source of inspiration"],
  ["la imagen","image"],
  ["influir (i→y)","to influence"],
  ["inspirar","to inspire"],
  ["la obra de arte","work of art"],
  ["el primer plano","foreground"],
  ["representar","to represent"],
  ["el sentimiento","feeling"],
  ["el siglo","century"],
  ["el tema","subject"],
  ["el aplauso","applause"],
  ["la entrada","ticket"],
  ["el escenario","stage"],
  ["el espectáculo","show"],
  ["el micrófono","microphone"],
  ["a través de","through"],
  ["mostrar (ue)","to show"],
  ["parado, -a","to be standing"],
  ["pararse","to stand up"],
  ["parecerse (a)","to look, seem (like)"],
  ["el poema","poem"],
  ["realizar","to perform, to accomplish"],
  ["la reseña","review"],
  ["sentado, -a","to be seated"],
  ["sonar (ue) (a)","to sound like"],
  ["el taller","workshop"],
  ["volverse (ue)","to become"],
  ["clásico, -a","classical"],
  ["el compás","rhythm"],
  ["el conjunto","band"],
  ["la danza","dance"],
  ["la letra","lyrics"],
  ["la melodía","melody"],
  ["el movimiento","movement"],
  ["el paso","step"],
  ["el ritmo","rhythm"],
  ["el tambor","drum"],
  ["la trompeta","trumpet"],
  ["actuar","to perform"],
  ["destacar(se)","to stand out"],
  ["el entusiasmo","enthusiasm"],
  ["exagerar","to exaggerate"],
  ["el gesto","gesture"],
  ["identificarse con","to identify oneself with"],
  ["la interpretación","interpretation"],
  ["interpretar","to interpret"]
];

const card = document.querySelector("#card");
const word = document.querySelector("#word");
const hint = document.querySelector("#hint");
const progress = document.querySelector("#progress");
const next = document.querySelector("#next");
let deck;
let index;
let revealed;

function showSpanish() {
  revealed = false;
  word.lang = "es";
  word.textContent = deck[index][0];
  hint.textContent = "Click to reveal English";
  card.classList.remove("revealed");
  progress.textContent = `${index + 1} / ${deck.length}`;
  next.textContent = index === deck.length - 1 ? "Shuffle and restart" : "Next card →";
}

function startRound() {
  deck = [...vocabulary];
  for (let current = deck.length - 1; current > 0; current--) {
    const random = Math.floor(Math.random() * (current + 1));
    [deck[current], deck[random]] = [deck[random], deck[current]];
  }
  index = 0;
  showSpanish();
}

card.addEventListener("click", () => {
  revealed = !revealed;
  word.lang = revealed ? "en" : "es";
  word.textContent = deck[index][revealed ? 1 : 0];
  hint.textContent = revealed ? "Click to see Spanish" : "Click to reveal English";
  card.classList.toggle("revealed", revealed);
});

next.addEventListener("click", () => {
  if (index === deck.length - 1) {
    startRound();
  } else {
    index++;
    showSpanish();
  }
  card.focus();
});

startRound();
