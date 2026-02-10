const links = document.querySelectorAll(".primaryNavigation li a");

links.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault()
        const pageId = event.target.id
        const url = pageId + ".html"



        fetch(url)
            .then(response => response.text())
            .then(html => {
                let inSert = document.querySelector("#display")
                inSert.innerHTML = ""
                inSert.insertAdjacentHTML("beforeend", html)
            })
            .catch(err => console.error(err));

    })

})
