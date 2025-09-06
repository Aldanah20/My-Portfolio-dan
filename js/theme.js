
//theme button

const theme = document.getElementById("theme-toggle")

theme.addEventListener("click", function () {

    document.body.classList.toggle("lite-mode");

    if (document.body.classList.contains("lite-mode")) {
        theme.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
    else {
        theme.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
})

// end theme button

