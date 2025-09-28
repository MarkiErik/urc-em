import { forwardRef, useImperativeHandle, useRef } from "react";
import type { ArrowData } from "~/lib/leaflet-helpers";

export const EdgeArrows = forwardRef<{ updateArrows: (data: ArrowData[]) => void }>(
  (_, ref) => {
    const arrowsHostRef = useRef<HTMLDivElement>(null);

    useImperativeHandle(ref, () => ({
      updateArrows(data: ArrowData[]) {
        const host = arrowsHostRef.current;
        if (!host) return;

        const dataMap = new Map(data.map(d => [d.id, d]));

        host.querySelectorAll<HTMLDivElement>('.edge-arrow').forEach(el => {
          const id = el.dataset.id;
          if (id && !dataMap.has(id)) {
            el.remove();
          }
        });

        data.forEach(arrow => {
          let el = host.querySelector<HTMLDivElement>(`.edge-arrow[data-id="${arrow.id}"]`);
          if (!el) {
            el = document.createElement("div");
            el.className = "edge-arrow absolute flex-col items-center justify-center w-[60px] h-[60px] cursor-pointer pointer-events-auto";
            el.dataset.id = arrow.id;
            el.innerHTML = `
              <svg viewBox="0 0 100 100" class="w-[36px] h-[36px] drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]" focusable="false" aria-hidden="true">
                <polygon class="arrow-body fill-blue-400 stroke-gray-900 stroke-2" points="20,15 20,85 85,50"/>
              </svg>
              <div class="dist mt-0.5 text-xs text-shadow-black pointer-events-none [text-shadow:0_1px_2px_rgba(0,0,0,0.7)]"></div>`;
            host.appendChild(el);
          }

          if (!arrow.visible) {
            el.style.display = "none";
            return;
          }

          el.style.display = "flex";
          el.style.left = `${arrow.x}px`;
          el.style.top = `${arrow.y}px`;
          el.style.transform = `translate(-50%, -50%) rotate(${arrow.angleDeg}deg)`;
          
          const distEl = el.querySelector<HTMLDivElement>(".dist");
          if (distEl) {
            distEl.textContent = arrow.distKm.toFixed(1) + " km";
          }
        });
      },
    }));

    return <div ref={arrowsHostRef} className="pointer-events-none fixed inset-0 z-400" />;
  }
);

EdgeArrows.displayName = "EdgeArrows";