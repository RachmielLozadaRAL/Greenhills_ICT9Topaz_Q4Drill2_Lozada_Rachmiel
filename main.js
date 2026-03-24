// Heat Index Checker

function calculateHeatIndex() {
    var degreeCelsius = parseFloat(document.getElementById("degree_celsius").value);
    var relativeHumidity = parseFloat(document.getElementById("relative_humidity").value);

    // Heat index calculation
    var heatIndex = 0.5 * (degreeCelsius + 61.0 + ((degreeCelsius - 68.0) * 1.2) + (relativeHumidity * 0.094));

    // Display the result
    document.getElementById("heat_index_result").innerText = "Heat Index: " + heatIndex.toFixed(2) + "°C";

    if (heatIndex > 28 && heatIndex <= 32) {
        document.getElementById("heat_index_result").innerText += "Warm";
    }
    if (heatIndex <= 27) {
        document.getElementById("heat_index_result").innerText += "Cool";
    }
    if (heatIndex > 33 && heatIndex <= 37) {
        document.getElementById("heat_index_result").innerText += "Hot";
    }
    if (heatIndex > 38 && heatIndex <= 41) {
        document.getElementById("heat_index_result").innerText += "Very Hot";
    }
    if (heatIndex >= 42) {
        document.getElementById("heat_index_result").innerText += "Extremely Hot";
    }
}