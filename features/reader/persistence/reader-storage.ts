import type { ReaderBook } from "../model/book.ts";
import type { ReadingLocation } from "../model/reading-position.ts";

export const readerStorageKeys = {
  preferences: "story-reader:preferences",
  importedBook: "story-reader:imported-book",
} as const;

export function storageKey(book: ReaderBook) {
  return `story-reader:${book.title.toLowerCase().replace(/\W+/g, "-")}`;
}

export function partProgressKey(book: ReaderBook, partId: string) {
  return `${storageKey(book)}:part:${partId}:progress`;
}

export function partHistoryKey(book: ReaderBook, partId: string) {
  return `${storageKey(book)}:part:${partId}:scroll-history`;
}

export function readingLocationKey(book: ReaderBook) {
  return `${storageKey(book)}:reading-location`;
}

export function bookmarkLocationKey(book: ReaderBook) {
  return `${storageKey(book)}:bookmark-location`;
}

export function writeReadingLocation(book: ReaderBook, location: ReadingLocation) {
  localStorage.setItem(readingLocationKey(book), JSON.stringify(location));
  localStorage.setItem(`${storageKey(book)}:part-index`, String(location.partIndex));
  localStorage.setItem(partProgressKey(book, location.partId), String(location.point.progress));
}
