import { useState, useEffect } from "react";

function Stats() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/stats")
      .then(response => response.json())
      .then(data => setStats(data))
      .catch(error => console.error(error));
  }, []);

  if (!stats) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h1>Practice Statistics</h1>

      <p>Total Sessions: {stats.total_sessions}</p>
      <p>Total Seconds: {stats.total_seconds}</p>
      <p>Notes Played: {stats.note_count}</p>
      <p>Average Duration: {stats.average_duration}</p>
      <p>Longest Session: {stats.longest_session}</p>
      <p>Shortest Session: {stats.shortest_session}</p>
      <p>Sessions This Week: {stats.sessions_this_week}</p>
      <p>Streak: {stats.streak_days} days</p>
    </div>
  );
}

export default Stats;