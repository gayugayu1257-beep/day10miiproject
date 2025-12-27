import { useEffect, useState } from "react";
import "../miniProjects.css";

function TimerToggle() {
  const [seconds, setSeconds] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (!show) return;

    const timer = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
      console.log("Timer stopped");
    };
  }, [show]);

  return (
    <div className="card">
      <h2>Timer</h2>
      {show && <p>{seconds} seconds</p>}
      <button onClick={() => setShow(!show)}>
        {show ? "Hide Timer" : "Show Timer"}
      </button>
    </div>
  );
}

export default TimerToggle;
