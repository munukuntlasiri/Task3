const navbar = document.getElementById("navbar")

const sections = document.querySelectorAll(".section")

const navLinks = document.querySelectorAll(".nav-link")


// navbar style on scroll

window.addEventListener("scroll", function(){

    if(window.scrollY > 50){

        navbar.classList.add("scrolled")

    }else{

        navbar.classList.remove("scrolled")
    }

})


// Intersection Observer

const observer = new IntersectionObserver(function(entries){

    entries.forEach(function(entry){

        if(entry.isIntersecting){

            entry.target.classList.add("show")

            let id = entry.target.getAttribute("id")

            navLinks.forEach(function(link){

                link.classList.remove("active")

                if(link.getAttribute("href") === "#" + id){

                    link.classList.add("active")
                }

            })

        }

    })

},{
    threshold:0.5
})

sections.forEach(function(section){

    observer.observe(section)

})