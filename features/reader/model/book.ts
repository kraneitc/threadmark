export type BookBlock = { type: "p" | "break"; html: string };

export type BookPart = {
  id: string;
  label: string;
  title: string;
  blocks: BookBlock[];
};

export type ReaderBook = {
  format: string;
  title: string;
  author: string;
  parts: BookPart[];
};
