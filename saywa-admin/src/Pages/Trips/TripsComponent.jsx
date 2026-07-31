import React, { useEffect, useRef, useState } from "react";
import "./TripsComponent.css";
import TableTripComponentHeaderSection from "./TableTripComponentHeaderSection";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { getSingleTripDataSliceItem } from "../../store/SingleTrips/SingleTripSlice";
import TripViewComponentVehicles from "./TripViewComponentVehicles";
import { Button, Input } from "antd";
import { useSelector } from "react-redux";
import { Box, Modal } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import {
  CANCEL_TRIP,
  GET_DRIVERS_LIST,
  REJECT_TRIP,
  SEND_STATUS,
  UPDATE_STATUS,
  UPDATE_TRIP_DRIVER,
} from "../../Const/ApiConst";
import { instance } from "../../Const/ApiHeader";
import { toastMessage } from "../../store/toast";
import { toast } from "react-toastify";
import { FaPrint } from "react-icons/fa6";
import { useReactToPrint } from "react-to-print";
import AgreementComponent from "../../Components/AgreementComponent";
import TripSummaryContainer from "./TripSummaryContainer";
import { GetOrdersSliceItem } from "../../store/Trips/TripSlice";
import { getTaxSliceItem } from "../../store/Tax/TaxSlice";
import TripsCommonDetailsContainer from "./TripsCommonDetailsContainer";
import TripsInfoListSectionContainer from "./TripsInfoListSectionContainer";

