import React, { useEffect, useState } from "react";
import "./Bar.css";
function Bar() {
  const [progress, setProgress] = useState(0);

  function handleProgress() {
    const Wheight = window.innerHeight;
    const Dheight = document.documentElement.scrollHeight;
    const scrollY = window.scrollY;
    // console.log(Wheight);
    // console.log(Dheight);\
    console.log(scrollY);

    const a = scrollY / (Dheight - Wheight);
    setProgress(Math.floor(a * 100));
  }
  useEffect(() => {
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
