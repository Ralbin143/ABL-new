import { Badge, Button, Descriptions, Modal, Spin, Tag, message } from "antd";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { updateSingleTripFlightInfoSliceItem } from "../../store/SingleTrips/SingleTripSlice";
import { useParams } from "react-router-dom";
import FlightInfoInput, {
  normalizeFlightNumber,
} from "../../Components/FlightInfoInput";
import { instance } from "../../Const/ApiHeader";
import { FLIGHTS_SEARCH, FLIGHTS_TRACK } from "../../Const/ApiConst";

const statusColor = (status) => {
  const s = String(status || "").toLowerCase();
  if (s === "active") return "processing";
  if (s === "landed") return "success";
  if (s === "scheduled") return "blue";
  if (s === "cancelled") return "error";
  if (s === "diverted" || s === "incident") return "warning";
  return "default";
};

function UpdateTripFlightInfoContainer({ data }) {
  const dispatch = useDispatch();
  const params = useParams();

  const [isSaving, setIsSaving] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [trackerOpen, setTrackerOpen] = useState(false);
  const [flightInfo, setFlightInfo] = useState("");
  const [liveStatus, setLiveStatus] = useState(null);
  const [trackData, setTrackData] = useState(null);
  const [loadingStatus, setLoadingStatus] = useState(false);
  const [loadingTracker, setLoadingTracker] = useState(false);

  const updateButtonStyle = {
    borderRadius: "10px",
    padding: "0 8px",
    border: "1px solid #cf1322",
    color: "#cf1322",
    cursor: "pointer",
    textAlign: "center",
    fontSize: 12,
    lineHeight: "24px",
  };

  const trackerButtonStyle = {
    borderRadius: "10px",
    padding: "0 8px",
    border: "1px solid #1677ff",
    color: "#1677ff",
    cursor: "pointer",
    textAlign: "center",
    fontSize: 12,
    lineHeight: "24px",
    background: "#e6f4ff",
  };

  const fetchTrackPayload = async (flightCode) => {
    const code = normalizeFlightNumber(flightCode) || String(flightCode || "").trim();
    if (!code || code.length < 2) {
      throw new Error("Add a flight number like AA100 first.");
    }

    // Prefer /track; fall back to /search if track route is unavailable (old API process)
    try {
      const res = await instance.post(FLIGHTS_TRACK, {
        flightInformation: code,
        query: code,
        flight_iata: code,
      });
      if (res.data?.data) return res.data;
      // Empty track result — try search as backup
    } catch (err) {
      // 401 HTML catch-all when /track is missing on running server
      const status = err?.response?.status;
      if (status && status !== 404 && status !== 401 && status !== 405) {
        throw err;
      }
    }

    const searchRes = await instance.post(FLIGHTS_SEARCH, { query: code });
    const list = searchRes.data?.data || [];
    const match =
      list.find(
        (f) =>
          normalizeFlightNumber(f.flight_iata || f.value || "") === code ||
          String(f.flight_iata || "").toUpperCase() === code.toUpperCase()
      ) || list[0];

    if (!match) {
      return {
        flight_iata: code,
        data: null,
        alternatives: [],
        message: `No live data found for ${code}`,
      };
    }

    // Search may return full legacy label in value — prefer structured fields
    const primary = {
      ...match,
      flight_iata: match.flight_iata || code,
      status: match.status || "unknown",
      airline: match.airline || "",
      departure: match.departure || {},
      arrival: match.arrival || {},
      live: match.live || null,
    };

    return {
      flight_iata: code,
      data: primary,
      alternatives: list.slice(1),
    };
  };

  const loadLiveStatus = async (silent = true) => {
    const query = data?.flightInformation;
    if (!query || String(query).trim().length < 2) {
      setLiveStatus(null);
      return;
    }
    setLoadingStatus(true);
    try {
      const payload = await fetchTrackPayload(query);
      setLiveStatus(payload?.data || null);
      if (!silent && !payload?.data) {
        message.info(payload?.message || "No live flight data");
      }
    } catch (err) {
      setLiveStatus(null);
      if (!silent) {
        message.error(err?.response?.data?.message || err.message || "Could not load flight status");
      }
    } finally {
      setLoadingStatus(false);
    }
  };

  useEffect(() => {
    loadLiveStatus(true);
    // eslint-disable-next-line
  }, [data?.flightInformation]);

  const openModal = () => {
    setIsModalOpen(true);
    setFlightInfo(normalizeFlightNumber(data?.flightInformation || ""));
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const updateFligthInfo = () => {
    const flightNo = normalizeFlightNumber(flightInfo);
    setIsSaving(true);
    setFlightInfo(flightNo);
    dispatch(
      updateSingleTripFlightInfoSliceItem({
        tripId: params?.id,
        tripItemId: data?._id,
        flightInfo: flightNo,
      })
    );
    setIsModalOpen(false);
    setIsSaving(false);
  };

  const openTracker = async () => {
    const flightCode = normalizeFlightNumber(data?.flightInformation || "");
    if (!flightCode && !data?.flightInformation) {
      message.warning("Add a flight number before tracking");
      return;
    }
    setTrackerOpen(true);
    setLoadingTracker(true);
    try {
      const payload = await fetchTrackPayload(
        flightCode || data.flightInformation
      );
      setTrackData(payload);
      setLiveStatus(payload?.data || null);
      if (!payload?.data) {
        message.info(payload?.message || "No live flight data found");
      }
    } catch (err) {
      setTrackData(null);
      message.error(
        err?.response?.data?.message || err.message || "Flight tracker failed"
      );
    } finally {
      setLoadingTracker(false);
    }
  };

  const flight = trackData?.data || liveStatus;

  return (
    <div className="d-flex flex-column" style={{ minWidth: 180 }}>
      <div>
        <small>Flight no.</small>
        <div style={{ fontSize: 15, fontWeight: 600 }}>
          {isSaving
            ? "Updating..."
            : normalizeFlightNumber(data?.flightInformation) || "—"}
        </div>
        {liveStatus?.airline || liveStatus?.departure?.iata ? (
          <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>
            {[
              liveStatus?.airline,
              liveStatus?.departure?.iata &&
                liveStatus?.arrival?.iata &&
                `${liveStatus.departure.iata} → ${liveStatus.arrival.iata}`,
            ]
              .filter(Boolean)
              .join(" · ")}
          </div>
        ) : null}
        <div className="mt-1 d-flex align-items-center gap-2 flex-wrap">
          <small className="text-secondary">Current status:</small>
          {loadingStatus ? (
            <Spin size="small" />
          ) : liveStatus?.status ? (
            <Tag color={statusColor(liveStatus.status)}>
              {String(liveStatus.status).toUpperCase()}
            </Tag>
          ) : data?.flightInformation ? (
            <Tag>Unavailable</Tag>
          ) : (
            <Tag>No flight set</Tag>
          )}
        </div>
      </div>

      <div className="d-flex gap-2 mt-2 flex-wrap">
        {!isSaving && (
          <div style={updateButtonStyle} onClick={openModal}>
            Update
          </div>
        )}
        <div style={trackerButtonStyle} onClick={openTracker}>
          Flight Tracker
        </div>
      </div>

      <Modal
        centered
        open={isModalOpen}
        onCancel={closeModal}
        title="Update flight number"
        okText="Update"
        onOk={updateFligthInfo}
      >
        <div>
          <small>Flight no.</small>
          <FlightInfoInput
            value={flightInfo}
            onChange={setFlightInfo}
            placeholder="Flight no. e.g. AA100"
          />
        </div>
      </Modal>

      <Modal
        centered
        open={trackerOpen}
        onCancel={() => setTrackerOpen(false)}
        title={
          <div className="d-flex align-items-center gap-2">
            <span>Flight Tracker</span>
            {flight?.status ? (
              <Badge
                status={statusColor(flight.status) === "processing" ? "processing" : "default"}
                text={
                  <Tag color={statusColor(flight.status)}>
                    {String(flight.status).toUpperCase()}
                  </Tag>
                }
              />
            ) : null}
          </div>
        }
        footer={[
          <Button key="refresh" onClick={openTracker} loading={loadingTracker}>
            Refresh
          </Button>,
          <Button key="close" type="primary" onClick={() => setTrackerOpen(false)}>
            Close
          </Button>,
        ]}
        width={720}
      >
        {loadingTracker ? (
          <div className="text-center py-4">
            <Spin />
            <div className="mt-2 text-secondary">Fetching live flight data…</div>
          </div>
        ) : flight ? (
          <div>
            <Descriptions bordered size="small" column={2}>
              <Descriptions.Item label="Flight" span={1}>
                <strong>{flight.flight_iata || "—"}</strong>
              </Descriptions.Item>
              <Descriptions.Item label="Airline" span={1}>
                {flight.airline || "—"}
              </Descriptions.Item>
              <Descriptions.Item label="Status" span={2}>
                <Tag color={statusColor(flight.status)}>
                  {String(flight.status || "unknown").toUpperCase()}
                </Tag>
                {flight.flight_date ? (
                  <span className="ms-2 text-secondary">Date: {flight.flight_date}</span>
                ) : null}
              </Descriptions.Item>
              <Descriptions.Item label="Departure" span={2}>
                <div>
                  <strong>
                    {flight.departure?.iata || "—"} · {flight.departure?.airport || ""}
                  </strong>
                </div>
                <div>Time: {flight.departure?.scheduled_display || "—"}</div>
                <div>
                  Terminal: {flight.departure?.terminal || "—"} · Gate:{" "}
                  {flight.departure?.gate || "—"}
                </div>
                {flight.departure?.delay != null ? (
                  <div>Delay: {flight.departure.delay} min</div>
                ) : null}
              </Descriptions.Item>
              <Descriptions.Item label="Arrival" span={2}>
                <div>
                  <strong>
                    {flight.arrival?.iata || "—"} · {flight.arrival?.airport || ""}
                  </strong>
                </div>
                <div>Time: {flight.arrival?.scheduled_display || "—"}</div>
                <div>
                  Terminal: {flight.arrival?.terminal || "—"} · Gate:{" "}
                  {flight.arrival?.gate || "—"}
                  {flight.arrival?.baggage
                    ? ` · Baggage: ${flight.arrival.baggage}`
                    : ""}
                </div>
                {flight.arrival?.delay != null ? (
                  <div>Delay: {flight.arrival.delay} min</div>
                ) : null}
              </Descriptions.Item>
              {flight.live ? (
                <Descriptions.Item label="Live position" span={2}>
                  Lat {flight.live.latitude ?? "—"}, Lon {flight.live.longitude ?? "—"}
                  {flight.live.altitude != null
                    ? ` · Alt ${Math.round(flight.live.altitude)}`
                    : ""}
                  {flight.live.speed_horizontal != null
                    ? ` · Speed ${Math.round(flight.live.speed_horizontal)}`
                    : ""}
                  {flight.live.is_ground != null
                    ? ` · ${flight.live.is_ground ? "On ground" : "In air"}`
                    : ""}
                </Descriptions.Item>
              ) : (
                <Descriptions.Item label="Live position" span={2}>
                  Not available for this flight right now
                </Descriptions.Item>
              )}
            </Descriptions>

            {trackData?.alternatives?.length ? (
              <div className="mt-3">
                <small className="text-secondary">Other matches</small>
                {trackData.alternatives.map((alt, i) => (
                  <div key={i} style={{ fontSize: 12, marginTop: 4 }}>
                    <Tag color={statusColor(alt.status)}>{alt.status}</Tag>
                    {alt.label}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="text-secondary">
            {trackData?.message ||
              "No tracker data. Ensure flight info contains a code like AA100."}
          </div>
        )}
      </Modal>
    </div>
  );
}

export default UpdateTripFlightInfoContainer;
