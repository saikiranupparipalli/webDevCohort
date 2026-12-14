const button = document.getElementById("getLocation");
const input = document.getElementById("input");
let value = "";

input.addEventListener("change", (e) => {
  value = e.target.value;
});
console.log(value);

async function main() {
  const fetchData = await fetch(
    `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(value)}&format=jsonv2`,
  );
  
   const data = await fetchData.json()
   data.map((d)=>{
    console.log(d.lat)
   })
 
}

button.addEventListener("click", main)