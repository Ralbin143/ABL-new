import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

/**
 * MUI Dialog shaped like the previous Ant Design Modal API used in this app.
 */
export default function AppModal({
  open = false,
  visible,
  title,
  onCancel,
  onOk,
  footer,
  children,
  width = 520,
  centered,
  destroyOnClose,
  ...rest
}) {
  const isOpen = open ?? visible ?? false;

  return (
    <Dialog
      open={!!isOpen}
      onClose={onCancel}
      maxWidth={false}
      PaperProps={{ sx: { width, maxWidth: "95vw" } }}
      {...rest}
    >
      {(title || onCancel) && (
        <DialogTitle sx={{ pr: 6 }}>
          {title}
          {onCancel && (
            <IconButton
              aria-label="close"
              onClick={onCancel}
              sx={{ position: "absolute", right: 8, top: 8 }}
            >
              <CloseIcon />
            </IconButton>
          )}
        </DialogTitle>
      )}
      <DialogContent dividers>{children}</DialogContent>
      {footer === null ? null : footer !== undefined ? (
        <DialogActions>{footer}</DialogActions>
      ) : onOk ? (
        <DialogActions>
          <Button onClick={onCancel}>Cancel</Button>
          <Button variant="contained" onClick={onOk}>
            OK
          </Button>
        </DialogActions>
      ) : null}
    </Dialog>
  );
}
