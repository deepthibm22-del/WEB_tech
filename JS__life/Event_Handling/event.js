//~ event handling
//&
// !inline handling -->
// function handlingClick(){
//     console.log("I am deepthi handling events")
// }


// !2.assigning event property
// let btn=document.getElementById('btn')
// btn.onclick= function print(){
//     console.log("Helo js");   
// }

// !3.ADDeventlistener()-->it accepts 2 things
// &1.eventname,2.Action to be taken
// ?syntax==>btn.addEventListener("eventName",ActionToBeTaken(function())
// let btn=document.getElementById('btn')
// btn.addEventListener("mouseenter",function(){
//     console.log("Mouse Entered");   
// })
// 

// !event object=>by default any event happens it will give event obj(e anyname)which returns pointer obj.it gives obj emans it gives complete details of event
// &onchange event==>
// !e.preventDefault()==>prvents webpage refresh when we handling the form  with click event
// & e.target.value ==>used to capture the data
// 
let btn=document.getElementsByTagName('button')[0]

// !!.one way to handle
// function handlingClick(e) {
//     console.log("hello");
//     console.log(e.target);    
// }

// !Event Object==>pointer onj
btn.addEventListener('click',function(e){
    console.log(e.target.innerText);
    
})
btn.addEventListener('click',handlingClick)

