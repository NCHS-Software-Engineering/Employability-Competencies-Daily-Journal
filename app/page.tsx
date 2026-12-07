import Image from "next/image";
import DailyThought from "@/components/DailyThought";
import ThoughtList from "@/components/ThoughtList";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { getCompetencies, getThoughts } from "@/lib/queries";

export default async function Home() {
  const competencies = await getCompetencies();
  const session = await auth.api.getSession({headers: await headers()});
  const thoughts = session ? await getThoughts(session.user.email): [];
  
  return (
    <main className="flex flex-1 w-full max-w-3xl flex-col
    py-5 bg-white
    dark:bg-black sm:items-start">
      <h2 className="text-3xl font-bold text-brand">
        Welcome to My Journal
      </h2>
      <h2 className="text-2xl ml-10">A Place for Competent Journal Entries</h2>
      <p>Enter your journal thoughts and choose your employability competencies below.</p>
      <DailyThought competencies={competencies}>
        {
          session ? (
            <ThoughtList thoughts={thoughts.slice(0,5)} competencies={competencies}/>
          ) :
          (
            <p className="italic text-center">Sign in to save and see your thoughts.</p>
          )
        }
      </DailyThought>
    </main>
  );
}
