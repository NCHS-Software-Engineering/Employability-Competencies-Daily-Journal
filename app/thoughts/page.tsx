import { headers } from "next/headers";
import { redirect } from "next/navigation";
import ThoughtList from "@/components/ThoughtList";
import { auth } from "@/lib/auth";
import { getCompetencies, getThoughts } from "@/lib/queries";

export default async function ThoughtsPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    redirect("/"); // only signed-in users can see this page
  }

  const competencies = await getCompetencies();
  const thoughts = await getThoughts(session.user.email);

  return (
    <main className="flex flex-col items-center p-6">
      <div className="max-w-2xl w-full bg-white text-black p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-brand">All My Thoughts</h2>
        <ThoughtList thoughts={thoughts} competencies={competencies} />
      </div>
    </main>
  );
}