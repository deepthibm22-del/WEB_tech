// ~DOM=>Document object model interacts with html structure .it converts or reprents html file into js object(object like structure). we can access html elements using DOM.

// console.log(document);    //?it gives entry point(access) to the html file. documnet vry important to access html elements using DOM.
// console.log(window.document);
// console.log(window)


// ~DOM MANUPULATION=>

// !selecting the HTML elements
// ~ selecting the HTML elements using DOM=>we can select html elements using DOM methods like getElementById.

// &1. getElementById()=>it selects the html element using id attribute of the html element.

// let heading= document.getElementById('head1')
// console.log(heading);


// &2.getElementsByClassName()=>it selects the html element using class attribute of the html element.
// let heeading=document.getElementsByClassName('head')
// console.log(heeading);
// console.log(heeading[0]);  //?it will give first matched html element using class name. if we not specify index number it will give html collection.


// &3.getElementsByTagName()=>it selects the html element using tag name of the html element.it returns html collection
// let heading=document.getElementsByTagName('h1')
// console.log(heading);

// &4.querySelector()=>it selects/targets first matched html element.ex: id ,classname
// let head=document.querySelector('#head1')  //?it selects first matched html element using id
// console.log(head);



// &5.querySelectorAll()=>it selects/targets all matched html element.ex: id ,classname
// let head1=document.querySelectorAll('.head')  //?it selects all matched html element using class name
// console.log(head1);


// !2.modifying the HTML elements using DOM=>we can modify html elements using DOM methods like innerHTML.
// ~1.innerHTML=>get the elements inside the html.it will understand html tags OR SET html content
// let section=document.getElementsByTagName('section')[0]   //&it selects first matched html element using tag name.if we not specify index number it will give html collection.
// console.log(section)   //?it will give html collection

// console.log(section.innerHTML);  //?important 

// section.innerHTML='<h2>hello from js</h2>'  //?it will set html content inside the section tag. it will replace the existing content of section tag.


