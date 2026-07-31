import React, { useEffect, useState } from "react";
import { Button, Input, Table } from "antd";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { ALL_HOTEL_BOOKING_SLICE_ITEM } from "../../store/hotel_booking/HotelBookingSlice";
import { instance } from "../../Const/ApiHeader";
import {
  ADMIN_SIGNUP_WITH_EMAIL,
  CHECK_EXIST_USER,
  FIND_CUSTOMER_BY_EMAIL_URL,
} from "../../Const/ApiConst";
import { auth } from "../../Const/Firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { selectCustomer } from "../../store/Customers/CustomerSlice";
import { changeTabIndexState } from "../../store/Trips/TripSlice";
import {
  setFromLocation,
  setStaffId,
  setHotelId,
  setToLocation,
  setHotelBookingId,
  setHotelDiscountValue,
} from "../../store/HotelTripData/HotelTripData";

function NewAffliatedBookingCustomerList() {
  const dispatch = useDispatch();
  const { isLoading, bookingsList } = useSelector(
    (state) => state?.hotelBooking
  );

  const [loading, setLoading] = useState(false);

  const [authError, setAuthError] = useState("");

  useEffect(() => {
    dispatch(ALL_HOTEL_BOOKING_SLICE_ITEM());
  }, []);

  const columns = [
    {
      title: "Customer Details",
      render: (row) => (
        <div>
          <div style={{ fontWeight: "700" }}>{row?.fullName}</div>
          <div style={{ fontSize: "12px", color: "grey" }}>{row?.phone}</div>
          <div style={{ fontSize: "12px", color: "grey" }}>{row?.email}</div>
        </div>
      ),
    },
    { title: "Source", dataIndex: "fromLocation" },
    { title: "Destination", dataIndex: "toLocation" },
    { title: "Comments", dataIndex: "comment" },
    {
      render: (row) => (
        <Button
          loading={loading}
          style={{ background: "rgb(193, 155, 101)", color: "white" }}
          onClick={() => !loading && BookingAction(row)}
        >
          Book Now
        </Button>
      ),
    },
  ];

  const BookingAction = async (row) => {
    const email = { email: row.email };
    const authPassword = "123456";

    console.log(row);

    row?.hotelData[0]?.discount === "" || row?.hotelData[0]?.discount === 0
      ? dispatch(setHotelDiscountValue(0))
      : dispatch(setHotelDiscountValue(row?.hotelData[0]?.discount));

    dispatch(setFromLocation(row.fromLocation));
    dispatch(setToLocation(row?.toLocation));
    dispatch(setStaffId(row?.staffId));
    dispatch(setHotelId(row?.hotelId));
    dispatch(setHotelBookingId(row?._id));

    instance.post(CHECK_EXIST_USER, email).then(async (result) => {
      setLoading(true);

      if (result.data == "Exist") {
        instance
          .post(FIND_CUSTOMER_BY_EMAIL_URL, email)
          .then(async (result) => {
            console.log(result.data[0]);

            dispatch(changeTabIndexState(1));
            dispatch(selectCustomer(result.data[0]));
          });
      } else {
        try {
          await createUserWithEmailAndPassword(
            auth,
            row.email,
            authPassword
          ).then(async (result) => {
            // setSignUpLoading(false);
            // sessionStorage.setItem("photoURL", "No Image");
            // sessionStorage.setItem("attknres", result.user.accessToken);

            const data = {
              uid: result.user.uid,
              fullName: row?.fullName,
              email: result.user.email,
              contactNumber: row?.phone,
              password: authPassword,
            };

            await instance
              .post(ADMIN_SIGNUP_WITH_EMAIL, data)
              .then((response) => {
                setAuthError("");
                dispatch(changeTabIndexState(1));
                dispatch(selectCustomer(response.data.data));
              });
          });
        } catch (error) {
          switch (error.message) {
            case "Firebase: Error (auth/missing-password).":
              setAuthError("Password cannot be empty");
              break;
            case "Firebase: Error (auth/invalid-email).":
              setAuthError("Invalid Email");
              break;
            case "Firebase: Password should be at least 6 characters (auth/weak-password).":
              setAuthError("Password should be at least 6 characters.");
              break;
            case "Firebase: Error (auth/email-already-in-use).":
              setAuthError("Email already in use.");
              break;
            default:
              break;
          }
        }
      }
      setLoading(false);
    });
  };

  return (
    <div>
      <div className="my-3 d-flex">
        <div>
          <Input.Search placeholder="Seach Customer" />
        </div>

        <div></div>
      </div>
      <div>
        <Table
          loading={isLoading}
          rowKey={"_id"}
          columns={columns}
          dataSource={bookingsList}
        />
      </div>
    </div>
  );
}

export default NewAffliatedBookingCustomerList;
