import { Play } from "lucide-react";


export const projects = [
  {
    id: "onto",
    name: "Onto",
    description:
      "A platform to publish ideas, organize knowledge, and connect related works.",
    tech: ["Next.js", "React", "Supabase", "PostgreSQL", "Tailwind CSS"],
    github: "https://github.com/murtuzax",
    live: "https://theonto.vercel.app",
    image: "/projects/onto.png",
    featured: true,
  },
  {
    id: "spacex-web",
    name: "SpaceX Web",
    description:
      "A SpaceX-inspired website exploring space technology and web design.",
    tech: ["HTML"],
    github: "https://github.com/murtuzax/spaceX-web",
    live: null,
    image: "/projects/spacex-web.png",
  },
  {
    id: "authentication",
    name: "Authentication",
    description:
      "An authentication project exploring user sign-in and account management.",
    tech: ["JavaScript"],
    github: "https://github.com/murtuzax/authentication",
    live: null,
    image: "/projects/authentication.png",
  },
  {
    id: "aether-discord",
    name: "Aether Discord",
    description:
      "A Discord-inspired interface experiment.",
    tech: ["CSS"],
    github: "https://github.com/murtuzax/aether-discord",
    live: null,
    image: "/projects/aether-discord.png",
  },
  {
    id: "snake-game",
    name: "Snake Game",
    description:
      "A classic Snake game built with JavaScript.",
    tech: ["JavaScript"],
    github: "https://github.com/murtuzax/snake-game",
    live: null,
    image: "/projects/snake-game.png",
  },
  {
    id: "spiderman-web",
    name: "Spider-Man Web",
    description:
      "A Spider-Man-inspired website and visual design experiment.",
    tech: ["CSS"],
    github: "https://github.com/murtuzax/spiderman-web",
    live: null,
    image: "/projects/spiderman-web.png",
  },
];



export default function Projects() {
    return (
        <div className="flex flex-col gap-4 text-sm">
            <h2 className="text-lg font-bold">Projects</h2>
            <div className="grid grid-cols-2 gap-4">
                {projects.map((p, idx) => (
                    <a key={p.id} target="_blank" href={p.live}>
                        <div className="flex flex-col gap-2 border border-white/10 rounded-lg p-2 cursor-pointer">
                        <h3 className="font-bold">{p.name}</h3>
                        <p>{p.description}</p>
                    </div>
                    </a>
                ))}
            </div>
        </div>
    )
}