// Search the module table by module name.
function searchModules() {
    let search = document.getElementById("search").value.toLowerCase();
    let rows = document.querySelectorAll("#modules tr");
    let count = 0;

    for (let i = 0; i < rows.length; i++) {
        let name = rows[i].cells[0].textContent.toLowerCase();
        if (name.includes(search)) {
            rows[i].style.display = "";
            count++;
        } else {
            rows[i].style.display = "none";
        }
    }
    document.getElementById("moduleCount").textContent = count + " modules shown";
}

// Show projects that match the selected category.
function filterProjects() {
    let category = document.getElementById("category").value;
    let projects = document.getElementsByClassName("project");
    let count = 0;

    for (let i = 0; i < projects.length; i++) {
        if (category === "all" || projects[i].classList.contains(category)) {
            projects[i].style.display = "";
            count++;
        } else {
            projects[i].style.display = "none";
        }
    }
    document.getElementById("projectCount").textContent = count + " projects shown";
}
