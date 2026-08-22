import { productConfig } from "@/config/product";
import type { ReaderBook, BookPart } from "../model/book";
import type { ReadingLocation } from "../model/reading-position";
import { defaultReaderPreferences, type ReaderPreferences } from "../model/preferences";

type ReaderToolbarProps = {
  book: ReaderBook;
  activePart: BookPart;
  partIndex: number;
  bookmark: ReadingLocation | null;
  settingsOpen: boolean;
  preferences: ReaderPreferences;
  onOpenLibrary: () => void;
  onOpenContents: () => void;
  onNavigatePart: (index: number) => void;
  onSetBookmark: () => void;
  onOpenSummary: () => void;
  onToggleSettings: () => void;
  onChangePreferences: (preferences: ReaderPreferences) => void;
};

export function ReaderToolbar({
  book,
  activePart,
  partIndex,
  bookmark,
  settingsOpen,
  preferences,
  onOpenLibrary,
  onOpenContents,
  onNavigatePart,
  onSetBookmark,
  onOpenSummary,
  onToggleSettings,
  onChangePreferences,
}: ReaderToolbarProps) {
  const bookmarkActionLabel = bookmark
    ? "Move bookmark to current position"
    : "Bookmark current position";

  return (
    <header className="topbar">
      <div className="book-identity">
        <button className="book-mark" onClick={onOpenLibrary} aria-label="Open library">
          {productConfig.builtInBook.initials}
        </button>
        <button className="book-id" onClick={onOpenContents}>
          <span className="eyebrow">{book.title}</span>
          <span className="location">{activePart.label} · {activePart.title}</span>
        </button>
      </div>

      <nav className="part-navigation" aria-label="Part navigation">
        <button type="button" onClick={() => onNavigatePart(partIndex - 1)} disabled={partIndex === 0} aria-label="Previous part" title="Previous part"><span aria-hidden="true">&#8592;</span></button>
        <span className="part-position" aria-live="polite">{partIndex + 1} / {book.parts.length}</span>
        <button type="button" onClick={() => onNavigatePart(partIndex + 1)} disabled={partIndex === book.parts.length - 1} aria-label="Next part" title="Next part"><span aria-hidden="true">&#8594;</span></button>
      </nav>

      <div className="top-actions">
        <button className={`bookmark-action${bookmark ? " has-bookmark" : ""}`} onClick={onSetBookmark} aria-label={bookmarkActionLabel} title={bookmarkActionLabel}><span className="bookmark-action-icon" aria-hidden="true" /></button>
        <button className="memory-button" onClick={onOpenSummary} aria-label="What should I remember?" title="What should I remember?"><span className="memory-spark" aria-hidden="true">✦</span></button>
        <button className="icon-button" onClick={onToggleSettings} aria-label="Reading settings">Aa</button>
      </div>

      {settingsOpen && (
        <div className="settings-card floating-card">
          <div className="card-label">Reading comfort</div>
          <label>Text size <output>{preferences.fontSize}px</output><input type="range" min="18" max="30" value={preferences.fontSize} onChange={(event) => onChangePreferences({ ...preferences, fontSize: Number(event.target.value) })} /></label>
          <label>Line height <output>{preferences.lineHeight.toFixed(2)}</output><input type="range" min="1.3" max="1.9" step=".05" value={preferences.lineHeight} onChange={(event) => onChangePreferences({ ...preferences, lineHeight: Number(event.target.value) })} /></label>
          <label>Page width <output>{preferences.measure}ch</output><input type="range" min="52" max="82" value={preferences.measure} onChange={(event) => onChangePreferences({ ...preferences, measure: Number(event.target.value) })} /></label>
          <button className="quiet-action" onClick={() => onChangePreferences(defaultReaderPreferences)}>Restore calm defaults</button>
        </div>
      )}
    </header>
  );
}
