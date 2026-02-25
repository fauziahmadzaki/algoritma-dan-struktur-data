const form = document.getElementById("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  calculateGrade();
});

function calculateGrade() {
  const name = document.getElementById("nama").value;
  const tugas = calculateScore(
    Number(document.getElementById("tugas").value),
    30,
  );
  const uts = calculateScore(Number(document.getElementById("uts").value), 30);
  const uas = calculateScore(Number(document.getElementById("uas").value), 30);
  const kehadiran = calculateAttendance(
    Number(document.getElementById("kehadiran").value),
  );

  const nilai = tugas + uts + uas + kehadiran;

  const grade = getGrade(nilai);
  const letterGrade = getLetterGrade(grade);

  printResult(name, nilai.toFixed(2), grade, letterGrade);
}

function calculateScore(score, precentage) {
  return (score * precentage) / 100;
}

function calculateAttendance(score) {
  return (score / 140) * 100;
}

function getGrade(score) {
  if (score >= 85) return "A";
  if (score < 85 && score >= 75) return "B";
  if (score < 75 && score >= 65) return "C";
  if (score < 65 && score >= 50) return "D";
  return "E";
}

function getLetterGrade(grade) {
  switch (grade) {
    case "A":
    case "B":
    case "C":
      return "LULUS";
    default:
      return "TIDAK LULUS";
  }
}

function printResult(name, score, grade, letterGrade) {
  const elements = `
      <p>Nama : ${name}</p>
      <p>Nilai : ${score}</p>
      <p>Grade : ${grade}</p>
      <p>Nilai Huruf : ${letterGrade}</p>
  `;

  const hasil = document.getElementById("hasil");
  hasil.innerHTML = elements;
}
