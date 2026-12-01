const students = [
    {
        name: "Mohan",
        branch: "CSE-AI",
        marks: 85
    },
    {
        name: "Sai",
        branch: "CSE",
        marks: 72
    },
    {
        name: "Tejesh",
        branch: "CSE-AI",
        marks: 91
    },
    {
        name: "Ravi",
        branch: "ECE",
        marks: 78
    },
    {
        name: "Kiran",
        branch: "CSE",
        marks: 88
    }
];

const searchInput = document.getElementById("searchInput");
const branchFilter = document.getElementById("branchFilter");
const studentList = document.getElementById("studentList");
const studentCount = document.getElementById("studentCount");


function displayStudents(data) {

    studentList.innerHTML = "";

    // Update student count
    studentCount.textContent = data.length;

    data.forEach(student => {

        const card = document.createElement("div");

        card.className = "student-card";

        card.innerHTML = `
            <h3>${student.name}</h3>
            <p>Branch: ${student.branch}</p>
            <p>Marks: ${student.marks}</p>
        `;

        studentList.appendChild(card);
    });
}


function filterStudents() {

    const searchText = searchInput.value.toLowerCase();

    const selectedBranch = branchFilter.value;

    const filteredStudents = students.filter(student => {

        const nameMatches =
            student.name.toLowerCase().includes(searchText);

        const branchMatches =
            selectedBranch === "all" ||
            student.branch === selectedBranch;

        return nameMatches && branchMatches;
    });

    displayStudents(filteredStudents);
}


searchInput.addEventListener("input", filterStudents);

branchFilter.addEventListener("change", filterStudents);


// Display all students when page loads
displayStudents(students);