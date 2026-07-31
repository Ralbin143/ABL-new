import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import "./package.css";
import { getActivePackageSliceItem } from '@/store/Packages/PackageSlice';
import { useNavigate } from "react-router-dom";
import { CircularProgress } from "@mui/material";
import PackageLoadingSkeletonComponent from '../components/PackageLoadingSkeletonComponent';

function PackagesPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { packagesList, isLoading } = useSelector((state) => state?.package);

  useEffect(() => {
    dispatch(getActivePackageSliceItem());
  }, []);
  return (
    <div className="container mt-4 mb-4">
      <h3 className="mb-4">Available Packages</h3>
      {isLoading ? (
        <div className="d-flex flex-column justify-content-center align-items-center  mt-5 mb-5">
          <PackageLoadingSkeletonComponent />
        </div>
      ) : (
        <div className="d-flex flex-wrap gap-4">
          {packagesList?.map((res, i) => (
            <div
              key={i}
              className="package-container"
              style={{ background: "#1e1e1e" }}
              onClick={() => navigate(`/package/${res._id}`)}
            >
              <div
                className="d-flex flex-column gap-2"
                style={{ position: "relative" }}
              >
                <img
                  src={res.PackageImage[0]?.url}
                  alt=""
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "10px",
                  }}
                />

                <div
                  className="d-flex flex-column"
                  style={{
                    position: "absolute",
                    bottom: 0,
                    background: "#000000a0",
                    width: "100%",
                    padding: "10px",
                    borderRadius: "0 0 10px 10px",
                  }}
                >
                  <strong>{res.PackageName}</strong>
                </div>
              </div>
            </div>
          ))}{" "}
        </div>
      )}
    </div>
  );
}

export default PackagesPage;
