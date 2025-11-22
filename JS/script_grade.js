function createSubjectInputs() {
    var count = document.getElementById("subjectCount").value;

    document.getElementById("subjectsArea").innerHTML = "";
    document.getElementById("results").innerHTML = "";

    // loop for inputting 1 grade at atime
    for (var i = 1; i <= count; i = i + 1) {
        document.getElementById("subjectsArea").innerHTML +=
            "Subject " + i + " mark: <input id='mark" + i + "'><br>";
    }
}

function calculateResults() {
    var count = document.getElementById("subjectCount").value;
    var total = 0;
    var i = 1;

    // markings are collected
    while (i <= count) {
        var mark = document.getElementById("mark" + i).value;
        total = total + (mark * 1); //force to convert a string value to a number
        i = i + 1;
    }

    var average = 0;

    if (count > 0) {
        average = total / count;
    }

    // if statement for what the final grade in Letter form
    var grade = "";

    if (average >= 70) {
        grade = "A";
    } else if (average >= 60) {
        grade = "B";
    } else if (average >= 50) {
        grade = "C";
    } else if (average >= 40) {
        grade = "D";
    } else if (average > 0) {
        grade = "F";
    }

    var message = "Total marks: " + total + "<br>" +
                  "Average mark: " + average;

    if (grade !== "") {
        message = message + "<br>Your grade: " + grade;
    }

    document.getElementById("results").innerHTML = message;
}