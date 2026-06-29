import { useCallback, useRef } from 'react';

/**
 * useDragAngle
 * Pointer-based horizontal drag/swipe detection (mouse + touch via Pointer Events).
 * Fires onForward when the user drags right past the threshold, onBackward when left.
 * One angle change per threshold crossing, so it never feels over-sensitive.
 *
 * Returns spreadable handlers for the drag surface.
 */
export default function useDragAngle({
  threshold = 60,
  onForward,
  onBackward,
  onStart,
  onEnd,
} = {}) {
  const state = useRef({ active: false, lastX: 0, accum: 0, pointerId: null });

  const onPointerDown = useCallback(
    (e) => {
      state.current.active = true;
      state.current.lastX = e.clientX;
      state.current.accum = 0;
      state.current.pointerId = e.pointerId;
      // capture so we keep receiving moves even if the pointer leaves the element
      try {
        e.currentTarget.setPointerCapture?.(e.pointerId);
      } catch {
        /* no-op */
      }
      onStart?.();
    },
    [onStart]
  );

  const onPointerMove = useCallback(
    (e) => {
      const s = state.current;
      if (!s.active) return;

      s.accum += e.clientX - s.lastX;
      s.lastX = e.clientX;

      // Emit one step per full threshold crossing (drag right => forward).
      while (s.accum >= threshold) {
        s.accum -= threshold;
        onForward?.();
      }
      while (s.accum <= -threshold) {
        s.accum += threshold;
        onBackward?.();
      }
    },
    [threshold, onForward, onBackward]
  );

  const endDrag = useCallback(
    (e) => {
      const s = state.current;
      if (!s.active) return;
      s.active = false;
      try {
        if (s.pointerId != null) e.currentTarget?.releasePointerCapture?.(s.pointerId);
      } catch {
        /* no-op */
      }
      s.pointerId = null;
      onEnd?.();
    },
    [onEnd]
  );

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
  };
}
