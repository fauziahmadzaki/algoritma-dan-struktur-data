const form = document.getElementById("form");
let list = [];
const fieldNames = ["nama", "tugas", "uts", "uas", "kehadiran"];

form.addEventListener("submit", (e) => {
  e.preventDefault();
  handleFormSubmit();
});

// Handle Form Submit (Ketika form di submit)

function handleFormSubmit() {
  const values = getFieldValues();
  const nilai = getTotalScore(values);

  const grade = getGrade(nilai);
  const letterGrade = getLetterGrade(grade);

  const result = {
    name: values.nama,
    nilai: nilai.toFixed(2),
    grade,
    letterGrade,
  };

  addList(result);
  const data = summary(list);
  printResult(list, data);

  resetForm();
}

// Handle Kalkulasi Nilai Mahasiswa

function calculateScore(score, precentage) {
  return (score * precentage) / 100;
}

function calculateAttendance(score) {
  return (score / 140) * 100;
}

function getTotalScore(values) {
  const { tugas, uts, uas, kehadiran } = values;

  const total =
    calculateScore(tugas, 30) +
    calculateScore(uts, 30) +
    calculateScore(uas, 30) +
    calculateAttendance(kehadiran);
  return total;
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

// Handle Data Manipulation

function addList(result) {
  list = [result, ...list];
}

// Handle HTML View

function printResult(list, data) {
  const table = tableComponent(list);
  const summary = summaryComponent(data);
  const elements = `
      ${table}
      ${summary}
  `;

  const hasil = document.getElementById("hasil");
  hasil.innerHTML = elements;
}

function tableComponent(list) {
  const elements = list.map(
    (item) => `
    <tr>
        <td>${item.name}</td>
        <td>${item.nilai}</td>
        <td>${item.grade}</td>
        <td>${item.letterGrade}</td>
    </tr>
    `,
  );

  return `
          <div class="table-wrapper">
            <table cellspacing="0">
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Nilai Akhir</th>
                  <th>Grade</th>
                  <th>Keterangan</th>
                </tr>
              </thead>
              <tbody>
                ${elements.join("")}
              </tbody>
            </table>
          </div>`;
}

function summaryComponent(data) {
  const students = data.list.map((item) => item);
  const element = `
      <p>Jumlah Mahasiswa : ${data.count}</p>
      <p>Jumlah Lulus : ${data.passedCount}</p>
      <p>Rata-rata : ${data.average}</p>
      <p>Nilai Tertinggi : ${data.highest}</p>
      <p>Nilai Terendah : ${data.lowest}</p>
      <p>Daftar Siswa : ${students.join(", ")}</p>
  `;

  return element;
}

function summary(list) {
  const count = list.length;
  const studentList = list.map((item) => item.name);
  const passedCount = list.filter((item) => item.letterGrade == "LULUS").length;
  const sortedList = list.sort((a, b) => a.nilai - b.nilai);
  const highest = sortedList[sortedList.length - 1].nilai;
  const lowest = sortedList[0].nilai;
  const average =
    list.reduce((acc, item) => acc + Number(item.nilai), 0) / count;

  return {
    count,
    passedCount,
    highest,
    lowest,
    average: average.toFixed(2),
    list: studentList,
  };
}

// Handle Form

function resetForm() {
  fieldNames.forEach((item) => (document.getElementById(item).value = ""));
}

function getFieldValues() {
  const values = {};
  fieldNames.forEach((item) => {
    values[item] =
      item === "nama"
        ? document.getElementById(item).value
        : Number(document.getElementById(item).value);
  });
  return values;
}
