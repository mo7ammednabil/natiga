const subjects = [
    { name: "اللغة العربية", max: 80 },
    { name: "اللغة الأجنبية الأولى", max: 60 },
    { name: "الكيمياء", max: 60 },
    { name: "الأحياء", max: 60 },
    { name: "الفيزياء", max: 60 }
];

const extraSubjects = [
    { name: "التربية الدينية", max: 25 },
    { name: "التربية الوطنية", max: 25 },
    { name: "اللغة الأجنبية الثانية", max: 40 }
];

const searchBtn = document.getElementById("searchBtn");
const resultSection = document.getElementById("resultSection");
const loadingSection = document.getElementById("loadingSection");

searchBtn.addEventListener("click", showResult);

/* مولد أرقام ثابت لنفس رقم الجلوس */
function seededRandom(seed) {
    let x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
}

function randomMark(max, seed) {

    const min = Math.floor(max * 0.60);
    const high = Math.floor(max * 0.95);

    return Math.floor(
        seededRandom(seed) * (high - min + 1)
    ) + min;
}

function getGrade(score, max) {

    const percent = (score / max) * 100;

    if (percent >= 85) return "ممتاز";
    if (percent >= 75) return "جيد جداً";
    if (percent >= 65) return "جيد";
    if (percent >= 50) return "مقبول";

    return "ضعيف";
}

function showResult() {

    const seatNumber =
        document.getElementById("seatNumber").value.trim();

    if (!seatNumber) {
        alert("من فضلك أدخل رقم الجلوس");
        return;
    }

    resultSection.style.display = "none";
    loadingSection.style.display = "block";

    setTimeout(() => {

        generateResult(seatNumber);

        loadingSection.style.display = "none";
        resultSection.style.display = "block";

        resultSection.scrollIntoView({
            behavior: "smooth"
        });

    }, 1800);
}

function generateResult(seatNumber) {

    document.getElementById("seatDisplay").textContent =
        seatNumber;

    let total = 0;
    let maxTotal = 0;

    let subjectsHTML = "";

    subjects.forEach((subject, index) => {

        const degree = randomMark(
            subject.max,
            Number(seatNumber) + index * 17
        );

        total += degree;
        maxTotal += subject.max;

        subjectsHTML += `
            <tr>
                <td>${subject.name}</td>
                <td>${degree} / ${subject.max}</td>
                <td>${getGrade(degree, subject.max)}</td>
            </tr>
        `;
    });

    document.getElementById("subjectsTable").innerHTML =
        subjectsHTML;

    let extraHTML = "";

    extraSubjects.forEach((subject, index) => {

        const degree = randomMark(
            subject.max,
            Number(seatNumber) + 100 + index * 9
        );

        extraHTML += `
            <tr>
                <td>${subject.name}</td>
                <td>${degree} / ${subject.max}</td>
                <td>${getGrade(degree, subject.max)}</td>
            </tr>
        `;
    });

    document.getElementById("extraSubjectsTable").innerHTML =
        extraHTML;

    const percentage =
        ((total / maxTotal) * 100).toFixed(2);

    document.getElementById("percentage").textContent =
        percentage + "%";

    document.getElementById("totalScore").textContent =
        `${total} / ${maxTotal}`;

    const statusElement =
        document.querySelector(".status");

    statusElement.textContent = "ناجح";
    statusElement.className = "status success";
}

