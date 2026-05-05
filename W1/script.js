const products=[
    {name:"Headphones", price:7999, desc:"Noise cancelling", img:"img2.png"},
    {name:"Smartwatch", price:12999, desc:"Fitness tracking", img:"img2.png"},
    {name:"Mouse", price:2499, desc:"Gaming mouse", img:"img2.png"},
    {name:"Laptop Stand", price:1999, desc:"Adjustable stand", img:"img2.png"},
    {name:"Keyboard", price:3499, desc:"Mechanical keyboard", img:"img2.png"},
    {name:"Speaker", price:4999, desc:"Bluetooth speaker", img:"https://via.placeholder.com/60"},
    {name:"Monitor", price:15999, desc:"Full HD monitor", img:"https://via.placeholder.com/60"},
    {name:"Tablet", price:21999, desc:"Android tablet", img:"https://via.placeholder.com/60"},
    {name:"Phone", price:29999, desc:"Smartphone", img:"https://via.placeholder.com/60"},
    {name:"Camera", price:45999, desc:"DSLR camera", img:"https://via.placeholder.com/60"},
    {name:"Printer", price:8999, desc:"Laser printer", img:"https://via.placeholder.com/60"}
]

let curpg = 1;
let rspage = 5;

function displayProducts(){
    const table = document.getElementById("product_table");
    table.innerHTML = "";

    let start = (curpg-1)*rspage;
    let end = start + rspage;

    let pagedata = products.slice(start,end);

    pagedata.forEach(p=>{
    
         let row = `<tr>
         <td><img src ="${p.img}"></td>
         <td>${p.name}</td>
         <td>${p.price}</td>
         <td>${p.desc}</td>
         </tr>`;
         table.innerHTML += row;
    });

    document.getElementById("pageinfo").innerText=
    `Page ${curpg} of ${Math.ceil(products.length/rspage)}`

}

function nextpage(){
    if(curpg<Math.ceil(products.length/rspage)){
        curpg++;
        displayProducts();
    }
}
function prevpage(){
    if(curpg>1){
        curpg--;
        displayProducts();
    }
}


displayProducts();