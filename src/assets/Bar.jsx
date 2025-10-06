import React, { useEffect, useState } from "react";
import "./Bar.css";
function Bar() {
  const [progress, setProgress] = useState(20);

  useEffect(() => {
    function handleProgress() {
      const Wheight = window.innerHeight;
      const Dheight = document.documentElement.scrollHeight;
      const scrollY = window.scrollY;

      const a = scrollY / (Dheight - Wheight);
      setProgress(Math.floor(a * 100));
    }
    window.addEventListener("scroll", handleProgress);

    return () => {
      window.removeEventListener("scroll", handleProgress);
    };
  }, []);

  return (
    <div className="bar">
      <div className="progress" style={{ width: `${progress}%` }}></div>
    </div>
  );
}

export default Bar;
