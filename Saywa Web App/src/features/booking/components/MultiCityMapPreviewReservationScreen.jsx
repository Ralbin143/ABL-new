import { CircularProgress } from "@mui/material";
import {
  DirectionsRenderer,
  GoogleMap,
  Polyline,
  Marker,
  useJsApiLoader,
  MarkerClustererF,
  InfoWindowF,
} from "@react-google-maps/api";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const center = { lat: 39.8283, lng: -98.5795 }; // Default center (Paris)

const libraries = ["places"];

const GREYSCALE_STYLE = [
  { elementType: "geometry", stylers: [{ color: "#212121" }] },
  { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#212121" }] },
  {
    featureType: "administrative",
    elementType: "geometry",
    stylers: [{ color: "#757575" }],
  },
  {
    featureType: "poi",
    elementType: "geometry",
    stylers: [{ color: "#303030" }],
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#181818" }],
  },
  {
    featureType: "poi.park",
    elementType: "labels.text.fill",
    stylers: [{ color: "#616161" }],
  },
  {
    featureType: "road",
    elementType: "geometry.fill",
    stylers: [{ color: "#2c2c2c" }],
  },
  {
    featureType: "road",
    elementType: "geometry.stroke",
    stylers: [{ color: "#373737" }],
  },
  {
    featureType: "road",
    elementType: "labels.text.fill",
    stylers: [{ color: "#8a8a8a" }],
  },
  {
    featureType: "transit",
    elementType: "geometry",
    stylers: [{ color: "#2f3948" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#000000" }],
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [{ color: "#3d3d3d" }],
  },
];

function MultiCityMapPreviewReservationScreen() {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
    libraries: ["places"],
  });

  const mapOptions = {
    language: "en", // Set the desired language code
    region: "us",
  };

  const { locations } = useSelector((state) => state?.locations);

  const [loadinMap, setLoadinMap] = useState(false);

  const [polylinePaths, setPolylinePaths] = useState([]);
  const [directionsResponses, setDirectionsResponses] = useState([]);
  const [markers, setMarkers] = useState([]);
  const [hoverInfo, setHoverInfo] = useState(null); // { position, content }

  const handleClusterMouseOver = (cluster) => {
    const clusterMarkers = cluster.getMarkers();

    // Custom title logic: show first 3 cities in the cluster
    const markerTitles = clusterMarkers.map((m) => m.getTitle());
    let content = "";
    if (markerTitles.length <= 3) {
      content = markerTitles.join(" → \n");
    } else {
      content =
        markerTitles.slice(0, 3).join(" → \n") +
        ` +${markerTitles.length - 3} more`;
    }

    const position = cluster.getCenter();
    setHoverInfo({ position, content });
  };

  const handleClusterMouseOut = () => {
    setHoverInfo(null);
  };

  useEffect(() => {
    if (
      isLoaded &&
      (locations?.source || locations?.multicityData?.length > 0)
    ) {
      loadMapData();
    }
  }, [isLoaded, locations]);

  // Helper function to geocode an address
  const geocodeAddress = (address) =>
    new Promise((resolve, reject) => {
      const geocoder = new window.google.maps.Geocoder();
      geocoder.geocode({ address }, (results, status) => {
        if (status === "OK" && results[0]) {
          const location = results[0].geometry.location;
          resolve({ lat: location.lat(), lng: location.lng() });
        } else {
          reject(`Geocode failed for ${address}: ${status}`);
        }
      });
    });

  const loadMapData = async () => {
    setLoadinMap(true);
    const directionsService = new window.google.maps.DirectionsService();

    // ✅ Prepend source → destination as the first leg
    const locData = [
      { from: locations?.source, to: locations?.destination },
      ...(locations?.multicityData || []),
    ];

    try {
      // Step 1: Geocode all from/to addresses
      const locDataWithCoords = await Promise.all(
        locData.map(async (element) => {
          const fromLocation = await geocodeAddress(element.from);
          const toLocation = await geocodeAddress(element.to);
          return { ...element, fromLocation, toLocation };
        })
      );

      // Step 2: Request directions for each leg
      const directionRequests = locDataWithCoords.map(
        (element) =>
          new Promise((resolve, reject) => {
            directionsService.route(
              {
                origin: element.fromLocation,
                destination: element.toLocation,
                optimizeWaypoints: true,
                provideRouteAlternatives: false,
                avoidFerries: true,
                unitSystem: window.google.maps.UnitSystem.IMPERIAL,
                travelMode: window.google.maps.TravelMode.DRIVING,
              },
              (results, status) => {
                if (status === window.google.maps.DirectionsStatus.OK) {
                  resolve({ results, element });
                } else {
                  reject(
                    `Directions failed for ${element.from} → ${element.to}: ${status}`
                  );
                }
              }
            );
          })
      );

      const allResults = await Promise.all(directionRequests);

      // Step 3: Extract polylines and markers
      const allPolylines = allResults.map((item) =>
        item.results.routes[0].overview_path.map((point) => ({
          lat: point.lat(),
          lng: point.lng(),
        }))
      );

      const allMarkers = allResults.flatMap((item, i) => [
        {
          position: item.element.fromLocation,
          label: `From: ${item.element.from}`,
          key: `from-${i}`,
        },
        {
          position: item.element.toLocation,
          label: `To: ${item.element.to}`,
          key: `to-${i}`,
        },
      ]);

      setPolylinePaths(allPolylines);
      setDirectionsResponses(allResults.map((item) => item.results));
      setMarkers(allMarkers);
      setLoadinMap(false);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    isLoaded && (
      <div>
        {loadinMap ? (
          <div
            style={{
              width: "100%",
              background: "rgb(63, 63, 63)",
              padding: "10px",
              height: "300px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div className="d-flex flex-column align-items-center">
              <CircularProgress style={{ color: "white" }} />
              <div>Initializing map view…</div>
            </div>
          </div>
        ) : (
          <GoogleMap
            center={center}
            zoom={5}
            mapContainerStyle={{ width: "100%", height: "450px" }}
            options={{
              zoomControl: true,
              streetViewControl: true,
              mapTypeControl: false,
              fullscreenControl: false,
              options: mapOptions,
              disableDefaultUI: true,
              styles: GREYSCALE_STYLE,
              gestureHandling: "greedy",
            }}
          >
            {/* Render all polylines */}
            {polylinePaths.map((path, i) => (
              <Polyline
                key={i}
                path={path}
                options={{
                  strokeWeight: 5,
                  strokeOpacity: 1,
                  strokeColor: "#d1d1d1",
                }}
              />
            ))}

            {/* Render all DirectionsRenderer responses without default markers */}
            {directionsResponses.map((res, i) => (
              <DirectionsRenderer
                key={i}
                directions={res}
                options={{
                  suppressMarkers: true,
                  polylineOptions: {
                    strokeColor: "transparent",
                    strokeWeight: 0,
                  },
                }}
              />
            ))}

            {/* Render custom markers */}

            <MarkerClustererF
              options={{
                gridSize: 40,
                minimumClusterSize: 2,
                zoomOnClick: false,
              }}
              onLoad={(clusterer) => {
                if (window.google) {
                  window.google.maps.event.clearListeners(clusterer, "click");

                  // Add your own click listener (optional)
                  clusterer.addListener("click", (cluster) => {
                    console.log(
                      "Cluster clicked, zoom prevented. Markers in cluster:",
                      cluster.getMarkers()
                    );
                    // Do whatever you want here without zooming
                  });
                  clusterer.addListener("mouseover", handleClusterMouseOver);
                  clusterer.addListener("mouseout", handleClusterMouseOut);
                }
              }}
            >
              {(clusterer) =>
                markers.map((m, i) => (
                  <Marker
                    key={m.key}
                    position={m.position}
                    clusterer={clusterer}
                    label={{
                      text: (i + 1).toString(),
                      color: "white",
                      fontSize: "12px",
                      fontWeight: "bold",
                    }}
                    title={`${i + 1}: ${m.label}`} // individual tooltip
                  />
                ))
              }
            </MarkerClustererF>
            {hoverInfo && (
              <InfoWindowF
                position={hoverInfo.position}
                onCloseClick={() => setHoverInfo(null)}
              >
                <div
                  style={{
                    // maxWidth: "200px",
                    // whiteSpace: "nowrap",
                    color: "#000000",
                    // overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {hoverInfo.content}
                </div>
              </InfoWindowF>
            )}
            {/* {markers.map((m, i) => (
            <Marker
              key={m.key}
              position={m.position}
              label={{
                text: (i + 1).toString(),
                color: "white",
                fontSize: "12px",
                fontWeight: "bold",
              }}
            />
          ))} */}
          </GoogleMap>
        )}
      </div>
    )
  );
}

export default MultiCityMapPreviewReservationScreen;
