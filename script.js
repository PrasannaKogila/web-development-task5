// PRODUCT LIST

let products = [

{
name:"Men T-Shirt",
category:"dress",
gender:"men",
price:799,
rating:4.5,
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80"
},

{
name:"Women Dress",
category:"dress",
gender:"women",
price:1299,
rating:4.7,
image:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=400&q=80"
},

{
name:"Kids Jacket",
category:"dress",
gender:"kids",
price:999,
rating:4.4,
image:"https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=400&q=80"
},

{
name:"Men Hoodie",
category:"dress",
gender:"men",
price:1499,
rating:4.6,
image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=400&q=80"
},

{
name:"Women Top",
category:"dress",
gender:"women",
price:899,
rating:4.3,
image:"https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=400&q=80"
},

{
name:"Laptop",
category:"electronics",
gender:"unisex",
price:50000,
rating:4.8,
image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80"
},

{
name:"Headphones",
category:"electronics",
gender:"unisex",
price:2000,
rating:4.6,
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80"
},

{
name:"Smartphone",
category:"electronics",
gender:"unisex",
price:30000,
rating:4.7,
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=80"
},

{
name:"Smart Watch",
category:"electronics",
gender:"unisex",
price:7000,
rating:4.5,
image:"https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=400&q=80"
},

{
name:"Lipstick",
category:"beauty",
gender:"women",
price:499,
rating:4.5,
image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=400&q=80"
},

{
name:"Perfume",
category:"beauty",
gender:"unisex",
price:1500,
rating:4.6,
image:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=400&q=80"
},

{
name:"Face Cream",
category:"beauty",
gender:"women",
price:799,
rating:4.4,
image:"https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=400&q=80"
},

{
name:"Makeup Kit",
category:"beauty",
gender:"women",
price:2499,
rating:4.7,
image:"https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=400&q=80"
},

{
name:"Sneakers",
category:"footwear",
gender:"men",
price:2499,
rating:4.7,
image:"https://images.unsplash.com/photo-1528701800489-20be3c0d6d3e?auto=format&fit=crop&w=400&q=80"
},

{
name:"Running Shoes",
category:"footwear",
gender:"men",
price:2999,
rating:4.6,
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80"
},

{
name:"Women Heels",
category:"footwear",
gender:"women",
price:1999,
rating:4.5,
image:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=400&q=80"
},

{
name:"Sandals",
category:"footwear",
gender:"women",
price:1499,
rating:4.3,
image:"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=400&q=80"
},

{
name:"Necklace",
category:"jewellery",
gender:"women",
price:2999,
rating:4.6,
image:"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=400&q=80"
},

{
name:"Gold Ring",
category:"jewellery",
gender:"women",
price:4999,
rating:4.8,
image:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=400&q=80"
},

{
name:"Bracelet",
category:"jewellery",
gender:"women",
price:1999,
rating:4.5,
image:"https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=400&q=80"
}

];



let cart = [];



// DISPLAY PRODUCTS

function displayProducts(list){

let container = document.getElementById("productList");

container.innerHTML="";

list.forEach((p,i)=>{

container.innerHTML += `

<div class="product-card">

<img src="${p.image}">

<h4>${p.name}</h4>

<p>⭐ ${p.rating}</p>

<p>₹ ${p.price}</p>

<button onclick="addToCart(${i})">Add to Cart</button>

</div>

`

})

}

displayProducts(products);



// SEARCH + FILTERS

document.getElementById("search").addEventListener("input",filterProducts);
document.getElementById("categoryFilter").addEventListener("change",filterProducts);
document.getElementById("genderFilter").addEventListener("change",filterProducts);
document.getElementById("sort").addEventListener("change",filterProducts);



function filterProducts(){

let category=document.getElementById("categoryFilter").value;
let gender=document.getElementById("genderFilter").value;
let sort=document.getElementById("sort").value;
let search=document.getElementById("search").value.toLowerCase();


let filtered = products.filter(p=>{

return (category==="all" || p.category===category) &&
(gender==="all" || p.gender===gender) &&
p.name.toLowerCase().includes(search);

});


if(sort==="low") filtered.sort((a,b)=>a.price-b.price);

if(sort==="high") filtered.sort((a,b)=>b.price-a.price);

if(sort==="rating") filtered.sort((a,b)=>b.rating-a.rating);


displayProducts(filtered);

}



// CART FUNCTIONS

function addToCart(index){

let product = products[index];

let existing = cart.find(item=>item.name===product.name);

if(existing){

existing.qty++;

}else{

cart.push({...product,qty:1});

}

document.getElementById("cart-count").innerText = cart.length;

updateCart();

}



function openCart(){

document.getElementById("cartPopup").style.display="flex";

updateCart();

}



function closeCart(){

document.getElementById("cartPopup").style.display="none";

}



function updateCart(){

let container=document.getElementById("cartItems");

container.innerHTML="";

let total=0;


cart.forEach((item,i)=>{

total += item.price * item.qty;

container.innerHTML += `

<div class="cart-item">

<img src="${item.image}">

<div>

<p>${item.name}</p>

<p>₹${item.price}</p>

</div>

<div>

<button class="qty-btn" onclick="changeQty(${i},-1)">-</button>

${item.qty}

<button class="qty-btn" onclick="changeQty(${i},1)">+</button>

</div>

<button class="remove-btn" onclick="removeItem(${i})">Remove</button>

</div>

`

})

document.getElementById("totalPrice").innerText = total;

}



function changeQty(index,value){

cart[index].qty += value;

if(cart[index].qty<=0){

cart.splice(index,1);

}

updateCart();

}



function removeItem(index){

cart.splice(index,1);

document.getElementById("cart-count").innerText = cart.length;

updateCart();

}