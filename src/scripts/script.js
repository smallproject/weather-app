function suggestDress() {
    const temp = parseFloat(document.getElementById("tempInput").value);
    const result = document.getElementById("result");
    const visual = document.getElementById("visual");

    if (isNaN(temp)) {
        result.textContent = "Please enter a valid number.";
        visual.innerHTML = "";
        return;
    }

    let suggestion = "";
    let icon = "";

    if (temp <= 0) {
        suggestion = "It's freezing! Heavy winter coat, scarf, gloves.";
        icon = "🧥🧣🧤";
    } else if (temp <= 10) {
        suggestion = "Very cold. Wear a warm coat and sweater.";
        icon = "🧥🧶";
    } else if (temp <= 18) {
        suggestion = "Cool weather. A hoodie or light jacket works.";
        icon = "🧥";
    } else if (temp <= 25) {
        suggestion = "Comfortable. T-shirt and jeans are perfect.";
        icon = "👕👖";
    } else if (temp <= 30) {
        suggestion = "Warm. Wear light clothing.";
        icon = "👕🩳";
    } else {
        suggestion = "Very hot! Wear very light clothing and stay hydrated.";
        icon = "🩳👒";
    }

    result.textContent = suggestion;
    visual.innerHTML = icon;

    // Trigger animations
    result.style.opacity = "1";
    result.style.transform = "translateY(0)";

    visual.style.opacity = "1";
    visual.style.transform = "scale(1)";
}
