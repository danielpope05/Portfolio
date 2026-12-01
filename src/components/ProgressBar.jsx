import { useEffect, useState } from "react";

export default function ProgressBar() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setW((scrollY / (h.scrollHeight - innerHeight)) * 100);
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return <div id="bar" style={{ width: `${w}%` }} />;
}
