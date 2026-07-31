import { Input, Table } from "antd";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import FilteredTableComponent from "../../Components/FilteredTableComponent";

function TripListViewByStatusComponent() {
  const locations = useLocation();
  const dispatch = useDispatch();
  useEffect(() => {}, []);

  return (
    <div className="main-containers">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="page-title">
          {locations?.pathname
            .split("/")[2]
            .replace(/-/g, " ")
            .replace(/\b\w/g, (char) => char.toUpperCase())}
        </div>
        {/* <div>
          <Input.Search placeholder="Search..." />
        </div> */}
      </div>
      <FilteredTableComponent
        data={locations?.pathname
          .split("/")[2]
          .replace(/-/g, " ")
          .replace(/\b\w/g, (char) => char.toUpperCase())}
      />
    </div>
  );
}

export default TripListViewByStatusComponent;
