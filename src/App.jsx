import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import VisualClothes from "./components/VisualClothes";
import './App.css'

function App() {
    const [temp, setTemp] = useState("");
    const [suggestion, setSuggestion] = useState("");
    const [icon, setIcon] = useState("");
    const suggestDress = () => {
        const t = parseFloat(temp);
        if (isNaN(t)) {
            setSuggestion("Please enter a valid number.");
            setIcon("");
            return;
        }

        if (t <= 0) {
            setSuggestion("It's freezing! Heavy winter coat, scarf, gloves.");
            setIcon("🧥🧣🧤");
        } else if (t <= 10) {
            setSuggestion("Very cold. Wear a warm coat and sweater.");
            setIcon("🧥🧶");
        } else if (t <= 18) {
            setSuggestion("Cool weather. A hoodie or light jacket works.");
            setIcon("🧥");
        } else if (t <= 25) {
            setSuggestion("Comfortable. T-shirt and jeans are perfect.");
            setIcon("👕👖");
        } else if (t <= 30) {
            setSuggestion("Warm. Wear light clothing.");
            setIcon("👕🩳");
        } else {
            setSuggestion("Very hot! Wear very light clothing and stay hydrated.");
            setIcon("🩳👒");
        }
    };

  return (

      <div className="container"><h1>Dress Code Suggestion</h1>
          <input type="number"
                 placeholder="Enter temperature (°C)"
                 value={temp}
                 onChange={(e) => setTemp(e.target.value)}
          />

          <button onClick={suggestDress}>Get Suggestion</button>
          <VisualClothes icon={icon}/>
          <p className={`result ${suggestion ? "show" : ""}`}>{suggestion}</p></div>
  )
}

export default App
