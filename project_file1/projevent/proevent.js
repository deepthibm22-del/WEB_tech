// ~handling from
let inputField =document.getElementById("input")
inputField.addEventListener('change',handlingInput)

let inputValue=''
function handlingInput(e){
    inputValue=e.target.value
}

let btn=document.getElementsByTagName('button')[0]
btn.addEventListener('click',handlingClick)

function handlingClick(e){
    e.preventDefault()
    // console.log(inputValue);   //? we used it to capture url firstly

    // !create new image element
    let img=document.createElement("img")
    img.setAttribute('src',inputValue)
    img.setAttribute('alt',"PandaImage")


    // !Styling Img
    img.style.width="100px"
    img.style.height="100px"
    img.style.borderRadius='20px'

    console.log("hi");
    document.body.append(img)
    
    
}