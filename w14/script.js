fetch("/users")
.then(res => res.json())
.then(data => {
    let list = document.getElementById("list");

    data.forEach(user => {
        list.innerHTML += `
         <li>
           Name: ${user.name} |
           Age: ${user.age} |
           Course: ${user.course}  
         </li>`;
    });
});