let url = "https://catfact.ninja/fact";
let url2="https://dog.ceo/api/breeds/image/random";

// fetch(url)
//     .then((res) => {
//         return res.json();
//     })
//     .then((data) => {
//         console.log("data1 = ", data.fact);
//         return fetch(url);
//     })
//     .then((res) => {
//         return res.json();
//     })
//     .then((data) => {
//         console.log("data2 = ", data.fact);
//     })
//     .catch((err) => {
//         console.log("ERROR - ", err);
//     });

async function getFacts() {
    try {
        // let res = await fetch(url);
        // let data = await res.json();
        // console.log("data3 = ", data.fact);

        let res2=await axios.get(url);
        return res2.data.fact;

    }
    catch(e){
        // console.log("error - ",e);
        return "No fact found.";  
    }
    // console.log("bye");
    
}
// getFacts();

async function getImg(){
    try{
        let res=await axios.get(url2);
        return res.data.message;
    }
    catch{
        return"No image found";
    }
}

let btn=document.querySelector("#b1");
btn.addEventListener("click",async ()=>{
    let fact=await getFacts();
    let p=document.querySelector("#fact");
    p.innerText=fact;
})
let btn2=document.querySelector("#b2");
btn2.addEventListener("click",async() =>{
    let link=await getImg();
    console.log(link);
    let img=document.querySelector("#Img");
    img.setAttribute("src",link);
})

let url3="https://icanhazdadjoke.com/"

async function getJokes(){
    try{
        let config={headers:{Accept:"application/json"}};
        let res=await axios.get(url3,config);
        return res.data.joke;
    }
    catch{
        return "No joke found";
    }
}
let btn3=document.querySelector("#b3");
btn3.addEventListener("click" , async()=>{
    let joke=await getJokes();
    let p=document.querySelector("#joke");
    p.innerText=joke;
})

let url4="http://universities.hipolabs.com/search?name=";

async function getColleges(country){
    try{
        let res=await axios.get(url4+country);
        return res.data;
    }
    catch(e){
        console.log("error : ",e);
        return [];
    }
}
let btn4=document.querySelector("#b4");
btn4.addEventListener("click",async()=>{
    let country=document.querySelector("input").value;
    let colleges=await getColleges(country);
    let list=document.querySelector("#list");
    list.innerText="";
    for(col of colleges){
        let li=document.createElement("li");
        li.innerText=col.name;
        list.appendChild(li);
    }
})


