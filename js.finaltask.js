let api = ("https://fakestoreapi.com/products/")
fetch(api).then((data)=>{
    console.log(data)
    return data.json()
})
.then((jsdata)=>{
  jsdata.forEach((c,i,t)=>{
    console.log(c);
    
       let apicard= document.querySelector(".apicard")
       
       let api = document.createElement("div")
       api.innerHTML =`<h1>${c.title.slice(0,20)}...</h1><h2>${c.category}</h2><img src=${c.image}><p>${c.description.slice(0,40)}...</p><button>${c.price}</button>`
        apicard.append(api)
       console.log(api);
       
      
       
  })


  // task 2 - show only 5 products


   let slice = jsdata.slice(0,5)
       console.log(slice);
       

       // task 3 - price filter


        let pricefilter = jsdata.filter((c,i,t)=>{
           return c.price > 50
       })
       console.log(pricefilter)
       

       // task 4 - category filter
       

       let categoryfilter = jsdata.filter((c,i,t)=>{
        return c.category === "men's clothing"
        })
         console.log(categoryfilter);
          

         // task 5 - product count

         let length = jsdata.length
         console.log(length);

         // task 6 - search product 
         
         let button = document.querySelector(".search")
         let input = document.querySelector("input")
         console.log(input);
         button.addEventListener("click",()=>{
            let inputval = input.value.toLowerCase()
         let filter = jsdata.filter((c,i,t)=>{
                 return c.title.toLowerCase().includes(inputval)
         })
            
       let apicard = document.querySelector(".apicard");

    apicard.innerHTML = "";

    filter.forEach((c) => {

        let api = document.createElement("div");

        api.innerHTML = `
            <h1>${c.title.slice(0,20)}...</h1>
            <h2>${c.category}</h2>
            <img src="${c.image}" width="300">
            <p>${c.description.slice(0,40)}...</p>
            <button>${c.price}</button>
        `

        apicard.append(api);
    });
    input.value=""
}); 
       
      
       
  
         
  
         
         // task 7 - sort products by price 




         let high = document.querySelector(".high")
high.addEventListener("click",()=>
    {
        let sort1 = jsdata.sort((a,b)=>{
    return a.price - b.price
  })
let apicard = document.querySelector(".apicard");

    apicard.innerHTML = "";

    sort1.forEach((c) => {

        let api = document.createElement("div");

        api.innerHTML = `
            <h1>${c.title.slice(0,20)}...</h1>
            <h2>${c.category}</h2>
            <img src="${c.image}" width="300">
            <p>${c.description.slice(0,40)}...</p>
            <button>${c.price}</button>
        `

        apicard.append(api);
    });
}); 
  
  
  
  let low = document.querySelector(".low")
low.addEventListener("click",()=>
    {
        let sort2 = jsdata.sort((a,b)=>{
    return b.price - a.price
  })
let apicard = document.querySelector(".apicard");

    apicard.innerHTML = "";

    sort2.forEach((c) => {

        let api = document.createElement("div");

        api.innerHTML = `
            <h1>${c.title.slice(0,20)}...</h1>
            <h2>${c.category}</h2>
            <img src="${c.image}" width="300">
            <p>${c.description.slice(0,40)}...</p>
            <button>${c.price}</button>
        `

        apicard.append(api);
    });
}); 
  
let all = document.querySelector(".all")
all.addEventListener("click",()=>{
    let all = jsdata.filter((c,i,t)=>{
     return c.category 
       })
    let apicard = document.querySelector(".apicard");

    apicard.innerHTML = "";

    all.forEach((c) => {

        let api = document.createElement("div");

        api.innerHTML = `
            <h1>${c.title.slice(0,20)}...</h1>
            <h2>${c.category}</h2>
            <img src="${c.image}" width="300">
            <p>${c.description.slice(0,40)}...</p>
            <button>${c.price}</button>
        `

        apicard.append(api);
    });
}); 



let men = document.querySelector(".men")
men.addEventListener("click",()=>{
   let menfilter = jsdata.filter((c,i,t)=>{
     return c.category === "men's clothing"
       })
    let apicard = document.querySelector(".apicard");

    apicard.innerHTML = "";

    menfilter.forEach((c) => {

        let api = document.createElement("div");

        api.innerHTML = `
            <h1>${c.title.slice(0,20)}...</h1>
            <h2>${c.category}</h2>
            <img src="${c.image}" width="300">
            <p>${c.description.slice(0,40)}...</p>
            <button>${c.price}</button>
        `

        apicard.append(api);
    });
}); 



let women = document.querySelector(".women")
women.addEventListener("click",()=>{
   let womenfilter = jsdata.filter((c,i,t)=>{
     return c.category === "women's clothing"
       })
       let apicard = document.querySelector(".apicard");

    apicard.innerHTML = "";

    womenfilter.forEach((c) => {

        let api = document.createElement("div");

        api.innerHTML = `
            <h1>${c.title.slice(0,20)}...</h1>
            <h2>${c.category}</h2>
            <img src="${c.image}" width="300">
            <p>${c.description.slice(0,40)}...</p>
            <button>${c.price}</button>
        `

        apicard.append(api);
    });
}); 
       


let jewel = document.querySelector(".jewel")
jewel.addEventListener("click",()=>{
   let jewelfilter = jsdata.filter((c,i,t)=>{
     return c.category === "jewelery"
       })
      let apicard = document.querySelector(".apicard");

    apicard.innerHTML = "";

    jewelfilter.forEach((c) => {

        let api = document.createElement("div");

        api.innerHTML = `
            <h1>${c.title.slice(0,20)}...</h1>
            <h2>${c.category}</h2>
            <img src="${c.image}" width="300">
            <p>${c.description.slice(0,40)}...</p>
            <button>${c.price}</button>
        `;

        apicard.append(api);
    });
}); 
       



let elect = document.querySelector(".elect")
elect.addEventListener("click",()=>{
   let electfilter = jsdata.filter((c,i,t)=>{
     return c.category === "electronics"
       })
      let apicard = document.querySelector(".apicard");

    apicard.innerHTML = "";

    electfilter.forEach((c) => {

        let api = document.createElement("div");

        api.innerHTML = `
            <h1>${c.title.slice(0,20)}...</h1>
            <h2>${c.category}</h2>
            <img src="${c.image}" width="300">
            <p>${c.description.slice(0,40)}...</p>
            <button>${c.price}</button>
        `;

        apicard.append(api);
    });
}); 
       

  })