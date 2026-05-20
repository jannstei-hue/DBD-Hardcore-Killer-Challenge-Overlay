function selectRole(role) {

    document.getElementById("selectedRole").innerText =
        "Ausgewählt: " + role;
}

document.getElementById("completeBtn")
.addEventListener("click", function() {

    alert("Challenge abgeschlossen!");
});