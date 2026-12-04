import { Keyboard } from "react-native";

// Measure the rendered box, not the caret/native input focus handle. The
// keyboard frame includes the Done accessory; no accessory height is assumed.
export function alignPreviewNotesBox({ scroll, box, offset, onViewport, clearance = 16 }) {
  let active = true;
  let frame = null;
  let attempts = 4;
  const schedule = () => {
    if (active && attempts > 0) frame = requestAnimationFrame(measure);
  };
  const measure = () => {
    frame = null;
    attempts -= 1;
    const keyboardTop = Keyboard.metrics()?.screenY;
    if (!active || !Number.isFinite(keyboardTop) || !scroll.current?.measureInWindow || !box.current?.measureInWindow) return;
    scroll.current.measureInWindow((_x, y, _width, height) => {
      if (!active || !Number.isFinite(y) || !Number.isFinite(height)) return;
      const bottom = Math.min(y + height, keyboardTop);
      if (!Number.isFinite(bottom) || height <= 0 || bottom <= y) return;
      box.current?.measureInWindow((_boxX, boxY, _boxWidth, boxHeight) => {
        if (!active || !Number.isFinite(boxY) || !Number.isFinite(boxHeight) || !Number.isFinite(offset.current) || boxHeight <= 0) return;
        onViewport({ height: bottom - y, overlap: Math.max(0, y + height - keyboardTop) });
        const visibleTop = y + clearance;
        const visibleBottom = bottom - clearance;
        // Give a newly bounded editor one layout pass before aligning it.
        if (boxHeight > visibleBottom - visibleTop) { schedule(); return; }
        const delta = boxY + boxHeight > visibleBottom ? boxY + boxHeight - visibleBottom
          : boxY < visibleTop ? boxY - visibleTop : 0;
        if (Math.abs(delta) < 1) return;
        scroll.current.scrollTo({ y: Math.max(0, offset.current + delta), animated: false });
        schedule();
      });
    });
  };
  schedule();
  return () => { active = false; if (frame != null) cancelAnimationFrame(frame); };
}
