import type {Competency, Thought} from "@/lib/types";

type ThoughtListProps = {
    thoughts: Thought[];
    competencies: Competency[];
}

// No "use client" because this is a Server Component.
// It only display data.
export default function ThoughtList({thoughts, competencies}:ThoughtListProps) {
    if (thoughts.length === 0) {
        return <p className="italic text-center">No thoughts yet. Start typing!</p>;
    }

    return (
        <div className="space-y-3 text-left">
            {thoughts.map((thought) => (
                <div key={thought.id} className="bg-white/20 p-3 rounded-lg shadow-sm">
                    <p className="text-lg">{thought.text}</p>
                    <p className="text-sm opacity-80 mt-1">{thought.time}</p>
                    {thought.competencies.length > 0 && (
                        <p className="text-sm mt-1">
                            <strong>Competencies:</strong>{" "}
                            {thought.competencies
                            .map((id) => 
                                competencies.find((c) => c.id === id)?.skill ?? `#${id}`).join(", ")

                            }
                        </p>
                    )}
                </div>
            ))}
        </div>
    );
}