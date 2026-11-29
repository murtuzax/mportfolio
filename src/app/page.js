
"use client";

import { useState } from "react";
import Dock from "@/components/Dock";
import Menubar from "@/components/Menubar";

const apps = [
  { id: "projects", name: "Projects", icon: "/images/projects.svg" },
  { id: "photos", name: "Photos", icon: "/images/photos.svg" },
  { id: "spotify", name: "Spotify", icon: "/images/spotify.svg" },
  { id: "contact", name: "Contacts", icon: "/images/contacts.svg" },
  { id: "terminal", name: "Terminal", icon: "/images/terminal.svg" },
];

export default function Desktop() {
  const [openApps, setOpenApps] = useState({});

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
            key={id}
            className={`
              app-window fixed overflow-hidden rounded-lg
              border border-white/60 bg-[#ebebeb] text-[#222]
              shadow-[0_15px_50px_rgba(0,0,0,0.3)]
              ${
                window.isMaximized
                  ? "inset-x-0 top-8 z-20 h-[calc(100vh-8rem)] w-full"
                  : "left-1/2 top-1/2 z-10 min-h-[350px] w-[min(600px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2"
              }
            `}
          >
            {/* Title bar */}
            <header className="relative flex h-8 items-center justify-center border-b border-neutral-400 bg-black font-semibold text-white">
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
            <div className="p-5">
              <h2 className="text-xl font-semibold">{app.name}</h2>
              <p className="mt-2 text-sm text-neutral-600">
                Application content goes here.
              </p>
            </div>
          </section>
        );
      })}

      <Dock apps={apps} openApps={openApps} openApp={openApp} />
    </main>
  );
}
