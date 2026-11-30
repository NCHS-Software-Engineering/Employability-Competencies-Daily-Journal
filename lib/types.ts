export type Thought = {
    id: number;
    text: string;
    time: string;
    competencies: number[];
}

export type Competency = {
    id: number;
    skill: string;
    description: string;
}