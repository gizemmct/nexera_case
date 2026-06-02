import fs from "fs";
import path from "path";

interface Chunk {
    text: string;
    source: string;
    tokens: Map<string, number>;
    norm: number;
}

const DOCS_DIR = path.join(process.cwd(), "sample-docs");
const CHUNK_SIZE = 400;
const CHUNK_OVERLAP = 80;

function loadDocs(): string[] {
    try {
        return fs
            .readdirSync(DOCS_DIR)
            .filter((f) => f.endsWith(".md") || f.endsWith(".txt"))
            .map((f) => {
                const raw = fs.readFileSync(path.join(DOCS_DIR, f), "utf-8");
                return `[${f}]\n${raw}`;
            });
    } catch {
        return [];
    }
}

const STOPWORDS = new Set([
    "the", "a", "an", "is", "in", "of", "to", "and", "or", "for", "it", "that", "this",
    "be", "as", "at", "by", "we", "i", "you", "on", "with", "not", "but", "from", "are",
    "bir", "bu", "ve", "da", "de", "ile", "için", "ne", "o", "ki", "mi", "mu", "mü", "mı",
]);

function tokenize(text: string): string[] {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9çğışöüa-z\s]/gi, " ")
        .split(/\s+/)
        .filter((w) => w.length > 2 && !STOPWORDS.has(w));
}

function tfidf(text: string): Map<string, number> {
    const words = tokenize(text);
    const freq = new Map<string, number>();
    for (const w of words) freq.set(w, (freq.get(w) ?? 0) + 1);
    const result = new Map<string, number>();
    Array.from(freq.entries()).forEach(([w, count]) => {
        result.set(w, count / words.length);
    });
    return result;
}

function chunkText(text: string, source: string): Chunk[] {
    const chunks: Chunk[] = [];
    let i = 0;
    while (i < text.length) {
        const slice = text.slice(i, i + CHUNK_SIZE);
        if (slice.trim()) {
            const tokens = tfidf(slice);
            const norm = Math.sqrt(
                Array.from(tokens.values()).reduce((s, v) => s + v * v, 0)
            );
            chunks.push({ text: slice, source, tokens, norm });
        }
        i += CHUNK_SIZE - CHUNK_OVERLAP;
    }
    return chunks;
}

function cosineSim(
    a: Chunk,
    bTokens: Map<string, number>,
    bNorm: number
): number {
    if (a.norm === 0 || bNorm === 0) return 0;
    let dot = 0;
    Array.from(bTokens.entries()).forEach(([term, weight]) => {
        dot += (a.tokens.get(term) ?? 0) * weight;
    });
    return dot / (a.norm * bNorm);
}

let INDEX: Chunk[] | null = null;

function getIndex(): Chunk[] {
    if (INDEX) return INDEX;
    const docs = loadDocs();
    INDEX = docs.flatMap((doc, i) => chunkText(doc, `doc-${i}`));
    console.log(
        `[rag] Indexed ${INDEX.length} chunks from ${docs.length} documents`
    );
    return INDEX;
}

export function retrieveContext(query: string, topK = 3): string {
    const index = getIndex();
    if (index.length === 0) return "";

    const qTokens = tfidf(query);
    const qNorm = Math.sqrt(
        Array.from(qTokens.values()).reduce((s, v) => s + v * v, 0)
    );

    const scored = index
        .map((chunk) => ({ chunk, score: cosineSim(chunk, qTokens, qNorm) }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, topK);

    if (scored.length === 0) return "";

    console.log(
        `[rag] Retrieved ${scored.length} chunks (sources: ${scored
            .map((x) => x.chunk.source)
            .join(", ")})`
    );
    return scored.map((x) => x.chunk.text).join("\n\n---\n\n");
}