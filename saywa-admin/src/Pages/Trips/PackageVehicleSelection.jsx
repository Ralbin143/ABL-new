import React from "react";
import { useSelector } from "react-redux";
import { Button, CircularProgress } from "@mui/material";
import { IMAGE_BASE_URL } from "../../Const/ApiConst";
import { useDispatch } from "react-redux";
import { setSingleVehicle } from "../../store/Vehicles/VehicleSlice";
import { changeTabIndexState } from "../../store/Trips/TripSlice";
import { location } from "../../store/Places/Places";
import { FaBagShopping } from "react-icons/fa6";
import { BiSolidShoppingBags } from "react-icons/bi";
import { ImPriceTags } from "react-icons/im";

function PackageVehicleSelection() {
  const dispatch = useDispatch();
  const { isLoading, allVehicleList } = useSelector((state) => state?.vehicle);
  const { locations } = useSelector((state) => state?.places);
  const { tabIndexState } = useSelector((state) => state?.trips);

  const selectThisVehicle = (e) => {
    if (locations?.rideType === "package-trip") {
      const data = {
        ...locations,
        // _id: e?._id,
        packageAmount: parseFloat(e?.price),
      };

      dispatch(location(data));

      dispatch(setSingleVehicle(e));
    }
    dispatch(changeTabIndexState(tabIndexState + 1));
  };
  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "10px",
          // display: "flex",
          // flexDirection: "row",
          // flexWrap: "wrap",
        }}
      >
        {console.log(allVehicleList)}

        {isLoading ? (
          <CircularProgress />
        ) : (
          allVehicleList.map((res, i) => (
            <div
              key={i}
              className="p-2"
              style={{
                background: "#e6e6e6",
                borderRadius: "10px",
                padding: "10px",
              }}
            >
              <div>
                <img
                  src={IMAGE_BASE_URL + res?.images[0]}
                  style={{
                    objectFit: "contain",
                    borderRadius: "10px",
                  }}
                  width={"100%"}
                  height={200}
                />
              </div>
              <div className="mt-1">
                <strong>{res?.name}</strong>
              </div>
              <div>{res?.vehicleNo}</div>
              <div>
                <ul style={{ padding: "0", listStyle: "none" }}>
                  <li className="d-flex gap-2">
                    <div>
                      <FaBagShopping />
                    </div>
                    <div>Max Bags - {res.maxBags}</div>
                  </li>
                  <li className="d-flex gap-2" style={{ color: "grey" }}>
                    <div>
                      <BiSolidShoppingBags />
                    </div>
                    <div> Max Passengers - {res.maxPersons}</div>
                  </li>
                  <li className="d-flex gap-2">
                    <div>
                      <ImPriceTags />
                    </div>
                    <div>Vehicle Rate - ${res.price}</div>
                  </li>
                </ul>
              </div>
              <div className="text-center">
                <Button
                  size="small"
                  variant="contained"
                  color="success"
                  onClick={() => selectThisVehicle(res)}
                >
                  Select
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default PackageVehicleSelection;
