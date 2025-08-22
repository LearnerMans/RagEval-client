import React, { useCallback, useMemo, useRef, useState } from "react";
import { Upload, Trash2, Link as LinkIcon, X, Check, AlertCircle, Loader2 } from "lucide-react";

//
// AddCorpus
// - Fully interactive mock of the UI in the screenshot
// - Drag & drop file area with validation, fake upload progress, remove
// - URLs textarea that parses on-the-fly; chips with validation & removal
// - Submit button enabled only when there is at least one valid input
// - Colors follow the provided guide via CSS variables below
// - Border radius uses 12 for cards, 8 for chips/inputs
//

const palette = {
  blue: "#2A4759",
  blueButton: "#528AAD",
  blueDark: "#101C23",
  grey900: "#F1F3F4", // light page bg
  grey800: "#D4DADE",
  grey700: "#A9B5BC",
  grey500: "#6F8390",
  grey400: "#596973",
  grey300: "#5D6E79",
  grey200: "#3A444B",
  grey100: "#1F2528",
  exp: "#E7E4E7",
};

// Utility helpers
const fmtBytes = (n) => {
  if (n < 1024) return `${n} B`;
  const units = ["KB", "MB", "GB", "TB"]; let u = -1; do { n /= 1024; ++u; } while (n >= 1024 && u < units.length - 1);
  return `${n.toFixed(n >= 100 ? 0 : n >= 10 ? 1 : 2)} ${units[u]}`;
};
const uid = () => Math.random().toString(36).slice(2, 9);

const MAX_FILES = 20;
const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB per file (demo)

