import React from "react";
import { Skeleton as MuiSkeleton, Box } from "@mui/material";

/** Drop-in replacement for Ant Design Skeleton used in lists. */
export default function AppSkeleton({
  active,
  paragraph,
  title,
  avatar,
  loading = true,
  children,
  height = 80,
  count = 1,
  ...rest
}) {
  if (!loading && children) return children;

  return (
    <Box {...rest}>
      {Array.from({ length: count }).map((_, i) => (
        <MuiSkeleton
          key={i}
          variant="rounded"
          animation={active === false ? false : "wave"}
          height={height}
          sx={{ mb: 1, width: "100%" }}
        />
      ))}
    </Box>
  );
}

AppSkeleton.Button = function SkeletonButton(props) {
  return <MuiSkeleton variant="rounded" width={80} height={36} {...props} />;
};

AppSkeleton.Input = function SkeletonInput(props) {
  return <MuiSkeleton variant="rounded" height={40} {...props} />;
};

AppSkeleton.Image = function SkeletonImage(props) {
  return (
    <MuiSkeleton variant="rounded" width="100%" height={120} {...props} />
  );
};
