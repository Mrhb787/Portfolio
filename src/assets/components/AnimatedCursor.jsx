import { useEffect, useRef } from "react";

import "./animatedCursor.css";

const interactiveSelector =
  "a, button, input, textarea, select, [role='button'], [tabindex]:not([tabindex='-1'])";

const AnimatedCursor = () => {
  const dotRef = useRef(null);
  const orbitRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const orbit = orbitRef.current;
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!dot || !orbit || !finePointer.matches || reducedMotion.matches) {
      return undefined;
    }

    const pointer = { x: -100, y: -100 };
    const follower = { x: -100, y: -100 };
    let animationFrame;
    let hasMoved = false;

    const setVisible = (visible) => {
      dot.dataset.visible = String(visible);
      orbit.dataset.visible = String(visible);
    };

    const handlePointerMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      dot.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`;

      if (!hasMoved) {
        follower.x = pointer.x;
        follower.y = pointer.y;
        hasMoved = true;
        setVisible(true);
      }

      orbit.dataset.hover = String(
        event.target instanceof Element &&
          Boolean(event.target.closest(interactiveSelector)),
      );
    };

    const handlePointerDown = () => {
      orbit.dataset.pressed = "true";
    };

    const handlePointerUp = () => {
      orbit.dataset.pressed = "false";
    };

    const animate = () => {
      follower.x += (pointer.x - follower.x) * 0.16;
      follower.y += (pointer.y - follower.y) * 0.16;
      orbit.style.transform = `translate3d(${follower.x}px, ${follower.y}px, 0)`;
      animationFrame = window.requestAnimationFrame(animate);
    };

    const handlePointerLeave = () => setVisible(false);
    const handlePointerEnter = () => hasMoved && setVisible(true);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);
    document.documentElement.addEventListener("mouseenter", handlePointerEnter);
    animationFrame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
      document.documentElement.removeEventListener("mouseenter", handlePointerEnter);
    };
  }, []);

  return (
    <div className="animated-cursor" aria-hidden="true">
      <span className="animated-cursor__position" ref={dotRef}>
        <span className="animated-cursor__dot" />
      </span>
      <span className="animated-cursor__position" ref={orbitRef}>
        <span className="animated-cursor__orbit" />
      </span>
    </div>
  );
};

export default AnimatedCursor;
