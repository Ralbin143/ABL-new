import AppSkeleton from '@/shared/ui/AppSkeleton';

function PackageLoadingSkeletonComponent() {
  const list = [{}, {}, {}, {}, {}, {}];
  return (
    <div className="d-flex flex-wrap gap-4 w-100">
      {list.map((res, i) => (
        <div
          key={i}
          className="package-container"
          style={{ background: "#1e1e1e", borderRadius: "5px" }}
        >
          <AppSkeleton
            active={true}
            style={{ color: "#282828" }}
            title={{
              style: {
                backgroundColor: "#282828",
                width: "100%",
                height: "150px",
              },
            }}
            paragraph={{ rows: "0" }}
          />
        </div>
      ))}
    </div>
  );
}

export default PackageLoadingSkeletonComponent;
