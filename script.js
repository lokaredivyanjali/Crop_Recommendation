
const crops = [
    {
        name: "Rice",
        soils: ["clay", "loamy"],
        seasons: ["kharif"],
        ph: [5.5, 7],
        temp: [20, 35],
        rain: [1000, 2500],
        humidity: [60, 100],
        n: [40, 100],
        p: [20, 60],
        k: [20, 60],
        details: "Rice is a major food crop. It generally requires adequate water and suitable growing conditions.",
        fertilizer: "Use soil-test-based NPK fertilizer and manage nitrogen applications according to local recommendations."
    },
    {
        name: "Wheat",
        soils: ["loamy", "clay"],
        seasons: ["rabi"],
        ph: [6, 7.5],
        temp: [10, 25],
        rain: [300, 900],
        humidity: [30, 70],
        n: [40, 100],
        p: [20, 60],
        k: [20, 60],
        details: "Wheat is a cereal crop commonly grown during the Rabi season.",
        fertilizer: "Use balanced NPK fertilizer based on soil testing."
    },
    {
        name: "Cotton",
        soils: ["black", "loamy"],
        seasons: ["kharif"],
        ph: [5.5, 8],
        temp: [21, 35],
        rain: [500, 1200],
        humidity: [30, 70],
        n: [40, 100],
        p: [20, 60],
        k: [30, 80],
        details: "Cotton is an important fibre crop. It needs suitable temperatures and well-managed soil moisture.",
        fertilizer: "Apply balanced nutrients according to soil test and local agricultural guidance."
    },
    {
        name: "Maize",
        soils: ["loamy", "red", "black"],
        seasons: ["kharif", "rabi", "summer"],
        ph: [5.5, 7.5],
        temp: [18, 32],
        rain: [500, 1200],
        humidity: [40, 80],
        n: [60, 120],
        p: [30, 70],
        k: [30, 80],
        details: "Maize is used as food, animal feed and an industrial crop.",
        fertilizer: "Nitrogen, phosphorus and potassium should be applied according to soil testing."
    },
    {
        name: "Groundnut",
        soils: ["red", "sandy", "loamy"],
        seasons: ["kharif", "summer"],
        ph: [5.5, 7],
        temp: [20, 32],
        rain: [500, 1000],
        humidity: [40, 75],
        n: [10, 40],
        p: [20, 60],
        k: [30, 80],
        details: "Groundnut is an oilseed crop that grows well in suitable, well-drained soils.",
        fertilizer: "Use soil-test-based phosphorus, potassium and other nutrient management."
    },
    {
        name: "Chickpea",
        soils: ["black", "loamy", "red"],
        seasons: ["rabi"],
        ph: [6, 8],
        temp: [15, 30],
        rain: [300, 800],
        humidity: [30, 65],
        n: [10, 40],
        p: [30, 70],
        k: [20, 60],
        details: "Chickpea is a pulse crop commonly grown in the Rabi season.",
        fertilizer: "Use recommended starter nutrients and phosphorus based on soil testing."
    },
    {
        name: "Millets",
        soils: ["red", "sandy", "black"],
        seasons: ["kharif", "rabi", "summer"],
        ph: [5, 8],
        temp: [20, 35],
        rain: [300, 900],
        humidity: [20, 70],
        n: [20, 60],
        p: [15, 50],
        k: [15, 50],
        details: "Millets are hardy cereal crops with several varieties suited to different dryland conditions.",
        fertilizer: "Apply nutrients based on soil tests and the selected millet variety."
    },
    {
        name: "Ragi",
        soils: ["red", "loamy"],
        seasons: ["kharif", "rabi"],
        ph: [5, 7.5],
        temp: [20, 32],
        rain: [400, 1000],
        humidity: [30, 75],
        n: [20, 60],
        p: [15, 50],
        k: [15, 50],
        details: "Ragi is a nutritious millet widely cultivated in parts of South India.",
        fertilizer: "Use balanced fertilizer based on local soil test recommendations."
    }
];

let currentRankedCrops = [];

const sections = [
    "home",
    "inputSection",
    "resultSection",
    "detailsSection"
];

