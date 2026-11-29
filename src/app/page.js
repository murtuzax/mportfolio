
"use client";

import { useRef, useState } from "react";
import Dock from "@/components/Dock";
import Menubar from "@/components/Menubar";
import Terminal from "@/components/Terminal";
import Spotify from "@/components/Spotify";
import Projects from "@/components/Projects";
import Photos from "@/components/Photos";

const apps = [
  { id: "projects", name: "Projects", icon: "/projects.svg", app: <Projects /> },
  { id: "photos", name: "Photos", icon: "/photos.svg", app: <Photos /> },
  { id: "spotify", name: "Spotify", icon: "/spotify.svg", app: <Spotify /> },
  // { id: "contact", name: "Contacts", icon: "/contacts.svg", app:<Terminal/> },
  { id: "terminal", name: "Terminal", icon: "/terminal.svg", app: <Terminal /> },
];

export default function Desktop() {
  const [openApps, setOpenApps] = useState({});
  const [position, setPosition] = useState({ x: 650, y: 320 });

  const dragStart = useRef(null);

  function handlePointerDown(e) {
    if (e.target.closest("button")) return;

    dragStart.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      windowX: position.x,
      windowY: position.y,
    };

    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e) {
    if (!dragStart.current) return;

    const { pointerX, pointerY, windowX, windowY } = dragStart.current;

    setPosition({
      x: windowX + e.clientX - pointerX,
      y: windowY + e.clientY - pointerY,
    });
  }

  function handlePointerUp() {
    dragStart.current = null;
  }

  // Open or update a window
  function updateWindow(id, changes) {
    setOpenApps((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        ...changes,
      },
    }));
  }

  // Open an app or restore it if minimized
  function openApp(id) {
    updateWindow(id, {
      isMinimized: false,
    });
  }

  // Minimize window
  function minimizeWindow(id) {
    updateWindow(id, { isMinimized: true });
  }

  // Toggle maximize
  function maximizeWindow(id) {
    updateWindow(id, {
      isMaximized: !openApps[id]?.isMaximized,
    });
  }

  // Close window
  function closeWindow(id) {
    setOpenApps((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  return (
    <main className="desktop min-h-screen w-full overflow-hidden text-white">
      <Menubar />

      {/* Windows */}
      {Object.entries(openApps).map(([id, window]) => {
        const app = apps.find((item) => item.id === id);

        if (window.isMinimized) return null;

        return (
          <section
            style={{
    position: "absolute",
    left: position.x,
    top: position.y,
  }}
            key={id}
            className={`
              app-window fixed overflow-hidden rounded-lg
              border border-white/60 bg-[#ebebeb] text-[#222]
              shadow-[0_15px_50px_rgba(0,0,0,0.3)]
              flex flex-col
              ${window.isMaximized
                ? "inset-x-0 top-8 h-[85%] z-5 m-5"
                : "left-1/2 top-1/2 z-10 min-h-[350px] w-[min(600px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2"
              }
            `}
          >
            {/* Title bar */}
            <header onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp} className="touch-none relative cursor-grap active:cursor-grabbing flex h-8 items-center justify-center border-b border-neutral-400 bg-[#222222] font-semibold text-white">
              <span className="text-[15px]">{app.name}</span>

              <div className="absolute left-[10px] flex items-center gap-[7px]">
                <button
                  aria-label="Close window"
                  onClick={() => closeWindow(id)}
                  className="window-btn bg-[#ff5f57]"
                />

                <button
                  aria-label="Minimize window"
                  onClick={() => minimizeWindow(id)}
                  className="window-btn bg-[#febc2e]"
                />

                <button
                  aria-label="Maximize window"
                  onClick={() => maximizeWindow(id)}
                  className="window-btn bg-[#28c840]"
                />
              </div>
            </header>

            {/* App content */}
            <div className="flex-1 p-5 bg-[#181818] text-white h-full">
              {app.app}
            </div>
          </section>
        );
      })}

      <Dock apps={apps} openApps={openApps} openApp={openApp} />
    </main>
  );
}
