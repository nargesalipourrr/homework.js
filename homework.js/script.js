document.addEventListener("DOMContentLoaded", function () {

    const correctUsername = "Narges";
    const correctPassword = "6341";

    const form = document.querySelector("form");
    const errorMessage = document.getElementById("error-message");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const username = document.querySelector("input[type='text']").value.trim();
        const password = document.querySelector("input[type='password']").value;

        if (username === correctUsername && password === correctPassword) {
            errorMessage.textContent = ""; 
            window.location.href = "index2.html"; 
        } else {
            errorMessage.textContent = "اطلاعات نادرست است."; 
        }
    });

});

