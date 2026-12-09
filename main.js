let score = 0;

const increase_btn = document.getElementById("increase")
const decrease_btn = document.getElementById("decrease")
const counter = document.getElementById("counter")
const reset_btn = document.getElementById("reset")

function increase_score() {
  score += 1
  counter.textContent = score
}

function decrease_score() {
  score -= 1
  counter.textContent = score
}

function reset() {
  score = 0
  counter.textContent = score
}

increase_btn.addEventListener("click", increase_score) 
decrease_btn.addEventListener("click", decrease_score)
reset_btn.addEventListener("click", reset)