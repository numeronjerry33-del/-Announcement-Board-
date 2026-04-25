function postMessage() {
    let msg = document.getElementById("message").value;

    document.getElementById("output").innerText = msg;

    document.getElementById("message").value = "";
}