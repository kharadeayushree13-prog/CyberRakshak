console.log("Welcome to CyberRakshak!");

alert("Welcome to CyberRakshak! Stay Safe Online.");

function checkQuiz() {
    let score = 0;

    if (document.querySelector('input[name="q1"]:checked')?.value === "b") score++;
    if (document.querySelector('input[name="q2"]:checked')?.value === "c") score++;
    if (document.querySelector('input[name="q3"]:checked')?.value === "a") score++;
    if (document.querySelector('input[name="q4"]:checked')?.value === "b") score++;
    if (document.querySelector('input[name="q5"]:checked')?.value === "c") score++;

    document.getElementById("result").innerHTML =
        "Your score: " + score + " / 5";
}