
// ~handling from

// let profileDetails = document.getElementById("image")
// profileDetails.addEventListener('change', handlingInput)

// let inputValue = ''

// function handlingInput(e) {
//     inputValue = e.target.value
// }

let btn = document.getElementById("Details")
btn.addEventListener('submit', handlingClick)

function handlingClick(e) {
    e.preventDefault()

    // !create new div element

    let div = document.createElement("div")

    // !create new image element
    let inputValue = document.getElementById("image").value
    let img = document.createElement("img")
    img.setAttribute('src', inputValue)


    // !Styling Img

    img.style.width = "120px"
    img.style.height = "120px"
    img.style.borderRadius = '50%'
    img.style.backgroundSize = "cover"
    img.style.display = "block"
    img.style.margin = "auto"
    img.style.marginBottom = "18px"

    // !styling profile

    div.style.width = "300px"
    div.style.padding = "20px"
    div.style.border = "1px solid black"
    div.style.borderRadius = "20px"

    // !create employee name

    let name = document.getElementById("name").value

    // !create employee qualification

    let qualification = document.getElementById("qualification").value

    // !create employee designation

    let designation = document.getElementById("designation").value

    // !create employee phone

    let phone = document.getElementById("phone").value

    // !create employee email

    let email = document.getElementById("email").value

    // !create employee address

    let address = document.getElementById("address").value

    // !append elements

    let employeeName = document.createElement("h2")
    employeeName.textContent = "Name: " + name

    let employeeQualification = document.createElement("h3")
    employeeQualification.textContent = "Qualification: " + qualification

    let employeeDesignation = document.createElement("h3")
    employeeDesignation.textContent = "Designation: " + designation

    let employeePhone = document.createElement("h3")
    employeePhone.textContent = "Phone: " + phone

    let employeeEmail = document.createElement("h3")
    employeeEmail.textContent = "Email: " + email

    let employeeAddress = document.createElement("h3")
    employeeAddress.textContent = "Address: " + address

    // !append elements to the profile div

    div.append(img, employeeName, employeeQualification, employeeDesignation, employeePhone, employeeEmail, employeeAddress)

    // !display profile

    let profile = document.getElementById("profile")
    profile.innerHTML = ""
    profile.append(div)

}
