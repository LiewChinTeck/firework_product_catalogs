export function parseCSV(text) {
    const rows = [];
    let row = [], value = "", quoted = false;
    for (let i = 0; i < text.length; i++) {
        const char = text[i], next = text[i + 1];
        if (char === '"' && quoted && next === '"') {
            value += '"';
            i++;
        } else if (char === '"') {
            quoted = !quoted;
        } else if (char === "," && !quoted) {
            row.push(value);
            value = "";
        } else if (!quoted && (char === "\n" || char === "\r")) {
            if (char === "\r" && next === "\n") i++;
            row.push(value);
            if (row.some(field => field.trim())) rows.push(row);
            row = [];
            value = "";
        } else {
            value += char;
        }
    }
    if (value.length || row.length) rows.push([...row, value]);
    if (!rows.length) return [];
    const headers = rows.shift().map(header => header.trim().replace(/^\uFEFF/, ""));
    return rows.map(fields => Object.fromEntries(
        headers.map((header, i) => [header, (fields[i] || "").trim()])
    ));
}

export async function loadCSV(filename) {
    const response = await fetch("2026/data/" + filename);
    if (!response.ok) throw new Error(`Unable to load ${filename}: ${response.status}`);
    return parseCSV(await response.text());
}
