import { readFile } from "node:fs/promises";

interface Lesson {
  id: number;
  title: string;
  durationInMinutes: number;
  tags?: string[];
}

const MAX_LESSONS = 42;

export class Module {
  private lessons: Lesson[] = [];

  constructor(public readonly name: string) {}

  add(lesson: Lesson): this {
    if (this.lessons.length >= MAX_LESSONS) {
      throw new Error(`O módulo ${this.name} está cheio`);
    }
    this.lessons.push(lesson);
    return this;
  }

  get totalMinutes(): number {
    return this.lessons.reduce((sum, l) => sum + l.durationInMinutes, 0);
  }
}

// Carrega as aulas de um arquivo JSON
export async function load(path: string): Promise<Lesson[]> {
  const raw = await readFile(path, "utf-8");
  return JSON.parse(raw) as Lesson[];
}
