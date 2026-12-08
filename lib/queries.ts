import db from "./db";
import type { RowDataPacket } from "mysql2";
import type { Competency, Thought } from "./types";

export async function getCompetencies() {
    const [rows] = await db.execute<(Competency & RowDataPacket)[]>(
        "SELECT id, skill, description FROM Competency ORDER BY skill ASC"
    );
    return rows;
}

export async function getThoughts(email: string): Promise<Thought[]> {
    const [rows] = await db.execute<RowDataPacket[]>(
        `
            SELECT
                e.id,
                e.text,
                e.createdAt,
                JSON_ARRAYAGG(ec.competencyID) AS competencies
            FROM 
                Entry e
                LEFT JOIN EntryCompetency ec ON e.id = ec.entryID
            WHERE e.user = ?
            GROUP BY e.id
            ORDER BY e.id DESC    
        `,
        [email]
    );

    return rows.map((row) => ({
        id: row.id,
        text: row.text,
        time: new Date(row.createdAt).toLocaleString("en-us", {
            month: "short",
            day: "numeric",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit"
        }),
        competencies: row.competencies.filter((id: number | null) => id !== null)
    }));
}