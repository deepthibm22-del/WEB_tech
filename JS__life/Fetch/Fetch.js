
// ~api=>Acts a bridge between system servers.
// ~fetch=>fetch is a inbuilt that deals with data like CRUD operation.(it fetches a api link and gives a promise)
// &the methods of fetch and handling fetch method
// !post-->we will not use as per now
// let data=fetch('',{
//     method:'POST'
// })


// ?The default method of fetch is get -->we will be using this only
// ~fetch-->it fetches the link and gives a promise
// !.json-->used to fetch data in readable format.it will give o/p as promise pending.
// let data = fetch('https://api.github.com/users') //api==>go to chrome search "api github username" to get a link
//     // console.log(data);//Promise { <pending> }
//     .then((result) => {
//         // console.log(result);
        
//         return result.json()//it converts data into json format
        
//     })
//     .then((finalData) => {
//          console.log(finalData);//it gives data in readable format

//       })
//     .catch((err) => {
//         console.log(err);

    // })

// handling a fetch by async and await
let data = fetch('https://api.github.com/users') //api
async function Handlingfetch(){
    try{
        let result=await data 
        let final=await result.json()
        console.log(final);  
     }
    
    catch(err){
        console.log(err);
        
     }
}
Handlingfetch()

