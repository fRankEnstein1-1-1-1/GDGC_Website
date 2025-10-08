import { useEffect, useState } from 'react';

declare global {
  interface Window {
    scrollTimeout: NodeJS.Timeout;
  }
}

interface Bubble {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  color: string;
  width: number;
  height: number;
}

const Bubbles = () => {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  // const [isScrolling, setIsScrolling] = useState(false);
  // const [windowY, setWindowY] = useState(0);

  useEffect(() => {
    const colors = ['bg-red-500/90', 'bg-green-500/90', 'bg-blue-500/90', 'bg-yellow-500/90'];

    const createBubble = (index: number) => ({
      id: Math.random(),
      x: window.innerWidth,
      y: window.innerHeight,
      dx: (Math.random() - 0.5) * 10,
      dy: (Math.random() - 0.5) * 10,
      // color: colors[Math.floor(Math.random() * colors.length)],
      color: colors[index % colors.length],
      width: 400 + Math.random() * 40,
      height: 400 + Math.random() * 40,
    });

    setBubbles(new Array(4).fill(null).map((_, index) => createBubble(index)));

    const moveBubbles = () => {
      setBubbles((prevBubbles) =>
        prevBubbles.map((bubble) => {
          let { x, y, dx, dy, width, height } = bubble;
          x += dx;
          y += dy;

          if (x < 0 || x > window.innerWidth ) dx = -dx;
          if (y < 0 || y > window.innerHeight ) dy = -dy;

          width += (Math.random() - 0.5) * 2;
          height += (Math.random() - 0.5) * 2;

          // Ensure width and height stay within a reasonable range
        //   width = Math.max(180, Math.min(240, width));
        //   height = Math.max(180, Math.min(240, height));

          return { ...bubble, x, y, dx, dy, width, height };
        })
      );
    };

    const interval = setInterval(moveBubbles, 100);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // const handleScroll = () => {
    //   setIsScrolling(true);
    //   setBubbles((prevBubbles) =>
    //     prevBubbles.map((bubble) => ({
    //       ...bubble,
    //       y: bubble.y,
    //     }))
    //   );

    //   clearTimeout(window.scrollTimeout);
    //   window.scrollTimeout = setTimeout(() => {
    //     setIsScrolling(false);
    //     setWindowY(window.scrollY);
    //   }, 150);
    // };

    // window.addEventListener('scroll', handleScroll, { passive: true });
    // return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none">
      {bubbles.map((bubble) => (
        <div
          key={bubble.id}
          className={`w-[100vh] h-[100vh] fixed blur-3xl rounded-full ${bubble.color}`}
          style={{ left: bubble.x, top: bubble.y, width: bubble.width, height: bubble.height }}
        />
      ))}
    </div>
  );
};

export default Bubbles;
