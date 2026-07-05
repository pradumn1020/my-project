const products = [
{
id:1,
name:"iPhone 15",
price:79999,
image:"https://imgs.search.brave.com/3YpUmAghLYJrFyOWcgYJyizF1miUwXSUvqzI79sZJfw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9mZG4u/Z3NtYXJlbmEuY29t/L2ltZ3Jvb3QvcmV2/aWV3cy8yNS9hcHBs/ZS1pcGhvbmUtMTct/cHJvLW1heC9saWZl/c3R5bGUvLTEwMjR3/Mi9nc21hcmVuYV8w/MjguanBn",
description:"Apple iPhone 15"
},

{
id:2,
name:"Samsung S24",
price:69999,
image:"https://imgs.search.brave.com/OhmMLhsk3qM-JeAr8YRmb-ZeQAHMB2Ttkz34ni83nAo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hbWF0/ZXVycGhvdG9ncmFw/aGVyLmNvbS93cC1j/b250ZW50L3VwbG9h/ZHMvc2l0ZXMvNy8y/MDI0LzAxL3NhbXN1/bmctZ2FsYXh5LXMy/NC11bHRyYS1KVy1B/UC1jYW1lcmFzLWJv/a2VoLUlNR18yMDI0/MDExNV8xNDUzMjMu/anBnP3c9OTAw",
description:"Samsung Galaxy S24"
},

{
id:3,
name:"OnePlus 12",
price:59999,
image:"https://imgs.search.brave.com/UxGy4lDUEkL4Tz7Yr-57xEJ2LcSoASKK40ya7iJr2oU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/bW9zLmNtcy5mdXR1/cmVjZG4ubmV0L2to/eFVHMlZRR0JUWW5U/d29jVmFaZFAuanBn",
description:"OnePlus 12 Flagship"
}
];

let cart=[];

const productsDiv=document.getElementById("products");

products.forEach(product=>{

productsDiv.innerHTML+=`

<div class="card">

<img src="${product.image}">

<h3>${product.name}</h3>

<p>₹${product.price}</p>

<button onclick="viewProduct(${product.id})">

View Product

</button>

</div>

`;

});

function viewProduct(id){

document.getElementById("listing").classList.add("hide");

document.getElementById("productPage").classList.remove("hide");

const product=products.find(p=>p.id===id);

document.getElementById("productDetails").innerHTML=`

<img src="${product.image}">

<h2>${product.name}</h2>

<p>${product.description}</p>

<h3>₹${product.price}</h3>

<button onclick="addToCart(${product.id})">

Add To Cart

</button>

`;

}

function addToCart(id){

const product=products.find(p=>p.id===id);

cart.push(product);

showCart();

}

function showCart(){

document.getElementById("productPage").classList.add("hide");

document.getElementById("cartPage").classList.remove("hide");

let html="";

let total=0;

cart.forEach(item=>{

html+=`

<div class="card">

<img src="${item.image}">

<h3>${item.name}</h3>

<p>₹${item.price}</p>

</div>

`;

total+=item.price;

});

document.getElementById("cartItems").innerHTML=html;

document.getElementById("bill").innerHTML=`

Total Items : ${cart.length} <br>

Total Price : ₹${total}

`;

}

function showListing(){

document.getElementById("listing").classList.remove("hide");

document.getElementById("productPage").classList.add("hide");

document.getElementById("cartPage").classList.add("hide");

}