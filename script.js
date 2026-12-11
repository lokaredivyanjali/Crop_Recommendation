let cropArray = [];

// 1. Automatically load Crop_recommendation.csv when the page opens
fetch("Crop_recommendation.csv")
  .then(response => response.text())
  .then(text => {
    const lines = text.trim().split("\n").slice(1); // Skip header row
    cropArray = lines
      .map(line => line.split(","))
      .filter(cols => cols.length >= 8)
      .map(cols => ({
        N: parseFloat(cols[0]),
        P: parseFloat(cols[1]),
        K: parseFloat(cols[2]),
        temp: parseFloat(cols[3]),
        humidity: parseFloat(cols[4]),
        ph: parseFloat(cols[5]),
        rainfall: parseFloat(cols[6]),
        crop: cols[7].trim()
      }));
    console.log("Dataset loaded:", cropArray.length, "rows");
  })
  .catch(err => console.error("Error loading CSV:", err));

// Helper to support common input ID variations in index.html
function getInput(possibleIds) {
  for (const id of possibleIds) {
    const el = document.getElementById(id);
    if (el) return el;
  }
  return null;
}

// 2. Fill input boxes with a real row from Crop_recommendation.csv
function loadAccurateSample() {
  if (cropArray.length === 0) {
    alert("Dataset is still loading, please click again in a second.");
    return;
  }

  const sample = cropArray[Math.floor(Math.random() * cropArray.length)];

  const nEl = getInput(["N", "n", "nitrogen"]);
  const pEl = getInput(["P", "p", "phosphorus"]);
  const kEl = getInput(["K", "k", "potassium"]);
  const tempEl = getInput(["temperature", "temp", "Temperature"]);
  const humEl = getInput(["humidity", "Humidity"]);
  const phEl = getInput(["ph", "pH", "PH"]);
  const rainEl = getInput(["rainfall", "Rainfall"]);

  if (nEl) nEl.value = sample.N;
  if (pEl) pEl.value = sample.P;
  if (kEl) kEl.value = sample.K;
  if (tempEl) tempEl.value = sample.temp;
  if (humEl) humEl.value = sample.humidity;
  if (phEl) phEl.value = sample.ph;
  if (rainEl) rainEl.value = sample.rainfall;
}

// 3. Recommend the closest accurate crop from the CSV data
function recommendCrop(event) {
  if (event) event.preventDefault();

  if (cropArray.length === 0) {
    alert("Dataset is still loading, please wait 1 second and try again.");
    return;
  }

  const N = parseFloat(getInput(["N", "n", "nitrogen"])?.value);
  const P = parseFloat(getInput(["P", "p", "phosphorus"])?.value);
  const K = parseFloat(getInput(["K", "k", "potassium"])?.value);
  const temp = parseFloat(getInput(["temperature", "temp", "Temperature"])?.value);
  const humidity = parseFloat(getInput(["humidity", "Humidity"])?.value);
  const ph = parseFloat(getInput(["ph", "pH", "PH"])?.value);
  const rainfall = parseFloat(getInput(["rainfall", "Rainfall"])?.value);

  if ([N, P, K, temp, humidity, ph, rainfall].some(isNaN)) {
    alert("Please enter all 7 values or click Load Sample Data.");
    return;
  }

  let bestCrop = "";
  let smallestDistance = Infinity;

  cropArray.forEach(row => {
    const distance =
      Math.pow((N - row.N) / 140, 2) +
      Math.pow((P - row.P) / 145, 2) +
      Math.pow((K - row.K) / 205, 2) +
      Math.pow((temp - row.temp) / 45, 2) +
      Math.pow((humidity - row.humidity) / 100, 2) +
      Math.pow((ph - row.ph) / 10, 2) +
      Math.pow((rainfall - row.rainfall) / 300, 2);

    if (distance < smallestDistance) {
      smallestDistance = distance;
      bestCrop = row.crop;
    }
  });

  // Display result in your result element (or alert if no result div exists)
  const resultEl = getInput(["result", "output", "recommendation", "crop-result"]);
  const formattedCrop = bestCrop.charAt(0).toUpperCase() + bestCrop.slice(1);

  if (resultEl) {
    resultEl.innerText = "Recommended Crop: " + formattedCrop;
  } else {
    alert("Recommended Crop: " + formattedCrop);
  }
}

// Auto-attach to form submit if a <form> exists in index.html
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", recommendCrop);
  }
});
