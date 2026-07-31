import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
import React, { useRef } from "react";

const libraries = ["places"];

function SignUpAutoCompleteWidget({ value, onChange, placeholder }) {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
    libraries,
  });

  const streetRef = useRef(null); // will store Autocomplete instance

  const onLoad = (autocomplete) => {
    streetRef.current = autocomplete; // store Google Autocomplete instance
  };

  const onPlaceChanged = () => {
    if (!streetRef.current) return;

    const place = streetRef.current.getPlace();
    if (!place.address_components) return;

    let streetNumber = "";
    let route = "";
    let cityVal = "";
    let stateVal = "";
    let zipVal = "";

    place.address_components.forEach((component) => {
      const types = component.types;

      if (types.includes("street_number")) {
        streetNumber = component.long_name;
      }

      if (types.includes("route")) {
        route = component.long_name;
      }

      if (types.includes("locality")) {
        cityVal = component.long_name;
      }

      if (types.includes("administrative_area_level_1")) {
        stateVal = component.short_name;
      }

      if (types.includes("postal_code")) {
        zipVal = component.long_name;
      }

      if (types.includes("postal_code_suffix") && zipVal) {
        zipVal = `${zipVal}-${component.long_name}`;
      }

      if (types.includes("postal_town") && !cityVal) {
        cityVal = component.long_name;
      }
    });

    onChange({
      streetVal: `${streetNumber} ${route}`.trim(),
      city: cityVal,
      state: stateVal,
      zip: zipVal,
    });
  };

  return (
    isLoaded && (
      <div>
        <Autocomplete
          fields={["address_components", "formatted_address", "geometry"]}
          onLoad={onLoad}
          onPlaceChanged={onPlaceChanged}
          options={{
            types: ["address"],
            //   componentRestrictions: { country: ["us", "ca", "cr"] },
          }}
        >
          <input
            type="text"
            className="emptyInput p-2"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
          />
        </Autocomplete>
      </div>
    )
  );
}

export default SignUpAutoCompleteWidget;

// import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
// import React, { useRef, useState } from "react";

// const libraries = ["places"];
// function SignUpAutoCompleteWidget({ value, onChange, placeholder }) {
//   const { isLoaded } = useJsApiLoader({
//     googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
//     libraries: libraries,
//   });

//   const streetRef = useRef(null);

//   const onLoad = (autocomplete) => {
//     streetRef.current = autocomplete;
//   };

//   const onchangeAction = () => {
//     const place = streetRef.current.getPlace();
//     if (!place.address_components) return;

//     let cityVal = "";
//     let stateVal = "";
//     let zipVal = "";

//     console.log(place);
//   };

//   const onPlaceChanged = () => {
//     if (!streetRef.current) return;

//     const place = streetRef.current.getPlace();

//     if (!place.address_components) return;

//     let cityVal = "";
//     let stateVal = "";
//     let zipVal = "";

//     place.address_components.forEach((component) => {
//       const types = component.types;

//       if (types.includes("locality")) {
//         cityVal = component.long_name;
//       }

//       if (types.includes("administrative_area_level_1")) {
//         stateVal = component.short_name;
//       }

//       if (types.includes("postal_code")) {
//         zipVal = component.long_name;
//       }

//       // fallback if locality missing
//       if (types.includes("postal_town") && !cityVal) {
//         cityVal = component.long_name;
//       }
//     });

//     console.log("City:", cityVal);
//     console.log("State:", stateVal);
//     console.log("Zip:", zipVal);
//   };

//   return (
//     isLoaded && (
//       <div>
//         <Autocomplete
//           disablePortal
//           onLoad={onLoad}
//           onPlaceChanged={onPlaceChanged}
//           options={{
//             componentRestrictions: { country: ["us", "ca", "cr"] },
//           }}
//         >
//           <input
//             type="text"
//             className="emptyInput p-2"
//             value={value}
//             ref={streetRef}
//             onBlur={onchangeAction}
//             onChange={onChange}
//             placeholder={placeholder}
//           />
//         </Autocomplete>
//       </div>
//     )
//   );
// }

// export default SignUpAutoCompleteWidget;
