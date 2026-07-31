import AppSkeleton from '@/shared/ui/AppSkeleton';

function VehicleSkeleton() {
  const list = [{}, {}, {}, {}, {}, {}];
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr));",
        gap: "15px",
      }}
    >
      {list.map((res, i) => (
        <div
          key={i}
          className="review-booking-card p-13 "
          style={{
            borderRadius: "10px",
            top: "10px",
            boxShadow: "rgba(0, 0, 0, 0.1) -10px -5px 40px 0px",
          }}
        >
          <AppSkeleton
            active={true}
            style={{ color: "#282828" }}
            title={{
              style: {
                backgroundColor: "#282828",
                width: "100%",
                height: "150px",
              }, // Title line color
            }}
            paragraph={{ rows: "0" }}
          />
          <AppSkeleton
            active={true}
            style={{ color: "#282828" }}
            title={{
              style: { backgroundColor: "#282828", width: "100%" }, // Title line color
            }}
            paragraph={{ rows: "0" }}
          />
          <AppSkeleton
            active={true}
            style={{ color: "#282828" }}
            title={{
              style: { backgroundColor: "#282828", width: "100%" }, // Title line color
            }}
            paragraph={{ rows: "0" }}
          />
        </div>
      ))}
    </div>
  );
}

export default VehicleSkeleton;