export default function AddCorpus({onNavigate, projectId}) {
  const [files, setFiles] = useState([]); // {id, file, progress, error}
  const [isDragging, setDragging] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [urls, setUrls] = useState([]); // {id, href, valid}
  const inputRef = useRef(null);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null); // {title, desc, ok}

  const pageStyles = useMemo(
    () => ({
      "--bg-page": palette.grey900,
      "--bg-card": palette.exp,
      "--card-ring": palette.grey800,
      "--text-main": palette.grey100,
      "--muted": palette.grey500,
      "--muted-2": palette.grey700,
      "--accent": palette.blueButton,
      "--accent-dark": palette.blueDark,
      "--chip": palette.grey800,
      "--chip-text": palette.grey100,
      "--danger": "#b91c1c",
      "--ok": "#166534",
      "--shadow": "0 10px 24px rgba(16,28,35,0.12)",
    }),
    []
  );

  const addFiles = useCallback((list) => {
    const arr = Array.from(list || []);
    if (!arr.length) return;
    setFiles((prev) => {
      const left = Math.max(0, MAX_FILES - prev.length);
      const picked = arr.slice(0, left).map((f) => ({ id: uid(), file: f, progress: 0 }));
      const next = [...prev, ...picked];
      // fake upload progress
      picked.forEach((item) => {
        if (item.file.size > MAX_FILE_SIZE) {
          item.error = `Too large (>${fmtBytes(MAX_FILE_SIZE)})`;
          item.progress = 0;
          return;
        }
        const step = () => {
          setFiles((cur) =>
            cur.map((c) => (c.id === item.id ? { ...c, progress: Math.min(100, (c.progress || 0) + 7 + Math.random() * 10) } : c))
          );
        };
        const int = setInterval(() => {
          const itemNow = next.find((n) => n.id === item.id) || item;
          if ((itemNow.progress || 0) >= 100) return clearInterval(int);
          step();
        }, 120);
        setTimeout(() => clearInterval(int), 3000 + Math.random() * 1000);
      });
      return next;
    });
  }, []);

  const removeFile = (id) => setFiles((prev) => prev.filter((f) => f.id !== id));

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const parseUrls = useCallback(
    (text) => {
      const tokens = text
        .split(/\s|,|\n|\r/g)
        .map((t) => t.trim())
        .filter(Boolean);
      const existing = new Set(urls.map((u) => u.href));
      const next = [];
      for (const t of tokens) {
        let href = t;
        if (!/^https?:\/\//i.test(href)) href = `https://${href}`; // be forgiving
        let valid = true;
        try { new URL(href); } catch { valid = false; }
        if (!existing.has(href)) next.push({ id: uid(), href, valid });
      }
      return next;
    },
    [urls]
  );

  const addFromInput = () => {
    if (!urlInput.trim()) return;
    const more = parseUrls(urlInput);
    setUrls((prev) => [...prev, ...more]);
    setUrlInput("");
  };

  const removeUrl = (id) => setUrls((prev) => prev.filter((u) => u.id !== id));
  const clearInvalid = () => setUrls((prev) => prev.filter((u) => u.valid));

  const validCount = useMemo(() => urls.filter((u) => u.valid).length, [urls]);
  const ready = files.length > 0 || validCount > 0;

  const handleSubmit = async () => {
    if (!ready) return;
    setSubmitting(true);
    try {
      const { corpusAPI } = await import("../services/api");
      const payload = {
        projectId,
        files: files.map((f) => f.file),
        urls: urls.filter((u) => u.valid).map((u) => u.href),
      };
      const res = await corpusAPI.ingestCorpus(payload);
      setToast({
        title: "Corpus configured",
        desc: `Created corpus ${res.corpus_id}. Files: ${res.created_file_items}, URLs: ${res.created_url_items}`,
        ok: true,
      });
      setFiles([]);
      setUrls([]);
      setUrlInput("");
    } catch (e) {
      setToast({
        title: "Failed to configure corpus",
        desc: e?.message || String(e),
        ok: false,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const resetAll = () => {
    setFiles([]);
    setUrls([]);
    setUrlInput("");
  };

  return (
    <div
      className="min-h-screen w-full px-5 md:px-8 pb-10"
      style={{ backgroundColor: "var(--bg-page)", color: "var(--text-main)", ...pageStyles }}
    >
      {/* Breadcrumbs */}
      <nav className="pt-5 text-sm" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-[13px]" style={{ color: palette.grey400 }}>
          <li onClick={onNavigate} className="hover:underline cursor-pointer">Home</li>
          <li aria-hidden>→</li>
          <li className="font-medium" style={{ color: palette.grey300 }}>ProjectName</li>
        </ol>
      </nav>

      {/* Title */}
      <h1 className="text-center mt-10 text-lg md:text-xl" style={{ color: palette.grey100 }}>
        This project has no corpus as of yet. You can configure one below
      </h1>

      {/* Card */}
      <section
        className="mt-8 mx-auto max-w-5xl rounded-2xl p-6 md:p-7 shadow-xl"
        style={{ backgroundColor: "var(--bg-card)", boxShadow: "var(--shadow)", border: `1px solid var(--card-ring)` }}
        role="region"
        aria-label="Corpus configuration"
      >
        <p className="text-base font-medium" style={{ color: palette.grey300 }}>
          You can either upload a file or add URL’s
        </p>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Files */}
          <div>
            <h2 className="mb-2 text-[15px] font-semibold" style={{ color: palette.grey300 }}>Files</h2>
            <div
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              className="rounded-xl h-64 md:h-72 p-4 flex flex-col items-center justify-center text-center transition-all"
              style={{
                backgroundColor: "#F6F8FA",
                outline: isDragging ? `2px dashed ${palette.blueButton}` : `1px dashed ${palette.grey800}`,
              }}
            >
              <input
                ref={inputRef}
                type="file"
                multiple
                className="hidden"
                onChange={(e) => addFiles(e.target.files)}
              />

              <button
                onClick={() => inputRef.current?.click()}
                className="px-5 py-2 rounded-xl font-semibold shadow-md active:translate-y-[1px]"
                style={{ backgroundColor: "var(--accent)", color: "white", boxShadow: "0 6px 0 rgba(16,28,35,0.25)" }}
              >
                <span className="inline-flex items-center gap-2"><Upload size={18}/> Upload</span>
              </button>

              <p className="mt-3 text-xs" style={{ color: palette.grey500 }}>Drag & drop files here (max {MAX_FILES}, {fmtBytes(MAX_FILE_SIZE)} each)</p>
            </div>

            {/* File list */}
            {files.length > 0 && (
              <ul className="mt-4 space-y-2" aria-label="Selected files">
                {files.map((f) => (
                  <li key={f.id} className="flex items-center justify-between gap-3 rounded-lg p-2" style={{ background: "#F8FAFB", border: `1px solid ${palette.grey800}` }}>
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="size-9 rounded-md flex items-center justify-center" style={{ background: palette.blueDark, color: "white" }}>
                        <Upload size={16} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13px] truncate" title={f.file.name} style={{ color: palette.grey100 }}>{f.file.name}</div>
                        <div className="text-[12px]" style={{ color: palette.grey500 }}>{fmtBytes(f.file.size)}</div>
                        {/* progress */}
                        <div className="h-1 rounded mt-1 overflow-hidden" style={{ background: palette.grey800 }}>
                          <div className="h-full" style={{ width: `${f.progress || 0}%`, background: palette.blueButton, transition: "width .2s" }} />
                        </div>
                        {f.error && (
                          <div className="mt-1 text-[12px] flex items-center gap-1" style={{ color: "var(--danger)" }}>
                            <AlertCircle size={14}/> {f.error}
                          </div>
                        )}
                      </div>
                    </div>
                    <button
                      className="p-2 rounded-md hover:opacity-80"
                      onClick={() => removeFile(f.id)}
                      aria-label={`Remove ${f.file.name}`}
                      style={{ background: "white", border: `1px solid ${palette.grey800}` }}
                    >
                      <Trash2 size={16} style={{ color: palette.grey400 }} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* URLs */}
          <div className="flex flex-col">
            <h2 className="mb-2 text-[15px] font-semibold" style={{ color: palette.grey300 }}>URL’s</h2>
            <textarea
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onKeyDown={(e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "enter") addFromInput(); }}
              placeholder="https://example.com\nhttps://another.example/page"
              className="flex-1 min-h-64 md:min-h-72 rounded-xl p-4 text-[14px] outline-none"
              style={{
                background: "#F6F8FA",
                border: `1px solid ${palette.grey800}`,
                color: palette.grey100,
              }}
              aria-label="Paste URLs, one per line"
            />
            <div className="mt-2 flex items-center gap-2 flex-wrap">
              <button
                onClick={addFromInput}
                className="px-3 py-1.5 rounded-lg text-[13px] font-semibold"
                style={{ background: palette.blueButton, color: "white" }}
              >
                Add URL(s)
              </button>
              <span className="text-[12px]" style={{ color: palette.grey500 }}>Press ⌘/Ctrl + Enter to add</span>
            </div>

            {/* URL chips */}
            {urls.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {urls.map((u) => (
                  <span key={u.id} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[12px]"
                    style={{ background: "var(--chip)", color: "var(--chip-text)", border: `1px solid ${u.valid ? "transparent" : "var(--danger)"}` }}
                    title={u.href}
                  >
                    <LinkIcon size={14} />
                    <span className="max-w-[220px] truncate">{u.href}</span>
                    {!u.valid && <span className="ml-1 px-1 rounded" style={{ background: "var(--danger)" }}>invalid</span>}
                    <button
                      className="ml-1 p-0.5 rounded hover:opacity-90"
                      aria-label={`Remove ${u.href}`}
                      onClick={() => removeUrl(u.id)}
                      style={{ background: "rgba(255,255,255,0.1)" }}
                    >
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {urls.some((u) => !u.valid) && (
              <button onClick={clearInvalid} className="mt-2 inline-flex items-center gap-1 text-[12px] underline"
                style={{ color: "var(--danger)" }}>
                <AlertCircle size={14}/> Remove all invalid
              </button>
            )}
          </div>
        </div>

        {/* Footer actions */}
        <div className="mt-6 flex items-center justify-between">
          <button onClick={resetAll} className="text-[13px] underline" style={{ color: palette.grey400 }}>Reset</button>

          <button
            onClick={handleSubmit}
            disabled={!ready || submitting}
            className="px-4 py-2 rounded-xl font-semibold inline-flex items-center gap-2 disabled:opacity-60"
            style={{ background: "var(--accent)", color: "white" }}
          >
            {submitting ? (<><Loader2 className="animate-spin" size={16}/> Submitting…</>) : (<>Submit</>)}
          </button>
        </div>
      </section>

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 rounded-xl p-4 shadow-lg"
          style={{ background: "#FFFFFF", border: `1px solid ${palette.grey800}`, color: palette.grey100 }}
        >
          <div className="flex items-center gap-2 text-sm font-semibold">
            {toast.ok ? <Check size={16} color="var(--ok)"/> : <AlertCircle size={16} color="var(--danger)"/>}
            {toast.title}
          </div>
          {toast.desc && <div className="text-[12px] mt-1" style={{ color: palette.grey500 }}>{toast.desc}</div>}
          <button onClick={() => setToast(null)} className="mt-2 text-[12px] underline" style={{ color: palette.grey400 }}>Dismiss</button>
        </div>
      )}
    </div>
  );
}


