"use server";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import type { ResultSetHeader } from "mysql2";
import { auth } from "@/lib/auth";
import db from "@/lib/db";

// Server Action: The browser calls this function, 
// but it runs on the server.
// Anyone can call this function, so we need to authenticate them
export async function saveThought(text: string, competencyIDs: number[]){
    const session = await auth.api.getSession({headers: await headers()});
    if (!session)
        return {error: "Sign in to save your thoughts."};
    if (text.trim() === "")
        return {error: "Write something first."};

    // 1. Insert the entry and get its new ID
    const [result] = await db.execute<ResultSetHeader>("INSERT INTO Entry (user, text, createdAt) VALUES (?, ?, ?)",
        [session.user.email, text.trim(), new Date()]
    );
    const entryID = result.insertId;

    // 2. Insert one EntryCompetency row per checked competency
    for (const compID of competencyIDs) {
        if (!Number.isInteger(compID))
            continue;
        await db.execute("INSERT INTO EntryCompetency (entryID, competencyID) VALUES (?, ?)",
            [entryID, compID]
        );
    }

    // 3. Tell Next.js these pages have changed data
    revalidatePath("/");
    revalidatePath("/thoughts");
    return {error: null};
}