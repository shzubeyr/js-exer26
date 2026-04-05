
// Blocking
// function fetchblocking(){
//     alert("fetching blocking data");
//      return {id: 1, name: "Zubeyr"}
// }
// console.log("starting to blocking data");
// let user = fetchblocking();
// console.log("Block user", user);
// console.log("Blocking is Completed");


// Non-Blcoking

function fetchNonBlocking(callback){
    setTimeout(()=>{
        let userData = {id: 1, name: "Sharmake Zubeyr"};
        callback(userData);
    },2000);
}



console.log("Non-Blocking is started!");

fetchNonBlocking(function(message){
    console.log(message);  
})
console.log("NonBlocking is completed");
