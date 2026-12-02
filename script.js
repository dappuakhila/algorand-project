function verifyCertificate() {
    let id = document.getElementById("certificateId").value;

    let result = document.getElementById("result");

    if (id.trim() === "") {
        result.innerHTML = "Please enter a Certificate ID.";
    } else {
        result.innerHTML =
            "Demo only: Blockchain verification is not connected yet.";
    }
}
