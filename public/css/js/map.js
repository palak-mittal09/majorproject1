
//      mapboxgl.accessToken = mapToken;

//      const map = new mapboxgl.Map({
//      container: 'map', // container ID
//      style: 'mapbox://styles/mapbox/streets-v12', // style URL
//      center: [new mapboxgl.Marker().setLngLat(77.209,28.6139).addTo(map)],// starting position [lng, lat]
//      zoom: 9 // starting zoom
//   });


//   const marker = new mapboxgl.Marker()
//   .setLngLat(coordinates) //listing.geometry.coordinates
//   .addTo(map);

mapboxgl.accessToken = mapToken;

// Create the map
const map = new mapboxgl.Map({
  container: 'map', // ID of the container element in your HTML
  style: 'mapbox://styles/mapbox/streets-v12', // Map style
  center: listing.geometry.coordinates, // [longitude, latitude]
  zoom: 9 // Starting zoom level
});

// Add navigation controls (zoom in/out)
map.addControl(new mapboxgl.NavigationControl());

// Add a marker on the map
const marker = new mapboxgl.Marker({ color: 'red' })
  .setLngLat(listing.geometry.coordinates) // Example: [77.209, 28.6139]
  .addTo(map);

// Optional: Add a popup for the marker
const popup = new mapboxgl.Popup({ offset: 25 })
  .setHTML(`
    <h4>${listing.title}</h4>
    <p>Exact location will be provided after booking</p>
  `);

marker.setPopup(popup);
