let cropArray = [];

// 1. Load Crop_recommendation.csv directly from GitHub
fetch("Crop_recommendation.csv")
  .then(res => res.text())
  .then(text => {
    const lines = text.trim().split("\n").slice(1);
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
  });

document.addEventListener("DOMContentLoaded", () => {
  // Automatically grabs the 7 number/text input boxes in order
  const inputs = Array.from(document.querySelectorAll("input[type='number'], input[type='text']"));
  const submitBtn = document.querySelector("button[type='submit'], form button");

  // 2. Automatically add a "Load CSV Data" button next to your existing button
  if (submitBtn && inputs.length >= 7) {
    const sampleBtn = document.createElement("button");
    sampleBtn.type = "button";
    sampleBtn.innerText = "Load Real CSV Data";
    sampleBtn.style.marginLeft = "10px";
    submitBtn.parentNode.insertBefore(sampleBtn, submitBtn.nextSibling);

    sampleBtn.addEventListener("click", () => {
      if (cropArray.length === 0) {
        alert("Loading dataset, click again in 1 second.");
        return;
      }
      const row = cropArray[Math.floor(Math.random() * cropArray.length)];
      inputs[0].value = row.N;
      inputs[1].value = row.P;
      inputs[2].value = row.K;
      inputs[3].value = row.temp;
      inputs[4].value = row.humidity;
      inputs[5].value = row.ph;
      inputs[6].value = row.rainfall;
    });
  }

  // 3. Handle form submission and recommend the closest matching crop
  const form = document.querySelector("form");
  const handlePredict = (e) => {
    if (e) e.preventDefault();
    if (cropArray.length === 0 || inputs.length < 7) return;

    const vals = inputs.slice(0, 7).map(inp => parseFloat(inp.value));
    if (vals.some(isNaN)) {
      alert("Please fill all 7 values or click 'Load Real CSV Data'.");
      return;
    }

    const [N, P, K, temp, humidity, ph, rainfall] = vals;
    let bestCrop = "";
    let minDistance = Infinity;

    cropArray.forEach(row => {
      const dist =
        Math.pow((N - row.N) / 140, 2) +
        Math.pow((P - row.P) / 145, 2) +
        Math.pow((K - row.K) / 205, 2) +
        Math.pow((temp - row.temp) / 45, 2) +
        Math.pow((humidity - row.humidity) / 100, 2) +
        Math.pow((ph - row.ph) / 10, 2) +
        Math.pow((rainfall - row.rainfall) / 300, 2);

      if (dist < minDistance) {
        minDistance = dist;
        bestCrop = row.crop;
      }
    });

    const formatted = bestCrop.charAt(0).toUpperCase() + bestCrop.slice(1);
    const resultBox = document.querySelector("#result, #output, #crop-result, .result");
    if (resultBox) {
      resultBox.innerText = "Recommended Crop: " + formatted;
    } else {
      alert("Recommended Crop: " + formatted);
    }
  };

  if (form) form.addEventListener("submit", handlePredict);
  else if (submitBtn) submitBtn.addEventListener("click", handlePredict);
});
