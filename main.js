function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    let status;

    // Check inputs
    if (user === "" || pass === "") {
        status = "empty";
    } else if (user === "tin" && pass === "4321") {
        status = "success";
    } else {
        status = "invalid";
    }

    // Switch evaluates login status
    switch (status) {
        case "empty":
            document.getElementById("output").innerHTML = "Please fill out all fields.";
            break;

        case "success":
            document.getElementById("output").innerHTML = "Login Successful!";
            
            // ALERT when correct
            alert("Welcome, " + user + "!");
            break;

        case "invalid":
            document.getElementById("output").innerHTML = "Incorrect username and/or password.";
            
            // ALERT when wrong
            alert("Incorrect username and/or password.");
            break;
    }
}