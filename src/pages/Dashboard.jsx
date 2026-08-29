import Sidebar from "../Components/Sidebar";
import DailyGoals from "../Components/DailyGoals";
import Steps from "../Components/Steps";
import Calories from "../Components/Calories";
import Weight from "../Components/Weight";
import "./Dashboard.css";
import { FaBell, FaUser } from "react-icons/fa";

function Dashboard() {
  return (
    <div className="app">
      <Sidebar />

      <main className="main">
        <div className="top-section">
          <div>
            <h1>Welcome back, Alex!</h1>
            <p>"Discipline is the bridge between goals and accomplishment."</p>
          </div>

          <div className="icons">
            <ul>
              <li>
                <FaBell />
              </li>
              <li>
                <FaUser />
              </li>
            </ul>
          </div>
        </div>

        {/* Cards */}
        <div className="cards-container">
          <DailyGoals />
          <Steps />
          <Calories />
          <Weight />
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
