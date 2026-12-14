import * as maplibregl from "https://unpkg.com/maplibre-gl@6.22.0/dist/maplibre-gl.mjs";

const startSharing = document.getElementById("start-sharing");
const stopSharing = document.getElementById("stop-sharing");
const userCordinates = [];
let marker = null;

const map = new maplibregl.Map({
  container: "map",
  style: "https://tiles.openfreemap.org/styles/bright",
  center: [79.13, 18.42],
  zoom: 16,
  pitch: 60,
  bearing: -20,
});

map.addControl(new maplibregl.NavigationControl());
function main() {
  navigator.geolocation.watchPosition(
    (position) => {
      userCordinates.push({
        lat: position.coords.latitude,
        lon: position.coords.longitude,
      });
      for (const v of userCordinates) {
        let marker;
        async function fetchCall() {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${v.lat}&lon=${v.lon}&format=json`,
          );
          const data = await res.json();
          console.log(data);

          if (!marker) {
            marker = new maplibregl.Marker({
              color: "#16a34a",
            })
              .setLngLat([data.lon, data.lon])
              .addTo(map);
            marker.setLngLat([data.lon, data.lat]);
          } else {
            // Move existing marker
            marker.setLngLat([data.lon, data.lon]);
          }
          // moves smoothly near location of corordinates
          map.easeTo({
            center: [data.lon, data.lat],
          });
        } // -- async
        fetchCall();
      } //--for loop
    },
    (error) => {
      throw new Error("not found <user> coordinates");
    },
  );
}

startSharing.addEventListener("click", main);
stopSharing.addEventListener("click",  );

// const map = new L.map("map", {
//   center: [data.lat, data.lon],
//   zoom: 25,
// }); // --leaflet
// L.tileLayer(
//   "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
//   {
//     attribution: "Tiles &copy; Esri",
//   },
// ).addTo(map);
// const userIcon = L.divIcon({
//   html: `<div class="user-marker">🫡</div>`,
//   className: "",
//   iconSize: [40, 40],
//   iconAnchor: [20, 20],
// });
// L.marker([Number(data.lat), Number(data.lon)], {
//   icon: userIcon,
// }).addTo(map); //-- leaflet
