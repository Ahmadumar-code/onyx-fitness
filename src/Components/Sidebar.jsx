import "./Sidebar.css";

import {
  FaThLarge,
  FaDumbbell,
  FaChartLine,
  FaUtensils,
  FaUser,
  FaCog,
} from "react-icons/fa";

function Sidebar() {
  return (
    <section className="Sidebar">
      <h2>Onyx Fitness</h2>

      <ul>
        <li className="active">
          <FaThLarge />
          <span>Dashboard</span>
        </li>

        <li>
          <FaDumbbell />
          <span>Workouts</span>
        </li>

        <li>
          <FaChartLine />
          <span>Progress</span>
        </li>

        <li>
          <FaUtensils />
          <span>Nutrition</span>
        </li>

        <li>
          <FaUser />
          <span>Profile</span>
        </li>

        <li>
          <FaCog />
          <span>Settings</span>
        </li>
      </ul>

      <button className="button">Log WorkOut</button>
    </section>
  );
}

export default Sidebar;
