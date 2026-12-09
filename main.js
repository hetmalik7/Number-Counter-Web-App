let score = 0;

const increase_btn = document.getElementById("increase")
const decrease_btn = document.getElementById("decrease")
const counter = document.getElementById("counter")
const reset_btn = document.getElementById("reset")

function increase_score() {
  score += 1
  counter.textContent = score
  updateDisplayStyle()
}

function decrease_score() {
  if (score > 0) {
    score -= 1
  counter.textContent = score
  updateDisplayStyle()
  }
}

function reset() {
  score = 0
  counter.textContent = score
  updateDisplayStyle()
}

function updateDisplayStyle() {
  if (score > 0) {
    counter.style.color = "green"
  } else {
    counter.style.color = "black"
  }
}

increase_btn.addEventListener("click", increase_score) 
decrease_btn.addEventListener("click", decrease_score)
reset_btn.addEventListener("click", reset)