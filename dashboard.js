function initMap() {
  // Default city location
  const cityCenter = { lat: 12.9716, lng: 77.5946 }; // Example: Bangalore
  const map = new google.maps.Map(document.getElementById("map"), {
    zoom: 13,
    center: cityCenter,
  });

  // Example markers for nearby issues
  const issues = [
    { position: { lat: 12.9721, lng: 77.5936 }, title: "Pothole on Main St" },
    { position: { lat: 12.9750, lng: 77.5990 }, title: "Streetlight Outage" }
  ];

  issues.forEach(issue => {
    const marker = new google.maps.Marker({
      position: issue.position,
      map: map,
      title: issue.title
    });
    
    const infoWindow = new google.maps.InfoWindow({
      content: `<strong>${issue.title}</strong>`
    });

    marker.addListener('click', () => {
      infoWindow.open(map, marker);
    });
  });

  // Optional: Use user's current location
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const userLocation = {
        lat: position.coords.latitude,
        lng: position.coords.longitude
      };
      map.setCenter(userLocation);

      new google.maps.Marker({
        position: userLocation,
        map: map,
        title: "Your Location",
        icon: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
      });
    });
  }
}
