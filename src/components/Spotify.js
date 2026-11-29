import { Play } from "lucide-react";

export const music = [
    {
        id: "cornfield-chase",
        title: "Cornfield Chase",
        artist: "Hans Zimmer",
        album: "Interstellar",
        src: "/music/cornfield-chase.mp3",
    },
    {
        id: "summertime-sadness",
        title: "Summertime Sadness",
        artist: "Lana Del Rey",
        album: "Born to Die",
        src: "/music/summertime-sadness.mp3",
    },
    {
        id: "quantum-physics",
        title: "Quantum Physics",
        artist: "Hans Zimmer",
        album: "The Dark Knight",
        src: "/music/quantum-physics.mp3",
    },
    {
        id: "american-prometheus",
        title: "American Prometheus",
        artist: "Ludwig Göransson",
        album: "Oppenheimer",
        src: "/music/american-prometheus.mp3",
    },
    {
        id: "i-wanna-be-yours",
        title: "I Wanna Be Yours",
        artist: "Arctic Monkeys",
        album: "AM",
        src: "/music/i-wanna-be-yours.mp3",
    },
    {
        id: "chale-chalo",
        title: "Chale Chalo",
        artist: "A. R. Rahman",
        album: "Lagaan",
        src: "/music/chale-chalo.mp3",
    },
    {
        id: "aarzu",
        title: "Aarzu",
        artist: "Unknown",
        album: "Unknown",
        src: "/music/aarzu.mp3",
    },
];


export default function Spotify() {
    return (
        <div className="flex flex-col gap-4 text-sm">
            <h2 className="text-lg font-bold">Playlist</h2>
            <div className="grid grid-cols-2 gap-y-4 gap-x-16">
                {music.map((m, idx) => (
                    <div key={m.id} className="flex gap-2 items-center justify-between">
                        <div className="flex gap-2">
                            <div className="text-neutral-400 text-xs">{idx}</div>
                        <div>
                            <p>{m.title}</p>
                            <p className="text-xs text-neutral-200">{m.artist}</p>
                        </div>
                        </div>
                        <div>
                            <Play className="cursor-pointer" size={15}/>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}