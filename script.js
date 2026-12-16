const logicForm = document.getElementById("logicForm");
const errorMessage = document.getElementById("errorMessage");
const resultCard = document.getElementById("resultCard");
const clearBtn = document.getElementById("clearBtn");

logicForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const raw1 = document.getElementById("sub1").value.trim();
  const raw2 = document.getElementById("sub2").value.trim();
  const raw3 = document.getElementById("sub3").value.trim();

  // Error handling: empty check
  if (!raw1 || !raw2 || !raw3) {
    showError("Please enter marks for all three subjects.");
    return;
  }

  const m1 = Number(raw1);
  const m2 = Number(raw2);
  const m3 = Number(raw3);

  // Error handling: non-numeric or out-of-range check
  if (
    Number.isNaN(m1) || Number.isNaN(m2) || Number.isNaN(m3) ||
    m1 < 0 || m1 > 100 || m2 < 0 || m2 > 100 || m3 < 0 || m3 > 100
  ) {
    showError("Marks must be valid numbers between 0 and 100.");
    return;
  }

  // Calculations: sum and average
  const total = m1 + m2 + m3;
  const average = total / 3;

  // Decision logic: if-else conditions
  let grade = "";
  let remarks = "";
  let isPassed = false;

  if (m1 < 35 || m2 < 35 || m3 < 35) {
    grade = "F";
    remarks = "One or more subjects below passing mark (35).";
    isPassed = false;
  } else if (average >= 90) {
    grade = "A+";
    remarks = "Outstanding performance!";
    isPassed = true;
  } else if (average >= 75) {
    grade = "A";
    remarks = "Great job, keep up the good work.";
    isPassed = true;
  } else if (average >= 50) {
    grade = "B";
    remarks = "Good effort; room to score even higher.";
    isPassed = true;
  } else {
    grade = "C";
    remarks = "Passed, but needs extra practice.";
    isPassed = true;
  }

  // Display results on screen
  errorMessage.textContent = "";
  document.getElementById("totalMarks").textContent = total;
  document.getElementById("avgMarks").textContent = average.toFixed(2);
  document.getElementById("gradeText").textContent = grade;
  document.getElementById("remarksText").textContent = remarks;

  const statusBadge = document.getElementById("statusBadge");
  statusBadge.textContent = isPassed ? "PASSED" : "NEEDS IMPROVEMENT";
  statusBadge.className = isPassed ? "badge pass" : "badge fail";

  resultCard.classList.remove("hidden");
});

function showError(message) {
  errorMessage.textContent = message;
  resultCard.classList.add("hidden");
}

clearBtn.addEventListener("click", function () {
  logicForm.reset();
  errorMessage.textContent = "";
  resultCard.classList.add("hidden");
});