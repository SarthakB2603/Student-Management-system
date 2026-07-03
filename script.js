let editRow = null;
const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const roll = document.getElementById("roll").value;
    const studentClass = document.getElementById("studentClass").value;
    const email = document.getElementById("email").value;

    if (
    name === "" ||
    roll === "" ||
    studentClass === "" ||
    email === ""
) {
    alert("Please fill all the fields.");
    return;
}

    const row = `
        <tr>
            <td>${name}</td>
            <td>${roll}</td>
            <td>${studentClass}</td>
            <td>${email}</td>
            <td>
    <button onclick="editStudent(this)">Edit</button>
    <button onclick="deleteStudent(this)">Delete</button>
</td>

        </tr>
    `;

    if (editRow == null) {

    studentList.innerHTML += row;

} else {

    editRow.cells[0].innerText = name;
    editRow.cells[1].innerText = roll;
    editRow.cells[2].innerText = studentClass;
    editRow.cells[3].innerText = email;

    editRow = null;
}

form.reset();
document.querySelector("button[type='submit']").innerText = "Add Student";
});
function deleteStudent(button) {

    const row = button.parentElement.parentElement;

    row.remove();

    editRow = null;
    form.reset();
    document.querySelector("button[type='submit']").innerText = "Add Student";
}
function editStudent(button) {

    editRow = button.parentElement.parentElement;

    document.getElementById("name").value = editRow.cells[0].innerText;
    document.getElementById("roll").value = editRow.cells[1].innerText;
    document.getElementById("studentClass").value = editRow.cells[2].innerText;
    document.getElementById("email").value = editRow.cells[3].innerText;

    document.querySelector("button[type='submit']").innerText = "Update Student";

}
function searchStudent(){

    let input = document.getElementById("search").value.toLowerCase();

    let rows = document.querySelectorAll("#studentList tr");

    rows.forEach(function(row){

        let text = row.innerText.toLowerCase();

        if(text.includes(input)){
            row.style.display = "";
        }else{
            row.style.display = "none";
        }

    });

}