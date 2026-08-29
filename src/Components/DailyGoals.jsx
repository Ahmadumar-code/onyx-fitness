import "./DailyGoals.css";

function DailyGoal() {
  const progress = 85;

  return (
    <div className="daily-goal-card">
      <h3>DAILY GOAL</h3>

      <div
        className="progress-circle"
        style={{
          background: `conic-gradient(
            #b6ff00 ${progress * 3.6}deg,
            #383838 ${progress * 3.6}deg
          )`,
        }}
      >
        <div className="progress-inner">
          <h1>{progress}%</h1>
          <span>Steps Goal</span>
        </div>
      </div>
    </div>
  );
}

export default DailyGoal;
