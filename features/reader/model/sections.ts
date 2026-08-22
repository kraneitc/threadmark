import type { BookBlock } from "./book.ts";

export function splitPartSections(blocks: BookBlock[]) {
  const sections: BookBlock[][] = [];
  let current: BookBlock[] = [];
  for (const block of blocks) {
    if (block.type === "break" && current.some((item) => item.type === "p")) {
      sections.push(current);
      current = [block];
    } else {
      current.push(block);
    }
  }
  if (current.length || sections.length === 0) sections.push(current);
  return sections;
}
