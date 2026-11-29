export default function Menubar() {
    return (
        <nav className="menu-bar bg-black/25 backdrop-blur-md  flex items-center justify-between px-3 py-2 text-[15px]">

            <div className="flex items-center gap-[15px]">

                <div className="item">
                    <img
                        src="/apple.svg"
                        alt="Apple"
                        className="h-[15px] w-[15px]"
                    />
                </div>

                <div className="item font-semibold">Murtuza</div>

                {["File", "View", "Window", "Go", "Edit", "Help"].map((item) => (
                    <div key={item} className="item">
                        {item}
                    </div>
                ))}

            </div>

            <div className="flex items-center gap-[15px]">

                <div className="item">
                    <svg width="15" height="15" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor" strokeWidth="2"
                        strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20h.01" />
                        <path d="M2 8.82a15 15 0 0 1 20 0" />
                        <path d="M5 12.859a10 10 0 0 1 14 0" />
                        <path d="M8.5 16.429a5 5 0 0 1 7 0" />
                    </svg>
                </div>

                <div className="item">
                    <svg width="15" height="15" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor" strokeWidth="2"
                        strokeLinecap="round" strokeLinejoin="round">
                        <path d="m21 21-4.34-4.34" />
                        <circle cx="11" cy="11" r="8" />
                    </svg>
                </div>

                <div className="item">22 November, 2026</div>

            </div>
        </nav>
    )
}