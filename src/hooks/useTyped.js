import { useEffect, useState } from "react";

// Typewriter that types, pauses, deletes, then moves to the next phrase.
export default function useTyped(words) {
  const [text, setText] = useState("");
  useEffect(() => {
    let ri = 0, ci = 0, deleting = false, timer;
    const tick = () => {
      const word = words[ri];
      setText(word.slice(0, ci));
      if (!deleting && ci < word.length) ci++;
      else if (!deleting) { deleting = true; timer = setTimeout(tick, 1600); return; }
      else if (ci > 0) ci--;
      else { deleting = false; ri = (ri + 1) % words.length; }
      timer = setTimeout(tick, deleting ? 28 : 60);
    };
    tick();
    return () => clearTimeout(timer);
  }, [words]);
  return text;
}
