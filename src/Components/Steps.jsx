import "./Steps.css";
import { FaWalking } from "react-icons/fa";

function Steps() {
  const steps = 10432;

  return (
    <div className="steps-card">
      <div className="steps-icon">
        <FaWalking />
      </div>

      <h2>{steps.toLocaleString()}</h2>
      <p>Steps</p>
    </div>
  );
}

export default Steps;
