import db from "./db";
import type { RowDataPacket } from "mysql2";
import type { Competency } from "./types";

export async function getCompetencies() {
    const [rows] = await db.execute<(Competency & RowDataPacket)[]>(
        "SELECT id, skill, description FROM Competency ORDER BY skill ASC"
    );
    return rows;
}