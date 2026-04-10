function toRadians(value) {
  return (value * Math.PI) / 180;
}

function calculateDistance(userLatitude, userLongitude, schoolLatitude, schoolLongitude) {
  const earthRadius= 6371;
  const latitudeDifference = toRadians(schoolLatitude - userLatitude);
  const longitudeDifference = toRadians(schoolLongitude - userLongitude);

  const a =
    Math.sin(latitudeDifference / 2) * Math.sin(latitudeDifference / 2) +
    Math.cos(toRadians(userLatitude)) *
      Math.cos(toRadians(schoolLatitude)) *
      Math.sin(longitudeDifference / 2) *
      Math.sin(longitudeDifference / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadius * c;
}

module.exports = {
  calculateDistance,
};