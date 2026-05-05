// fetch data from server
fetch("/users")
.then(res => res.json())   // FIX: added ()
.then(data => {

    let list = document.getElementById("products");

    let html = "";

    // loop through products
    data.forEach(product => {
        html += `
        <li>
            Name: ${product.name} |
            Price: ₹${product.price} <br>
            <img src="${product.image}" width="80">
        </li>
        <br>`;
    });

    // display all at once
    list.innerHTML = html;

})
.catch(err => console.log(err));