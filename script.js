function updateTime() {
  const options = {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  };

  document.getElementById("france").textContent =
    new Intl.DateTimeFormat("fr-FR", {
      ...options,
      timeZone: "Europe/Paris"
    }).format(new Date());

  document.getElementById("algerie").textContent =
    new Intl.DateTimeFormat("fr-FR", {
      ...options,
      timeZone: "Africa/Algiers"
    }).format(new Date());

  document.getElementById("japon").textContent =
    new Intl.DateTimeFormat("ja-JP", {
      ...options,
      timeZone: "Asia/Tokyo"
    }).format(new Date());
}

// Mise à jour chaque seconde
setInterval(updateTime, 1000);

// Premier affichage immédiat
updateTime();