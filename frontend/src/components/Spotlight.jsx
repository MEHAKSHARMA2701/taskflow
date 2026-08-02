import { useEffect, useState } from "react";

export default function Spotlight() {
  const [pos, setPos] = useState({ x: -300, y: -300 });

  useEffect(() => {
    function handleMove(e) {
      setPos({ x: e.clientX, y: e.clientY });
    }
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div
      className="fixed w-[500px] h-[500px] rounded-full pointer-events-none z-0 transition-transform duration-100 ease-out hidden sm:block"
      style={{
        left: pos.x - 250,
        top: pos.y - 250,
        background:
          "radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)",
      }}
    />
  );
}