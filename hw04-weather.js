//hw04-weather.js- ამინდის აპი

const city = "";
const temp ="20";
const isRaining =false;

//1
if (city === "") {
    console.log("Please choose a city")
} 

//2
else {
    if (temp <0) {
        console.log(`${city}: ${temp}°C, Freezing`);
    } else if (temp <15) {
        console.log(`${city}: ${temp}°C, Cold`);
    } else if (temp <25) {
        console.log(`${city}: ${temp}°C, Nice`);
    } else {
        console.log(`${city}: ${temp}°C, Hot`)
    }
}
//3

if (isRaining === true && temp <0) {
    console.log("Snow is possible")
}

//4
if (city !== ""){
let umbrella = isRaining ===true ? "Take an umbrella" : "No umbrella needed";

console.log(umbrella);
}