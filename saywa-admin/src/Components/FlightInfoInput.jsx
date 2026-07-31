import React, { useEffect, useRef, useState } from "react";
import { AutoComplete, Spin, message } from "antd";
import { instance } from "../Const/ApiHeader";
import { FLIGHTS_SEARCH } from "../Const/ApiConst";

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
 * AviationStack-backed flight number input for admin.
 * Stores only the flight code (e.g. AA100), not full track details.
 */
function FlightInfoInput({
  value = "",
  onChange,
  placeholder = "Flight no. e.g. AA100",
  className,
  style,
  size,
  disabled,
}) {
  const [options, setOptions] = useState([]);
  const [fetching, setFetching] = useState(false);
  const timer = useRef(null);

  const search = (query) => {
    if (timer.current) clearTimeout(timer.current);
    if (!query || query.trim().length < 2) {
      setOptions([]);
      return;
    }
    timer.current = setTimeout(async () => {
      setFetching(true);
      try {
        const res = await instance.post(FLIGHTS_SEARCH, { query: query.trim() });
        const list = (res.data?.data || []).map((item, i) => {
          const code =
            item.flight_iata ||
            normalizeFlightNumber(item.value || item.label) ||
            `opt-${i}`;
          return {
            value: code,
            label: (
              <div style={{ fontSize: 13 }}>
                <strong>{code}</strong>
                <div style={{ color: "#888", fontSize: 12 }}>
                  {item.label}
                </div>
              </div>
            ),
          };
        });
        setOptions(list);
        if (!list.length) {
          message.info("No flights found for that code", 1.5);
        }
      } catch (err) {
        setOptions([]);
        message.error(
          err?.response?.data?.message || "Flight lookup failed. Is the API running?"
        );
      } finally {
        setFetching(false);
      }
    }, 400);
  };

  useEffect(() => () => timer.current && clearTimeout(timer.current), []);

  return (
    <AutoComplete
      className={className}
      style={{ width: "100%", ...style }}
      value={value}
      options={options}
      onSearch={search}
      onChange={(val) => {
        // Collect flight number only (letters + digits)
        const cleaned = String(val || "")
          .toUpperCase()
          .replace(/[^A-Z0-9]/g, "")
          .slice(0, 10);
        onChange?.(cleaned);
      }}
      onSelect={(val) => onChange?.(normalizeFlightNumber(val))}
      onBlur={() => {
        if (value) onChange?.(normalizeFlightNumber(value));
      }}
      placeholder={placeholder}
      size={size}
      disabled={disabled}
      allowClear
      filterOption={false}
      notFoundContent={fetching ? <Spin size="small" /> : "Type a flight code"}
    />
  );
}

export default FlightInfoInput;
