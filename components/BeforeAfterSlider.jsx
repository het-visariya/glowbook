"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { beforeAfterPairs } from "@/data/gallery";
import Icon from "@/components/ui/Icon";

const INITIAL_POSITION = 50.558;

export default function BeforeAfterSlider() {
  const [index, setIndex] = useState(0);
  const [position, setPosition] = useState(INITIAL_POSITION);

  const sliderRef = useRef(null);
  const beforeWrapRef = useRef(null);
  const positionRef = useRef(INITIAL_POSITION);

  const pair = beforeAfterPairs[index];

  const setClamped = useCallback((value) => {
    const next = Math.max(0, Math.min(100, value));
    positionRef.current = next;
    setPosition(next);
  }, []);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let isDown = false;

    const updateFromClientX = (x) => {
      const rect = slider.getBoundingClientRect();
      if (!rect.width) return;
      setClamped(((x - rect.left) / rect.width) * 100);
    };

    const onMouseDown = () => {
      isDown = true;
    };
    const onMouseUp = () => {
      isDown = false;
    };
    const onMouseMove = (event) => {
      if (!isDown) return;
      updateFromClientX(event.clientX);
    };
    const onTouchStart = () => {
      isDown = true;
    };
    const onTouchEnd = () => {
      isDown = false;
    };
    const onTouchMove = (event) => {
      if (!isDown) return;
      updateFromClientX(event.touches[0].clientX);
    };

    slider.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    slider.addEventListener("mousemove", onMouseMove);
    slider.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    slider.addEventListener("touchmove", onTouchMove, { passive: true });

    // Hold the "before" image at the full width of the slider so clipping the
    // overlay reveals it rather than squashing it.
    const resizeImg = () => {
      const width = slider.getBoundingClientRect().width;
      if (beforeWrapRef.current) beforeWrapRef.current.style.width = `${width}px`;
    };
    window.addEventListener("resize", resizeImg);
    const timeoutId = setTimeout(resizeImg, 100);

    return () => {
      slider.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      slider.removeEventListener("mousemove", onMouseMove);
      slider.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      slider.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("resize", resizeImg);
      clearTimeout(timeoutId);
    };
  }, [setClamped]);

  const onKeyDown = (event) => {
    const step = event.shiftKey ? 10 : 2;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setClamped(positionRef.current - step);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setClamped(positionRef.current + step);
    } else if (event.key === "Home") {
      event.preventDefault();
      setClamped(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setClamped(100);
    }
  };

  if (!pair) return null;

  return (
    <div className="max-w-4xl mx-auto mb-24 reveal-on-scroll">
      <div
        id="comparisonSlider"
        ref={sliderRef}
        className="aspect-[16/9] md:aspect-[21/9] overflow-hidden comparison-slider w-full rounded-2xl relative shadow-2xl"
      >
        <Image
          src={pair.after.src}
          alt={pair.after.alt}
          fill
          sizes="(max-width: 896px) 100vw, 896px"
          className="object-cover"
        />
        <span className="absolute top-4 right-4 bg-black/50 text-white px-2 py-1 text-xs rounded backdrop-blur-sm z-[1]">
          AFTER
        </span>

        <div
          className="comparison-item"
          id="comparisonOverlay"
          style={{ width: `${position}%` }}
        >
          <div
            id="comparisonImageBefore"
            ref={beforeWrapRef}
            className="absolute top-0 left-0 h-full w-[100vw] md:w-[64rem] lg:w-[56rem] max-w-none"
          >
            <Image
              src={pair.before.src}
              alt={pair.before.alt}
              fill
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>
          <span className="absolute top-4 left-4 bg-black/50 text-white px-2 py-1 text-xs rounded backdrop-blur-sm z-[1]">
            BEFORE
          </span>
        </div>

        <div
          className="comparison-handle"
          id="comparisonHandle"
          style={{ left: `${position}%` }}
          role="slider"
          tabIndex={0}
          aria-label={`Reveal the before and after of the ${pair.label}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)}% before`}
          onKeyDown={onKeyDown}
        >
          <div className="comparison-circle bg-white text-brand-600">
            <Icon name="chevrons-left-right" className="w-5 h-5" />
          </div>
        </div>
      </div>

      <p className="text-center text-xs text-stone-500 mt-4">
        Drag the slider to see the transformation
      </p>

      {beforeAfterPairs.length > 1 ? (
        <div className="flex justify-center gap-2 mt-4">
          {beforeAfterPairs.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setIndex(itemIndex);
                setClamped(INITIAL_POSITION);
              }}
              aria-label={item.label}
              aria-current={itemIndex === index}
              className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <span
                className={`block w-2 h-2 rounded-full transition-colors ${
                  itemIndex === index ? "bg-brand-600" : "bg-stone-300"
                }`}
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
