import { productConfig } from "@/config/product";
import type { Recap } from "@/content/before-we-were-us/recaps";
import type { RefObject } from "react";
import type { ReaderBook } from "../model/book";
import { formatSupport } from "../epub/parse-epub";

function Scrim({ label, onClose }: { label: string; onClose: () => void }) {
  return <button type="button" className="scrim" aria-label={label} onClick={onClose} />;
}

export function MemoryDrawer({
  open,
  welcome,
  recap,
  onClose,
}: {
  open: boolean;
  welcome: boolean;
  recap: Recap;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <>
      <Scrim label="Close summary" onClose={onClose} />
      <aside className="memory-drawer open" aria-live="polite">
        <button className="drawer-close" onClick={onClose} aria-label="Close summary">×</button>
        <p className="kicker">{welcome ? "Welcome back" : "A quiet reminder"}</p>
        <h2>{recap.title}</h2>
        <p className="memory-lead">{recap.lead}</p>
        <div className="memory-section"><h3>Keep these close</h3>{recap.remember.map((item) => <p key={item}>{item}</p>)}</div>
        <div className="memory-section people"><h3>People in the room</h3>{recap.people.map((item) => <p key={item}>{item}</p>)}</div>
        <button className="return-button" onClick={onClose}>Return to the story</button>
      </aside>
    </>
  );
}

export function ContentsDrawer({
  book,
  currentPartIndex,
  onNavigate,
  onClose,
}: {
  book: ReaderBook;
  currentPartIndex: number;
  onNavigate: (index: number) => void;
  onClose: () => void;
}) {
  return (
    <>
      <Scrim label="Close contents" onClose={onClose} />
      <aside className="left-drawer">
        <button className="drawer-close" onClick={onClose} aria-label="Close contents">×</button>
        <p className="kicker">Contents</p>
        <h2>{book.title}</h2>
        <nav>{book.parts.map((part, index) => <button className={index === currentPartIndex ? "current" : ""} key={part.id} onClick={() => onNavigate(index)}><span>{String(index + 1).padStart(2, "0")}</span><b>{part.title}</b></button>)}</nav>
      </aside>
    </>
  );
}

export function LibraryDialog({
  book,
  fileRef,
  importError,
  onImport,
  onReturnToBuiltIn,
  onClose,
}: {
  book: ReaderBook;
  fileRef: RefObject<HTMLInputElement | null>;
  importError: string;
  onImport: (file?: File) => void;
  onReturnToBuiltIn: () => void;
  onClose: () => void;
}) {
  return (
    <>
      <Scrim label="Close library" onClose={onClose} />
      <section className="library-modal" aria-label="Book library">
        <button className="drawer-close" onClick={onClose} aria-label="Close library">×</button>
        <p className="kicker">Your reading room</p>
        <h2>Open another book</h2>
        <p className="modal-copy">EPUB is fully supported in this first release. The format shelf is already shaped for the readers that come next.</p>
        <button className="import-button" onClick={() => fileRef.current?.click()}>Choose an EPUB</button>
        <input ref={fileRef} hidden type="file" accept=".epub,application/epub+zip" onChange={(event) => onImport(event.target.files?.[0])} />
        {importError && <p className="import-error">{importError}</p>}
        <div className="format-grid">{formatSupport.map((format) => <div className={format.status} key={format.extension}><span>{format.extension}</span><b>{format.label}</b><small>{format.status === "available" ? "Ready now" : "Adapter ready"}</small></div>)}</div>
        {book.title !== productConfig.builtInBook.title && <button className="quiet-action" onClick={onReturnToBuiltIn}>Return to {productConfig.builtInBook.title}</button>}
        <a className="download-link" href={productConfig.builtInBook.epubPath} download>Download this manuscript as EPUB</a>
      </section>
    </>
  );
}
