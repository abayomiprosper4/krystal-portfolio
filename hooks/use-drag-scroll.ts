"use client";

import { animate, useAnimationFrame, useMotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type DragScrollOptions = {
  speed?: number;
  initialOffsetRatio?: number;
};

export function useDragScroll({
  speed = 30,
  initialOffsetRatio = 0,
}: DragScrollOptions = {}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [isDragging, setIsDragging] = useState(false);
  const cycleWidthRef = useRef(0);
  const hasInitialisedRef = useRef(false);
  const pointerRef = useRef<{
    id: number;
    startX: number;
    startOffset: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);
  const isDraggingRef = useRef(false);

  const wrapOffset = (offset: number) => {
    const cycleWidth = cycleWidthRef.current;

    if (!cycleWidth) {
      return offset;
    }

    const wrappedOffset = offset % cycleWidth;
    return wrappedOffset > 0 ? wrappedOffset - cycleWidth : wrappedOffset;
  };

  useEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const updateWidth = () => {
      cycleWidthRef.current = track.scrollWidth / 2;

      if (!hasInitialisedRef.current && cycleWidthRef.current) {
        x.set(-cycleWidthRef.current * initialOffsetRatio);
        hasInitialisedRef.current = true;
      }
    };

    updateWidth();
    const resizeObserver = new ResizeObserver(updateWidth);
    resizeObserver.observe(track);

    return () => resizeObserver.disconnect();
  }, [initialOffsetRatio, x]);

  useAnimationFrame((_, delta) => {
    if (!isDraggingRef.current && cycleWidthRef.current) {
      x.set(wrapOffset(x.get() - (speed * delta) / 1000));
    }
  });

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) {
      return;
    }

    pointerRef.current = {
      id: event.pointerId,
      startX: event.clientX,
      startOffset: x.get(),
      moved: false,
    };
    x.stop();
    isDraggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const pointer = pointerRef.current;

    if (!pointer || pointer.id !== event.pointerId) {
      return;
    }

    const distance = event.clientX - pointer.startX;

    if (Math.abs(distance) > 4) {
      pointer.moved = true;
    }

    x.set(wrapOffset(pointer.startOffset + distance));
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const pointer = pointerRef.current;

    if (!pointer || pointer.id !== event.pointerId) {
      return;
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    suppressClickRef.current = pointer.moved;
    pointerRef.current = null;

    if (!pointer.moved) {
      isDraggingRef.current = false;
      setIsDragging(false);
      return;
    }

    const firstItem = trackRef.current?.children[0] as HTMLElement | undefined;
    const secondItem = trackRef.current?.children[1] as HTMLElement | undefined;
    const snapDistance = firstItem && secondItem
      ? secondItem.offsetLeft - firstItem.offsetLeft
      : 0;
    const target = snapDistance
      ? wrapOffset(Math.round(x.get() / snapDistance) * snapDistance)
      : x.get();

    animate(x, target, {
      duration: 0.3,
      ease: "easeOut",
    }).then(() => {
      isDraggingRef.current = false;
      setIsDragging(false);
    });
  };

  const handleClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      event.preventDefault();
      event.stopPropagation();
      suppressClickRef.current = false;
    }
  };

  return {
    viewportRef,
    trackRef,
    x,
    isDragging,
    dragHandlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerUp,
      onClickCapture: handleClickCapture,
    },
  };
}