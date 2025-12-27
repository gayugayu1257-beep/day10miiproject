import { useEffect, useState } from "react";
import "../miniProjects.css";
function CounterAuto() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <h2>Auto Counter</h2>
      <h3>{count}</h3>
    </div>
  );
}

export default CounterAuto;
