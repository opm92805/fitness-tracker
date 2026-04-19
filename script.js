document.addEventListener("DOMContentLoaded", () => {
  let workouts = JSON.parse(localStorage.getItem("workouts")) || [];
  let goal = Number(localStorage.getItem("goal")) || 0;

  function save() {
    localStorage.setItem("workouts", JSON.stringify(workouts));
  }

  const categoryOptions = [
    "Cardio",
    "Strength",
    "Flexibility",
    "Balance",
    "Mobility",
    "Other"
  ];
const categorySelect = document.getElementById("category");
if (categorySelect) {
  categorySelect.innerHTML = "";
  categoryOptions.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categorySelect.appendChild(option);
  });
}

  function renderWorkouts() {
    const list = document.getElementById("workoutList");
    if (!list) return;
    list.innerHTML = "";

    workouts.forEach((w, i) => {
      const li = document.createElement("li");
      li.textContent = `${w.ex} - ${w.min} min (${w.cat || "Other"})`;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "X";
      btn.addEventListener("click", () => {
        workouts.splice(i, 1);
        save();
        renderWorkouts();
        updateDashboard();
        updateProgress();
      });

      li.appendChild(btn);
      list.appendChild(li);
    });
  }

  function updateDashboard() {
    const total = workouts.reduce((sum, w) => sum + w.min, 0);

    const totalWorkoutsElem = document.getElementById("totalWorkouts");
    if (totalWorkoutsElem) {
      totalWorkoutsElem.textContent = workouts.length;
    }

    const totalMinutesElem = document.getElementById("totalMinutes");
    if (totalMinutesElem) {
      totalMinutesElem.textContent = total;
    }

    const streakElem = document.getElementById("streak");
    if (streakElem) {
      streakElem.textContent = Math.min(workouts.length, 7);
    }
  }

  const form = document.getElementById("workoutForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const ex = document.getElementById("exercise").value.trim();
      const min = document.getElementById("minutes").value.trim();
      const cat = (document.getElementById("category")?.value || "Other").trim();

      if (!ex || !min) {
        document.getElementById("error").textContent = "Fill all fields";
        return;
      }

      document.getElementById("error").textContent = "";

      workouts.push({ ex, min: Number(min), cat });
      save();
      renderWorkouts();
      updateDashboard();
      updateProgress();
      form.reset();
    });
  }

  function calcBMI() {
    const w = Number(document.getElementById("weight").value);
    const h = Number(document.getElementById("height").value);

    if (!w || !h) {
      document.getElementById("bmiResult").textContent = "Enter valid numbers";
      return;
    }

    const bmi = (w / (h * h)) * 703;
    document.getElementById("bmiResult").textContent = "BMI: " + bmi.toFixed(1);
  }
  window.calcBMI = calcBMI;

  function setGoal() {
    const g = Number(document.getElementById("goalInput").value) || 0;
    goal = g;
    localStorage.setItem("goal", goal);
    updateProgress();
  }
  window.setGoal = setGoal;

  function updateProgress() {
    const total = workouts.reduce((sum, w) => sum + w.min, 0);
    let percent = goal ? (total / goal) * 100 : 0;
    if (percent > 100) percent = 100;

    const goalText = document.getElementById("goalText");
    if (goalText) {
      goalText.textContent = `${total} / ${goal} minutes`;
    }

    const bar = document.getElementById("progressBar");
    if (bar) {
      bar.innerHTML = `<div id="progressFill" style="width:${percent}%;"></div>`;
    }
  }

  const quotes = [
    "Keep going",
    "You got this",
    "Small steps matter",
    "Stay consistent",
    "Discipline beats motivation",
    "Every workout counts",
    "Push yourself, no one else will",
    "Strive for progress, not perfection",
    "The only bad workout is the one you didn't do",
    "Your body can stand almost anything. It’s your mind that you have to convince.",
    "Don’t limit your challenges. Challenge your limits.",
    "The pain you feel today will be the strength you feel tomorrow.",
    "Success starts with self-discipline.",
    "The difference between try and triumph is just a little umph!",
    "Don’t watch the clock; do what it does. Keep going."
  ];

  function newQuote() {
    const quoteElem = document.getElementById("quote");
    if (quoteElem) {
      quoteElem.textContent = quotes[Math.floor(Math.random() * quotes.length)];
    }
  }
  window.newQuote = newQuote;

  renderWorkouts();
  updateDashboard();
  updateProgress();
  if (document.getElementById("quote")) {
    newQuote();
  }
});