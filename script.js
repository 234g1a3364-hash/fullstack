console.log("=== Hour 1: JSON Basics===")

let book={
    name:["name1","name2","name3"],
    title:["title1","title2","title3"],
    auther:["suji","anu","deva"],
    cost:[100,200,300]
};
 let jsonString=JSON.stringify(book);
 console.log("JSON String:",jsonString);
  
 let parsedobj=JSON.parse(jsonString);
 console.log("parsed object:",parsedobj);



 console.log("Book Titles",book);

 



   console.log("Hour2: loop in js");

fetch("https://jsonplaceholder.typicode.com/posts?_limit=10")
  .then(response => response.json())
  .then(data => console.log("Fetched data:", data))
  .catch (error => console.error("Error:", error));


fetch("https://jsonplaceholder.typicode.com/users")
   .then(res => res.json())
   .then(users=>{
       let output ="<h>user List</h3><ul>";
       users.forEach(user=> {
        output +=`<li>${user.name} (${user.email}</li>`;
    });
    output+= "</ul>";
    document.body.innerHTML+=output;        
    })
   
//wether app//
// Predefined city → coordinates
const cityCoords = {
    "bangalore": { lat: 12.97, lon: 77.59 },
    "delhi": { lat: 28.61, lon: 77.20 },
    "mumbai": { lat: 19.07, lon: 72.87 },
    "london": { lat: 51.51, lon: -0.13 },
    "new york": { lat: 40.71, lon: -74.01 }
  };
  
  
  // Event Listener for button
  document.getElementById("fetchBtn").addEventListener("click", () => {
    let city = document.getElementById("cityInput").value.toLowerCase();
  
      if (!cityCoords[city]) {
      document.getElementById("weather").innerHTML = "⚠️ City not in list!";
      return;
    }
  
    let coords = cityCoords[city];
    let url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`;
  
    // AJAX Fetch
    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (data.current_weather) {
          document.getElementById("weather").innerHTML = `
            <h3>Weather in ${city}</h3>
            <p>🌡 Temp: ${data.current_weather.temperature}°C</p>
            <p>💨 Wind: ${data.current_weather.windspeed} km/h</p>
            <p>⏱ Time: ${data.current_weather.time}</p>
          `;
        } else {
          document.getElementById("weather").innerHTML = "⚠️ No data available.";
        }
      })
      .catch(error => {
        console.error(error);
        document.getElementById("weather").innerHTML = "⚠️ Error fetching weather.";
      });
  });// Predefined city → coordinates
const cityCoords = {
  "bangalore": { lat: 12.97, lon: 77.59 },
  "delhi": { lat: 28.61, lon: 77.20 },
  "mumbai": { lat: 19.07, lon: 72.87 },
  "london": { lat: 51.51, lon: -0.13 },
  "new york": { lat: 40.71, lon: -74.01 }
};


// Event Listener for button
document.getElementById("fetchBtn").addEventListener("click", () => {
  let city = document.getElementById("cityInput").value.toLowerCase();

    if (!cityCoords[city]) {
    document.getElementById("weatherResult").innerHTML = "⚠️ City not in list!";
    return;
  }

  let coords = cityCoords[city];
  let url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`;

  // AJAX Fetch
  fetch(url)
    .then(res => res.json())
    .then(data => {
      if (data.current_weather) {
        document.getElementById("weatherResult").innerHTML = `
          <h3>Weather in ${city}</h3>
          <p>🌡 Temp: ${data.current_weather.temperature}°C</p>
          <p>💨 Wind: ${data.current_weather.windspeed} km/h</p>
          <p>⏱ Time: ${data.current_weather.time}</p>
        `;
      } else {
        document.getElementById("weatherResult").innerHTML = "⚠️ No data available.";
      }
    })
    .catch(error => {
      console.error(error);
      document.getElementById("weatherResult").innerHTML = "⚠️ Error fetching weather.";
    });
});

     