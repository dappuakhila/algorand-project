function verifyCertificate() {
    let id = document.getElementById("certificateId").value;
    let result = document.getElementById("result");

    if (id.trim() === "") {
        result.innerHTML = "Please enter Certificate ID";
    } else {
        result.innerHTML = "Demo: Certificate ID " + id +
        " entered successfully!";
    }
}
