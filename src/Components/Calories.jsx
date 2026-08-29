import "./Calories.css";
import { FaFire } from "react-icons/fa";

function Calories() {
  const calories = 2450;

  return (
    <div className="calories-card">
      <div className="calories-icon">
        <FaFire />
      </div>

      <h2>{calories.toLocaleString()}</h2>
      <p>Kcal</p>
    </div>
  );
}

export default Calories;
