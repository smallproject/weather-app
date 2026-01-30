import "./VisualClothes.css";

function VisualClothes({ icon }) {
    return (
        <div className={`visual ${icon ? "show" : ""}`}>
            {icon}
        </div>
    );
}

export default VisualClothes;
