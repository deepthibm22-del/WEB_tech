let input = document.getElementById('input')

let ApplyBtn = document.getElementById('btn2')

let body = document.getElementsByTagName('body')[0]

let RandomBtn = document.getElementsByTagName('button')[0]

// handling event on btn
ApplyBtn.addEventListener("click", function (e) {
    console.log("hii");

    e.preventDefault()
    let value = input.value

    value = value === "white" || "green" 
    body.style.backgroundColor = value
    input.value = ""

})

// !handling event on random color btn
RandomBtn.addEventListener("click", function (e) {
    e.preventDefault()
    
    let r = Math.floor(Math.random() * 256)
    let g = Math.floor(Math.random() * 256)
    let b = Math.floor(Math.random() * 256)
    let random = `rgb(${r},${g},${b})`
    document.body.style.backgroundColor = random



})


