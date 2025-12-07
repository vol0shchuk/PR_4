let watchId = null;

// 🔹 Координати коледжу (ПРИКЛАД — можеш змінити)
let collegeLat = 50.4501;
let collegeLon = 30.5234;

// 🔹 Leaflet карта
let map = L.map('map').setView([collegeLat, collegeLon], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

let currentMarker = null;
let destMarker = null;

// 🔹 КНОПКИ
document.getElementById("getBtn").onclick = getMyLocation;
document.getElementById("watchBtn").onclick = watchLocation;
document.getElementById("clearBtn").onclick = clearWatch;
document.getElementById("goToPoint").onclick = goToPoint;

// ✅ ЧАСТИНА 1 — Отримання координат
function getMyLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(displayLocation, displayError);
    } else {
        alert("Geolocation не підтримується");
    }
}

// ✅ УСПІШНЕ ОТРИМАННЯ
function displayLocation(position) {
    let lat = position.coords.latitude;
    let lon = position.coords.longitude;
    let acc = position.coords.accuracy;

    document.getElementById("location").innerHTML =
        `Latitude: ${lat} <br> Longitude: ${lon}`;

    document.getElementById("accuracy").innerHTML =
        `Точність: ${acc} метрів`;

    let dist = computeDistance(lat, lon, collegeLat, collegeLon);
    document.getElementById("distance").innerHTML =
        `Відстань до коледжу: ${dist.toFixed(2)} км`;

    updateMap(lat, lon);
}

// ✅ ОБРОБКА ПОМИЛОК
function displayError(error) {
    switch (error.code) {
        case error.PERMISSION_DENIED:
            alert("Доступ заборонено");
            break;
        case error.POSITION_UNAVAILABLE:
            alert("Позиція недоступна");
            break;
        case error.TIMEOUT:
            alert("Час очікування вичерпано");
            break;
        default:
            alert("Невідома помилка");
    }
}

// ✅ ФОРМУЛА ГАВЕРСИНУСА
function computeDistance(lat1, lon1, lat2, lon2) {
    const R = 6371;
    let dLat = toRad(lat2 - lat1);
    let dLon = toRad(lon2 - lon1);

    let a = Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) ** 2;

    let c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function toRad(value) {
    return value * Math.PI / 180;
}

// ✅ ЧАСТИНА 2 — ВІДСТЕЖЕННЯ
function watchLocation() {
    watchId = navigator.geolocation.watchPosition(displayLocation, displayError);
}

function clearWatch() {
    navigator.geolocation.clearWatch(watchId);
}

// ✅ ІНДИВІДУАЛЬНЕ — КАРТА
function updateMap(lat, lon) {
    if (currentMarker) {
        map.removeLayer(currentMarker);
    }

    currentMarker = L.marker([lat, lon]).addTo(map)
        .bindPopup(`Я тут:<br>${lat}<br>${lon}<br>${new Date().toLocaleTimeString()}`)
        .openPopup();

    map.setView([lat, lon], 15);
}

// ✅ ПУНКТ ПРИЗНАЧЕННЯ
function goToPoint() {
    let dLat = document.getElementById("destLat").value;
    let dLon = document.getElementById("destLon").value;

    if (destMarker) {
        map.removeLayer(destMarker);
    }

    destMarker = L.marker([dLat, dLon]).addTo(map)
        .bindPopup("Пункт призначення")
        .openPopup();

    map.setView([dLat, dLon], 14);
}