function TripsComponent() {
  const { tripData } = useSelector((state) => state?.singleTrip);

  const dispatch = useDispatch();
  const params = useParams();
  const [openAssignDialog, setOpenAssignDialog] = useState(false);
  const [driverList, setDriverList] = useState([]);
  const [driverId, setDriverId] = useState("");
  const [updateDriverLoader, setUpdateDriverLoader] = useState(false);
  const Navigate = useNavigate();
  const [isSaveLoading, setIsSaveLoading] = useState(false);
  const [rejectLoading, setRejectLoading] = useState(false);
  const [rejectDialog, setRejectDialog] = useState(false);
  const [rejectReasons, setrejectReasons] = useState("");
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [cancelButtonEnabled, setCancelButtonEnabled] = useState(false);
  const [cancelLoading, setCancelLoading] = useState(false);

  useEffect(() => {
    dispatch(getTaxSliceItem());
  }, []);

  useEffect(() => {
    const data = {
      id: params.id,
    };
    dispatch(getSingleTripDataSliceItem(data));
    loadDrivers();
  }, []);
  const loadDrivers = () => {
    instance.get(GET_DRIVERS_LIST).then((response) => {
      setDriverList(response.data.data);
    });
  };
  const updateDriverData = async () => {
    setUpdateDriverLoader(true);
    const data = {
      driverId: driverId,
      tripId: params.id,
    };
    await instance.post(UPDATE_TRIP_DRIVER, data).then((response) => {
      dispatch(
        toastMessage({
          message: "Driver assigned successfully",
          toastStatus: true,
          type: "success",
        })
      );
      setUpdateDriverLoader(false);
      Navigate("/trips");
    });
  };

  const updateStatus = async (id, status) => {
    setIsSaveLoading(true);
    const data = {
      tripId: id,
      status: status,
    };
    await instance.post(UPDATE_STATUS, data);
    // window.location.reload();
    toast.success("Trip status updated");
    reLoadData();
    Navigate("/trips");
    setIsSaveLoading(false);

    // loadData(1);
    // loadDataNew(perPageCount);
  };

  const reLoadData = () => {
    const data = {
      page: 1,
      per_page: 10,
      searchKey: "",
      sort: -1,
    };
    dispatch(GetOrdersSliceItem(data));
  };

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [modalData, setModalData] = useState([]);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  const sendStatus = async (status) => {
    handleClose();
    if (status === "Verified") {
      const data = {
        id: tripData?.[0]?.customerdata?.[0]?._id,
        status: "Verified",
        email: tripData?.[0]?.customerdata?.[0]?.email,
        tripId: tripData?.[0]?._id,
      };
      try {
        await instance
          .post(SEND_STATUS, data)
          .then((response) => {
            dispatch(
              toastMessage({
                message: "Document Verified successfully!",
                toastStatus: true,
                type: "success",
              })
            );
            handleClose();
          })
          .catch((err) => {
            console.log(err);
            dispatch(
              toastMessage({
                message: "Sorry, something went wrong",
                toastStatus: true,
                type: "error",
              })
            );
          });

        loadData();
      } catch (error) {
        loadData();
        console.log(error);
      }
    } else {
      const data = {
        id: tripData[0].customerdata[0]._id,
        status: "Rejected",
        email: tripData[0].customerdata[0].email,
        tripId: tripData[0]._id,
      };
      try {
        await instance
          .post(SEND_STATUS, data)
          .then((response) => {
            handleClose();
            dispatch(
              toastMessage({
                message: "Document Rejected",
                toastStatus: true,
                type: "info",
              })
            );
          })
          .catch((err) => {
            dispatch(
              toastMessage({
                message: "Sorry, something went wrong",
                toastStatus: true,
                type: "error",
              })
            );
          });
        loadData();
      } catch (error) {
        loadData();
      }
    }
  };

  const cancelAction = async () => {
    setCancelLoading(true);
    const data = {
      cancelationAmount:
        parseFloat(tripData[0].grandTotal) -
        parseFloat(tripData[0].grandTotal) * 0.1,
      paymentReference: tripData[0].paymentReference,
      id: params.id,
      email: tripData[0].customerdata[0].email,
      paymentMode: tripData.paymentMode,
      status: "Rejected",
    };

    try {
      await instance
        .post(CANCEL_TRIP, data)
        .then((response) => {
          // dispatch(
          //   toastMessage({
          //     message: "Trip cancelled successfully",
          //     toastStatus: true,
          //     type: "success",
          //   })
          // );
          setCancelLoading(false);
          Navigate("/trips");
        })
        .catch((err) => {
          setCancelLoading(false);
          toastMessage({
            message: "Sorry something went wrong!",
            toastStatus: true,
            type: "error",
          });
          console.log(err);
        });
    } catch (error) {
      setCancelLoading(false);
      console.log(error);
    }
  };

  const rejectAction = async () => {
    setRejectLoading(true);
    const data = {
      cancelationAmount: parseFloat(tripData.totalAmount),
      paymentReference: tripData.paymentReference,
      id: params.id,
      email: tripData[0].customerdata[0].email,
      paymentMode: tripData.paymentMode,
      status: "Rejected",
      rejectReason: rejectReasons,
    };

    try {
      await instance
        .post(REJECT_TRIP, data)
        .then((response) => {
          // dispatch(
          //   toastMessage({
          //     message: "Trip rejected successfully",
          //     toastStatus: true,
          //     type: "success",
          //   })
          // );
          setRejectLoading(false);
          Navigate("/trips");
        })
        .catch((err) => {
          setRejectLoading(false);
          toastMessage({
            message: "Sorry something went wrong!",
            toastStatus: true,
            type: "error",
          });
          console.log(err);
        });
    } catch (error) {
      setRejectLoading(false);
      console.log(error);
    }
  };

  const componentRef = useRef(null);
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const openModalAction = (res) => {
    handleOpen();
    setModalData([res]);
  };

  const loadData = () => {
    window.location.reload();
  };
  return (
    <div>
      <TableTripComponentHeaderSection />
      <TripsCommonDetailsContainer />
      <TripsInfoListSectionContainer />
      {/* <TripViewComponentContent /> */}
      <TripViewComponentVehicles />
      <TripSummaryContainer />

      <div className="main-containers">
        {tripData[0]?.tripStatus === "Pending" && (
          <div className="py-2 d-flex gap-2 justify-content-center">
            <Button
              variant="contained"
              danger
              onClick={() => setOpenDeleteDialog(true)}
            >
              Cancel Booking
            </Button>

            <Button
              variant="contained"
              danger
              onClick={() => setRejectDialog(true)}
            >
              Reject Booking
            </Button>
          </div>
        )}
      </div>

      <Modal
        open={openAssignDialog}
        onClose={() => {
          setOpenAssignDialog(false);
        }}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 4,
            overflow: "auto",
          }}
        >
          <h5>Assign Driver</h5>
          <select
            className="form-select"
            style={{ width: "260px" }}
            onChange={(e) => setDriverId(e.target.value)}
          >
            <option selected hidden>
              Select Driver
            </option>
            {driverList?.map((rey, y) => (
              <option key={y} value={rey._id}>
                {rey.firstName}
              </option>
            ))}
          </select>
          <div className="text-center mt-4">
            <LoadingButton
              loading={updateDriverLoader}
              onClick={() => {
                updateDriverData();
                setOpenAssignDialog(false);
              }}
              variant="contained"
            >
              Assign
            </LoadingButton>
          </div>
          <div className="d-flex justify-content-center gap-4"></div>
        </Box>
      </Modal>
      <Modal
        open={rejectDialog}
        onClose={() => setRejectDialog(false)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 4,
            overflow: "auto",
          }}
        >
          <h3>Reject Booking</h3>
          <p>Please enter description to reject the booking</p>
          <Input.TextArea
            rows={5}
            placeholder="Description"
            value={rejectReasons}
            onChange={(e) => setrejectReasons(e.target.value)}
          />
          <div className="d-flex justify-content-center gap-4 mt-4">
            <Button variant="contained" onClick={() => setRejectDialog(false)}>
              No
            </Button>
            <Button
              variant="contained"
              disabled={!rejectReasons}
              loading={rejectLoading}
              onClick={() => rejectAction()}
            >
              Yes
            </Button>
          </div>
        </Box>
      </Modal>

      <Modal
        open={openDeleteDialog}
        onClose={() => {
          setOpenDeleteDialog(false);
        }}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 4,
            overflow: "auto",
          }}
        >
          <h3>Cancel Booking </h3>
          <p>Are you sure want to cancel the booking?</p>
          <div className="mb-3">
            <Input
              value={deleteConfirmText}
              onChange={(e) => {
                if (e.target.value === "CANCEL") {
                  setCancelButtonEnabled(true);
                } else {
                  setCancelButtonEnabled(false);
                }
                setDeleteConfirmText(e.target.value);
              }}
              placeholder="Type CANCEL to confirm"
            />
          </div>
          <div className="d-flex justify-content-center gap-4">
            <Button
              variant="contained"
              onClick={() => setOpenDeleteDialog(false)}
            >
              No
            </Button>
            <Button
              variant="contained"
              disabled={!cancelButtonEnabled}
              onClick={() => cancelAction()}
              loading={cancelLoading}
            >
              Yes
            </Button>
          </div>
        </Box>
      </Modal>
      <Modal
        open={openAssignDialog}
        onClose={() => {
          setOpenAssignDialog(false);
        }}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 4,
            overflow: "auto",
          }}
        >
          <h5>Assign Driver</h5>
          <select
            className="form-select"
            style={{ width: "260px" }}
            onChange={(e) => setDriverId(e.target.value)}
          >
            <option selected hidden>
              Select Driver
            </option>
            {driverList?.map((rey, y) => (
              <option key={y} value={rey._id}>
                {rey.firstName}
              </option>
            ))}
          </select>
          <div className="text-center mt-4">
            <LoadingButton
              loading={updateDriverLoader}
              onClick={() => {
                updateDriverData();
                setOpenAssignDialog(false);
              }}
              variant="contained"
            >
              Assign
            </LoadingButton>
          </div>
          <div className="d-flex justify-content-center gap-4"></div>
        </Box>
      </Modal>
      <Modal
        open={open}
        sx={{ zIndex: 99999999999 }}
        center
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            width: "90vw",
            height: "90vh",
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 4,
            overflow: "auto",
          }}
        >
          <div ref={componentRef}>
            <AgreementComponent data={modalData} />
          </div>

          <div className="d-flex justify-content-center gap-4">
            {modalData[0]?.customerdata[0]?.documentStatus === "Verified" ? (
              <Button
                variant="contained"
                color="error"
                onClick={() => sendStatus("Rejected")}
              >
                Reject
              </Button>
            ) : null}
            {modalData[0]?.customerdata[0]?.documentStatus === "Rejected" ||
            modalData[0]?.customerdata[0]?.documentStatus === "" ? (
              <Button
                variant="contained"
                color="success"
                onClick={() => sendStatus("Verified")}
              >
                Verify
              </Button>
            ) : null}

            <Button variant="contained" onClick={handleClose}>
              Cancel
            </Button>
            {/* <Button
              variant="contained"
              color="success"
              onClick={() => varifyContent(modalData)}
            >
              Verify & Send Payment
            </Button> */}
            {/* <Button
              variant="contained"
              color="success"
              onClick={() => varifyContent(modalData)}
            >
              Verify & Send Payment
            </Button> */}
            <Button
              onClick={handlePrint}
              variant="contained"
              startIcon={<FaPrint />}
            >
              Print
            </Button>
            <style>
              {`
          @media print {
            body {
              margin: 2cm; /* You can adjust the margin value according to your preference */
            }
          }
        `}
            </style>
            {/* <Button onClick={handleDownload}>Download</Button> */}
          </div>
        </Box>
      </Modal>
    </div>
  );
}

export default TripsComponent;
