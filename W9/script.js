function getWeather() {
    let city = document.getElementById("city").value.toLowerCase();

    let xhr = new XMLHttpRequest();
    xhr.open("GET", "data.json", true);

    xhr.onload = function () {
        
            let data = JSON.parse(xhr.responseText);

            if (data[city]) {
                let w = data[city];

                document.getElementById("result").innerHTML = `
                    <p>🌡 Temp: ${w.temp}°C</p>
                    <p>💧 Humidity: ${w.humidity}%</p>
                    <p>🌤 Condition: ${w.condition}</p>
                `;                            
            } else {
                document.getElementById("result").innerHTML = "City not found";
            }
        
    };

    xhr.send();
}