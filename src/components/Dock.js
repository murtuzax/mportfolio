export default function Dock({ apps, openApps, openApp }) {
    return (
        <div className="dock z-10 fixed bottom-[25px] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-xl bg-white/10 p-2">

            {apps.map((app) => (

                <button
                    key={app.id}
                    onClick={() => openApp(app.id)}
                    data-tooltip={app.name}
                    className="dock-item relative"
                    aria-label={`Open ${app.name}`}
                >

                    <img
                        src={app.icon}
                        alt=""
                        className="h-[50px] w-[50px]"
                    />

                    {openApps[app.id] && (
                        <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-white" />
                    )}

                </button>

            ))}

        </div>
    )
}