const modeInput = document.getElementById("mode");
const input = document.getElementById("input");
const output = document.getElementById("output");
const translateButton = document.getElementById("translate");
const flashButton = document.getElementById("flash");
const stopButton = document.getElementById("stop");
const beacon = document.getElementById("beacon");

const map = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---",
  K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-",
  U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..",
  0: "-----", 1: ".----", 2: "..---", 3: "...--", 4: "....-", 5: ".....", 6: "-....", 7: "--...", 8: "---..", 9: "----.",
  ".": ".-.-.-", ",": "--..--", "?": "..--..", "!": "-.-.--", "/": "-..-.", "(": "-.--.", ")": "-.--.-", "&": ".-...",
  ":": "---...", ";": "-.-.-.", "=": "-...-", "+": ".-.-.", "-": "-....-", "_": "..--.-", '"': ".-..-.", "@": ".--.-.",
  " ": "/"
};

const reverse = Object.fromEntries(Object.entries(map).map(([k, v]) => [v, k]));
let flashTimer = null;

function toMorse(text) {
  return [...text.toUpperCase()].map((ch) => map[ch] || "").filter(Boolean).join(" ");
}

function toText(code) {
  return code
    .trim()
    .split("/")
    .map((word) => word.trim().split(/\s+/).map((token) => reverse[token] || "?").join(""))
    .join(" ");
}

function translate() {
  if (modeInput.value === "textToMorse") output.value = toMorse(input.value);
  else output.value = toText(input.value);
}

function stopFlash() {
  clearInterval(flashTimer);
  flashTimer = null;
  beacon.classList.remove("on");
}

function flashPattern(pattern) {
  stopFlash();
  if (!pattern) return;

  const stream = pattern
    .replace(/\s+/g, " ")
    .split("")
    .flatMap((ch) => {
      if (ch === ".") return [1, 0];
      if (ch === "-") return [1, 1, 1, 0];
      if (ch === " ") return [0, 0];
      if (ch === "/") return [0, 0, 0, 0];
      return [0];
    });

  let i = 0;
  flashTimer = setInterval(() => {
    beacon.classList.toggle("on", stream[i % stream.length] === 1);
    i += 1;
  }, 110);
}

translateButton.addEventListener("click", translate);
modeInput.addEventListener("input", () => {
  input.value = "";
  output.value = "";
});

flashButton.addEventListener("click", () => {
  if (!output.value.trim()) translate();
  const pattern = modeInput.value === "textToMorse" ? output.value : toMorse(output.value);
  flashPattern(pattern);
});

stopButton.addEventListener("click", stopFlash);
