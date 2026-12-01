import { useEffect, useRef, useState } from "react";

// Counts up to `to` the first time it scrolls into view.
export default function Counter({ to }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    let timer;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      let v = 0;
      timer = setInterval(() => {
        v = Math.min(to, v + Math.max(1, Math.ceil(to / 40)));
        setValue(v);
        if (v >= to) clearInterval(timer);
      }, 30);
    }, { threshold: 0.12 });
    io.observe(ref.current);
    return () => { io.disconnect(); clearInterval(timer); };
  }, [to]);

  return <b ref={ref}>{value}</b>;
}
