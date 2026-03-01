
const date = document.querySelector(".date");
const day = document.querySelector(".day");
const month = document.querySelector(".month");
const year = document.querySelector(".year");

function TodaysDate() {
    let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    let months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

    let Today = new Date()
    
    let dt = Today.getDate()
    let dy = Today.getDay()
    let yy = Today.getFullYear()
    let mm = Today.getMonth();

    date.textContent = dt;
    day.textContent = days[dy];
    month.textContent = months[mm];
    year.textContent = yy
}

TodaysDate()