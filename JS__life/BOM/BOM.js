// ~objects 
// !1.window.alert() method is used to display an alert box with a specified message and an OK button.
// window.alert("Logged in successfully!");
// alert("Welcome to the BOM application!");//without window object


// !2.window.confirm() method is used to display a dialog box with a specified message, along with OK and Cancel buttons.
// var userResponse = window.confirm("Are you sure ?");
// log(userResponse); // returns true if OK is clicked, false if Cancel is clicked

// !3.window.prompt() method is used to display a dialog box that prompts the user for input.
// let data=window.prompt("Enter your age:")
// console.log(data);

// !4.window.open() method is used to open a new browser window or tab with a specified URL.
// !5.window.close()it closes the current tab
// function handleClick() {
 //  window.open("https://www.instagram.com",
 //   "_blank", 
 //  "width=800,height=600");

// window.close()
// }

// !location object
// console.log(location.href); // returns the current URL of the page
// console.log(location.hostname); // returns the domain name of the web host
// console.log(location.pathname);
// console.log(location.host)
// console.log(location.port); // 

// ~output
// http://127.0.0.1:5500/WEB_LIFE/JS__life/BOM/BOM.html
// BOM.js:27 127.0.0.1
// BOM.js:28 /WEB_LIFE/JS__life/BOM/BOM.html
// BOM.js:29 127.0.0.1:5500
// BOM.js:30 5500

// location.assign("https://www.google.com") //it will diractly open the window
 // !reload
// function handlereload(){
//     location.reload()
// }

// !History object
// function handleClick() {
//     console.log("hii");
//     history.go(0)
// }

// !storage object
// ~session storage
// let email='deepthibm22@gmail.com'
// let password="sdfghj232"
// localStorage.setItem(email,password)//~key-value pairs
// let gettingDatafromBrowser=localStorage.getItem('deepthibm22@gmail.com')
// console.log(localStorage.key);
// console.log(gettingDatafromBrowser);
// localStorage.clear() //to clear the storage

let email='deepthibm22@gmail.com'
let password="sdfghj232"
sessionStorage.setItem(email,password)//~key-value pairs
let gettingDatafromBrowser=sessionStorage.getItem('deepthibm22@gmail.com')
console.log(gettingDatafromBrowser);
    
