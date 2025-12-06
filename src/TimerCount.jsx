//useEffect example problem

import { useEffect, useState } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);

  return <h3>Time: {seconds}s</h3>;
}

export default Timer;
