import { useState, useEffect } from "react";

function PracticeSession() {
  const [name, setName] = useState("");
  const [startedAt, setStartedAt] = useState(null);
  const [duration, setDuration] = useState(0);
  const [recording, setRecording] = useState(false);

  useEffect(() => {
    if (!recording) return;

    const timer = setInterval(() => {
      setDuration(Math.floor((Date.now() - startedAt) / 1000));
    }, 1000);

    return () => clearInterval(timer);
  }, [recording, startedAt]);

  function startPractice() {
    setStartedAt(Date.now());
    setDuration(0);
    setRecording(true);
  }

  function stopPractice() {
    setDuration(Math.floor((Date.now() - startedAt) / 1000));
    setRecording(false);
  }

  async function savePractice() {
    const response = await fetch("http://localhost:3000/practice_sessions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        practice_session: {
          name: name,
          started_at: new Date(startedAt).toISOString(),
          duration_seconds: duration
        }
      })
    });

    if (response.ok) {
      alert("Session saved");
      setStartedAt(null);
      setDuration(0);
    } else {
      console.error(await response.json());
    }
  }

  return (
    <div>
      <h1>Practice Session</h1>

      <input
        placeholder="Session name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <p>Duration: {duration} seconds</p>

      <button onClick={startPractice} disabled={recording}>
        Start
      </button>

      <button onClick={stopPractice} disabled={!recording}>
        Stop
      </button>

      <button
        onClick={savePractice}
        disabled={recording || !name.trim() || duration === 0}
      >
        Save Session
      </button>
    </div>
  );
}

export default PracticeSession;