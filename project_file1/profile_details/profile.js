// ~handling from
let profileDetails=document.getElementById("image")
profileDetails.addEventListener('change',handlingInput)

let inputValue=''

function handlingInput(e){
    inputValue=e.target.value
}

let btn = document.getElementById("Details")
btn.addEventListener('submit', handlingClick)

function handlingClick(e){
    e.preventDefault()
    

    // !create new div element
    let div=document.createElement("div")
    // div.setAttribute('id','profileDetails')
    
    // !create new image element
    let img=document.createElement("img")
    img.setAttribute('src',inputValue)
    img.setAttribute('alt',"Profileimage")


    // !Styling Img
    img.style.width="100px"
    img.style.height="100px"
    img.style.borderRadius='20px'

    // !styling profile
    div.style.width="300px"
    div.style.padding="20px"
    div.style.border="1px solid black"
    div.style.borderRadius="20px"
    
    // !create employee name
    let name=document.getElementsByTagName('input')[0].value

    // !create employee qualification
    let qualification=document.getElementById("qualification").value


    // !create employee designation
    let designation=document.getElementById("designation").value

    // !create employee phone
    let phone=document.getElementById("phone").value
    
    // !create employee email
    let email=document.getElementById("email").value

    // !create employee address
    let address=document.getElementById("address").value

    

    // !append elements
    let employeeName=document.createElement("h2")
    employeeName.textContent=name

    let employeeQualification=document.createElement("h3")
    employeeQualification.textContent=qualification

    let employeeDesignation=document.createElement("h3")
    employeeDesignation.textContent=designation

    let employeePhone=document.createElement("h3")
    employeePhone.textContent=phone

    let employeeEmail=document.createElement("h3")
    employeeEmail.textContent=email

    let employeeAddress=document.createElement("h3")
    employeeAddress.textContent=address



    // !append elements to the profile div
    div.append(employeeName, employeeQualification, employeeDesignation, employeePhone, employeeEmail, employeeAddress, img)
    document.getElementById("profile").append(div)
    
    
}