function showSection(id) {
    sections.forEach(section => {
        document.getElementById(section).classList.add("hidden");
    });

    document.getElementById(id).classList.remove("hidden");

    window.scrollTo(0, 0);
}

function showHome() {
    showSection("home");
}

function showForm() {
    showSection("inputSection");
}

function getValue(id) {
    return Number(document.getElementById(id).value);
}

function isInRange(value, range) {
    return value >= range[0] && value <= range[1];
}

function scoreCrop(crop, data) {
    let score = 0;

    if (crop.soils.includes(data.soil)) score += 20;
    if (crop.seasons.includes(data.season)) score += 20;

    const conditions = [
        [data.ph, crop.ph],
        [data.temperature, crop.temp],
        [data.rainfall, crop.rain],
        [data.humidity, crop.humidity],
        [data.n, crop.n],
        [data.p, crop.p],
        [data.k, crop.k]
    ];

    conditions.forEach(([value, range]) => {
        if (isInRange(value, range)) {
            score += 60 / 7;
        }
    });

    return Math.round(score);
}

document.getElementById("cropForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const data = {
        state: document.getElementById("state").value,
        district: document.getElementById("district").value,
        soil: document.getElementById("soil").value,
        ph: getValue("ph"),
        n: getValue("n"),
        p: getValue("p"),
        k: getValue("k"),
        temperature: getValue("temperature"),
        humidity: getValue("humidity"),
        rainfall: getValue("rainfall"),
        season: document.getElementById("season").value
    };

    if (
        data.ph < 0 || data.ph > 14 ||
        data.humidity < 0 || data.humidity > 100 ||
        [data.n, data.p, data.k, data.rainfall]
            .some(value => value < 0)
    ) {
        alert("Please enter valid agricultural values.");
        return;
    }

    currentRankedCrops = crops
        .map(crop => ({
            ...crop,
            score: scoreCrop(crop, data)
        }))
        .filter(crop => crop.score > 0)
        .sort((a, b) => b.score - a.score);

    displayResults(currentRankedCrops.slice(0, 3));

    showSection("resultSection");
});

function displayResults(list) {
    const results = document.getElementById("results");

    results.innerHTML = "";

    if (list.length === 0) {
        results.innerHTML =
            "<p>No matching crops found. Try different inputs.</p>";
        return;
    }

    list.forEach((crop, index) => {
        results.innerHTML += `
            <div class="crop-card">
                <h3>${index + 1}. ${crop.name}</h3>
                <p>Suitability score: ${crop.score}/100</p>
                <p>${crop.details}</p>
                <button onclick="showCropDetails('${crop.name}')">
                    View Crop Details
                </button>
            </div>
        `;
    });

    results.innerHTML += `
        <p><small>Scores are rule-matching indicators, not scientifically
        validated probabilities or yield predictions.</small></p>
    `;
}

function showOtherCrops() {
    const otherCrops = currentRankedCrops.slice(3);

    if (otherCrops.length === 0) {
        alert("No additional matching crops. Try changing your inputs.");
        return;
    }

    displayResults(otherCrops);
    showSection("resultSection");
}

function showCropDetails(name) {
    const crop = crops.find(item => item.name === name);

    if (!crop) return;

    document.getElementById("cropDetails").innerHTML = `
        <div class="crop-card">
            <h3>${crop.name}</h3>
            <p>${crop.details}</p>
            <h3>Suitable Soil</h3>
            <p>${crop.soils.join(", ")}</p>
            <h3>Suitable Season</h3>
            <p>${crop.seasons.join(", ")}</p>
            <h3>Fertilizer Information</h3>
            <p>${crop.fertilizer}</p>
            <p><strong>Note:</strong> Confirm fertilizer quantities
            with a soil test and local agricultural guidance.</p>
        </div>
    `;

    showSection("detailsSection");
}

function backToResults() {
    showSection("resultSection");
}

function exitWebsite() {
    const answer = confirm(
        "Thank you for using Crop Recommendation System! Exit to the home page?"
    );

    if (answer) {
        showHome();
    }
}
