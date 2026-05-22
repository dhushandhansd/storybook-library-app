import type { noteProps } from "./types";

export const setLocalStorageValue = (noteObject: noteProps) => {
    let existingNotes = localStorage.getItem('notes');
    if (!existingNotes) {
        localStorage.setItem('notes', JSON.stringify([noteObject]))
    } else {
        let parsed = JSON.parse(existingNotes);
        parsed.push(noteObject);
        localStorage.setItem('notes', JSON.stringify(parsed));
    }
}

export const removeNoteFromLocalStorage = (id: number) => {
    const existingNotes = JSON.parse(localStorage.getItem('notes'));
    const filtered = existingNotes.filter((item:noteProps) => Number(item.id) !== Number(id));
    localStorage.setItem('notes', JSON.stringify(filtered));
}