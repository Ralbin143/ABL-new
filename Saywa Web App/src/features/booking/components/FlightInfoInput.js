import React, { useEffect, useRef, useState } from "react";

/** Keep only a flight code like AA100 from free text or legacy labels. */
export const normalizeFlightNumber = (raw = "") => {
  const text = String(raw || "").trim();
  if (!text) return "";
  const match =
    text.toUpperCase().match(/\b([A-Z]{2})\s*(\d{1,4}[A-Z]?)\b/) ||
    text.toUpperCase().match(/\b([A-Z]{3})\s*(\d{1,4})\b/);
  if (match) return `${match[1]}${match[2]}`;
  const cleaned = text.replace(/\s+/g, "").toUpperCase();
  if (/^[A-Z]{2,3}\d{1,4}[A-Z]?$/.test(cleaned)) return cleaned;
  return cleaned.slice(0, 10);
};

/**
 * Bootstrap-friendly flight number input (AviationStack via API).
 * Stores only the flight code (e.g. AA100).
 */
function FlightInfoInput({
  value = "",
  onChange,
  placeholder = "Flight no. e.g. AA100",
  className = "form-control",
  apiUrl,
  apiKey,
  style,
}) {
  const [options, setOptions] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const timer = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const onDoc = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const search = (query) => {
    if (timer.current) clearTimeout(timer.current);
    if (!query || query.trim().length < 2) {
      setOptions([]);
      setOpen(false);
      return;
    }
    timer.current = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(apiUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(apiKey ? { "x-api-key": apiKey } : {}),
          },
          body: JSON.stringify({ query: query.trim() }),
        });
        const json = await res.json();
        if (!res.ok) {
          console.error("Flight search failed:", json?.message || res.status);
          setOptions([]);
          setOpen(false);
          return;
        }
        const list = json?.data || [];
        setOptions(list);
        setOpen(list.length > 0);
      } catch (err) {
        console.error("Flight search error:", err);
        setOptions([]);
      } finally {
        setLoading(false);
      }
    }, 400);
  };

  const commitTyping = (raw) => {
    const cleaned = String(raw || "")
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 10);
    onChange?.(cleaned);
  };

  const commitFinal = (raw) => {
    onChange?.(normalizeFlightNumber(raw));
  };

  return (
    <div ref={wrapRef} style={{ position: "relative", width: "100%", ...style }}>
      <input
        type="text"
        className={className}
        value={value || ""}
        placeholder={placeholder}
        autoComplete="off"
        onChange={(e) => {
          commitTyping(e.target.value);
          search(e.target.value);
        }}
        onBlur={() => {
          if (value) commitFinal(value);
        }}
        onFocus={() => options.length > 0 && setOpen(true)}
      />
      {loading ? (
        <small style={{ position: "absolute", right: 10, top: 8, color: "#888" }}>
          Searching…
        </small>
      ) : null}
      {open && options.length > 0 ? (
        <div
          style={{
            position: "absolute",
            zIndex: 1200,
            left: 0,
            right: 0,
            top: "100%",
            marginTop: 4,
            maxHeight: 220,
            overflowY: "auto",
            background: "#fff",
            border: "1px solid #ddd",
            borderRadius: 8,
            boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
          }}
        >
          {options.map((opt, i) => {
            const code =
              opt.flight_iata ||
              normalizeFlightNumber(opt.value || opt.label);
            return (
              <button
                key={`${code}-${i}`}
                type="button"
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  border: "none",
                  background: "transparent",
                  padding: "10px 12px",
                  cursor: "pointer",
                  fontSize: 13,
                  borderBottom: "1px solid #f0f0f0",
                }}
                onClick={() => {
                  commitFinal(code);
                  setOpen(false);
                }}
              >
                <strong>{code}</strong>
                <div style={{ color: "#666", fontSize: 12 }}>
                  {opt.label || opt.value}
                </div>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

export default FlightInfoInput;
