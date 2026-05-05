fetch("/users")
.then(res => res.json())
.then(data => {
    let container = document.getElementById("employees");

    let html = "";

    data.forEach(emp => {
        html += `
        <div style="border:1px solid black; padding:10px; margin:10px;">
            <img src="${emp.image}" width="100"><br>
            <b>Name:</b> ${emp.name} <br>
            <b>Designation:</b> ${emp.designation} <br>
            <b>Department:</b> ${emp.department} <br>
            <b>Salary:</b> ₹${emp.salary}
        </div>
        `;
    });

    container.innerHTML = html;
    });
