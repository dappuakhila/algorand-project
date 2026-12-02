function verifyCertificate() {
    let id = document.getElementById("certificateId").value.trim();
    let result = document.getElementById("result");

    if (id === "") {
        result.innerHTML = "Please enter a Certificate ID.";
    }
    else if (id === "CERT123") {
        result.innerHTML = "Certificate is Valid!";
    }
    else {
        result.innerHTML = "Certificate Not Found!";
    }
}
