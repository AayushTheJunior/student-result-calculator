function calculateResult() {

    let name = document.getElementById("name").value;
    let m1 = document.getElementById("sub1").value;
    let m2 = document.getElementById("sub2").value;
    let m3 = document.getElementById("sub3").value;

    let resultBox = document.getElementById("result");


    // Empty Validation

    if (name == "" || m1 == "" || m2 == "" || m3 == "") {
        resultBox.style.color = "red";
        resultBox.innerHTML = "⚠ Please fill all fields";
        return;
    }


    // Convert to numbers

    m1 = Number(m1);
    m2 = Number(m2);
    m3 = Number(m3);


    // Marks Validation

    if (m1 < 0 || m1 > 100 || m2 < 0 || m2 > 100 || m3 < 0 || m3 > 100) {
        resultBox.style.color = "red";
        resultBox.innerHTML = "⚠ Marks must be between 0 and 100";
        return;
    }


    // Array

    let marks = [m1, m2, m3];


    // Total

    let total = m1 + m2 + m3;


    // Percentage

    let percentage = total / 3;


    // Grade

    let grade;

    if (percentage >= 90)
        grade = "A+";

    else if (percentage >= 75)
        grade = "A";

    else if (percentage >= 60)
        grade = "B";

    else if (percentage >= 50)
        grade = "C";

    else
        grade = "F";


    // Pass Fail

    let status;

    if (percentage >= 40)
        status = "Pass";

    else
        status = "Fail";


    // Object

    let student = {

        name: name,
        marks: marks,
        total: total,
        percentage: percentage.toFixed(2),
        grade: grade,
        status: status

    };


    // Green Result

    resultBox.style.color = "green";

    resultBox.innerHTML =

        "Name: " + student.name + "<br>" +
        "Total Marks: " + student.total + "<br>" +
        "Percentage: " + student.percentage + "%<br>" +
        "Grade: " + student.grade + "<br>" +
        "Status: " + student.status;

}



function resetForm() {

    document.getElementById("name").value = "";
    document.getElementById("sub1").value = "";
    document.getElementById("sub2").value = "";
    document.getElementById("sub3").value = "";
    document.getElementById("result").innerHTML = "";

}