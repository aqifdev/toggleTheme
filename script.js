const switchTheme = document.querySelector("#themeToggle");
const theme = document.querySelector(".theme")
const body = document.querySelector("body")

//

const saved = localStorage.getItem("theme")
console.log(saved)
if(saved=== "white"){
    theme.classList.add("white");
    body.classList.add("whitee")
}


switchTheme.addEventListener("click",function(){
    theme.classList.toggle("white")
    body.classList.toggle("whitee")
    if(body.classList.contains("whitee")){
localStorage.setItem("theme","white")
} else{
    localStorage.setItem("theme","dark")
}

})

// 2. local storage.. 

