import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  ALL_ACTIVE_PACKAGE_SLICE_ITEM,
  ALL_PACKAGE_SLICE_ITEM,
} from "../../store/Packages/PackageSlice";
import { useSelector } from "react-redux";

function TripPackageComponent({ onClick }) {
  const dispatch = useDispatch();

  const { packageList } = useSelector((state) => state?.packages);

  useEffect(() => {
    dispatch(ALL_ACTIVE_PACKAGE_SLICE_ITEM());
  }, []);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
      }}
    >
      {packageList.map((res, i) => (
        <div
          key={i}
          className="m-3"
          style={{
            boxShadow: "rgba(0, 0, 0, 0.16) 0px 1px 4px",
            borderRadius: "10px",
            cursor: "pointer",
            position: "relative",
          }}
          onClick={() => onClick(res)}
        >
          <img
            src={res?.PackageImage[0]?.url}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "10px",
            }}
          />
          <div
            className="text-center"
            style={{
              position: "absolute",
              bottom: "0",
              left: "50%",
              transform: "translate(-50%,0)",
              color: "white",
              background: "#000000a0",
              width: "100%",
              borderRadius: "0 0 10px 10px",
            }}
          >
            {res?.PackageName}
          </div>
        </div>
      ))}
    </div>
  );
}

export default TripPackageComponent;
