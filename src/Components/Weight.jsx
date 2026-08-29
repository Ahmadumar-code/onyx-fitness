import "./Weight.css";
import { FaWeightScale } from "react-icons/fa6";

function Weight() {
  const weight = 78;
  const change = -1.2;

  return (
    <div className="weight-card">
      <div className="weight-icon">
        <FaWeightScale />
      </div>

      <p className="weight-change">
        {change} kg this month
      </p>

      <div className="weight-info">
        <h2>{weight} kg</h2>
        <p>Current Weight</p>
      </div>
    </div>
  );
}

export default Weight;