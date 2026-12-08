// !Windows-->access a global object in the browser.we cannot execute in node environment
// ~this keyword will not work in  node
// console.log(window);

// console.log(this);    //?=>global object."this" is pointing to the global object."this"=>it acts different in functions objects.


// !want to access global obj in node environment -->we have to use global
// console.log(global);



// this (gloabalthis) always points to the global obj
// console.log(globalThis);


// !execute in browser
// console.log(window.innerHeight);
// console.log(window.innerWidth);

// console.log(window.screen);    //~Screen {availWidth: 320, availHeight: 689, width: 320, height: 689, colorDepth: 24, …}

// console.log(window.screen.avalHeight);
// console.log(window.screen.avalWidth);


console.log(window.location);    //~http://127.0.0.1:5500/WEB_LIFE/JS__life/Windows/window.html
console.log(window.location.href);



// ~DOM=>Document object model interacts with html structure .it converts html file into js object(object like structure).DOM is a tree structure. we can access html elements using DOM.


