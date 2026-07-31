import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { singleOrder } from '@/store/orders/SingleOrderSlice';
import dayjs from 'dayjs';
import { ToastContainer, toast } from "react-toastify";
import { apiClient } from '@/shared/api/apiClient';
import { SINGLE_TRIP_DATA, UPDATE_PAYMENT_INFO } from '@/shared/config/apiConst';
import MyButtonMain from '@/shared/ui/rootComponents/MyButtonMain';

function Payment() {
  const clientSecretid = useParams();
  const clientSecret = clientSecretid.id;
  const orderID = clientSecretid.tripid;
  const stripe = useStripe();
  const elements = useElements();
  const dispatch = useDispatch();
  const Navigate = useNavigate();
  // const { orders } = useSelector((state) => state?.singleOrder);

  const [orders, setOrders] = useState([]);
  const [isPaymentLoading, setIsPaymentLoading] = useState(false);

  useEffect(() => {
    const data = {
      id: orderID,
    };
    dispatch(singleOrder(data));
    loadSingleOrder(data);
  }, []);

  const loadSingleOrder = async (orderData) => {
    const response = await apiClient.post(SINGLE_TRIP_DATA, orderData);

    setOrders(response.data);
    return response.data.data;
  };

  const handlePayment = async () => {
    setIsPaymentLoading(true);
    if (!stripe || !elements) return;

    const result = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: elements.getElement(CardElement),
        billing_details: {
          name: "Guest",
          address: {
            line1: "Guest",
            postal_code: "Guest",
            city: "Guest",
            state: "CA",
            country: "US",
          },
        },
      },
    });

    if (result.error) {
      toast.error("Payment failed", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    } else {
      if (result.paymentIntent.status === "succeeded") {
        // Handle payment success, e.g., show a success message
        // alert("show a success message");
        const data = {
          tripId: orderID,
          clientSecret: result?.paymentIntent.client_secret,
          paymentId: result?.paymentIntent.id,
        };
        apiClient.post(UPDATE_PAYMENT_INFO, data).then((responsex) => {
          Navigate("/success");
          toast.success("Payment Success", {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
          });

          setTimeout(() => {
            sessionStorage.setItem("ordertabindex", 1);
          }, 5000);
        });
      }
    }
    setIsPaymentLoading(false);
  };

  return (
    <div className="container">
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />

      <div className="row">
        <div className="col-12 col-md-7 container pt-5 ">
          <h3>Trip Details</h3>

          <div class="order-order-card order-order-boxx">
            <div class="d-flex gap-2 justify-content-between pt-2 pb-3">
              <div className="d-flex justify-content-between w-100">
                <div>
                  {" "}
                  <div style={{ fontSize: "10px" }}>Trip #</div>{" "}
                  {orders[0]?.tripNo}
                </div>
                <div>
                  <div style={{ fontSize: "10px" }}>Ride Type</div>
                  {orders[0]?.rideType
                    .split("-")
                    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                    .join(" ")}
                </div>
                <div>
                  <div style={{ fontSize: "10px" }}>Ordered on</div>
                  <div style={{ fontSize: "16px", fontWeight: "700" }}>
                    {dayjs(orders[0]?.created_at).format(
                      "DD-MM-YYYY, hh:mm A"
                    )}
                  </div>
                </div>
              </div>
              <div class="mobHide"></div>
            </div>
            <div class="order-ticket-border mt-2 mb-2"></div>
            {orders[0]?.tripdata.map((res, i) => (
              <div class=" pt-2 pb-3 order-place-container justify-content-between">
                <div>
                  <div style={{ fontSize: "10px" }}>Scheduled on</div>
                  <div style={{ fontSize: "16px", fontWeight: "700" }}>
                    {res?.scheduledDate},{res?.scheduledTime}
                  </div>
                </div>
                <div className="w-100 d-flex flex-column flex-md-row">
                  <div className="w-100">
                    <div style={{ fontSize: "10px" }}>Pickup Location</div>
                    <div style={{ fontSize: "16px", fontWeight: "700" }}>
                      {res?.source}
                    </div>
                  </div>
                  <div className="w-100">
                    <div style={{ fontSize: "10px" }}>Dropoff Location</div>
                    <div style={{ fontSize: "16px", fontWeight: "700" }}>
                      {res?.destination}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="col-12 col-md-5 pt-5 pb-5">
          <h3>Payment</h3>
          <div className="order-order-card order-order-boxx">
            <div className="d-flex justify-content-between pt-3 pb-3">
              <div>Amount payable</div>
              <div>
                <strong>$ {orders[0]?.grandTotal}</strong>{" "}
              </div>
            </div>
            <div
              style={{
                border: "1px solid #e6e6e6",
                padding: "20px",
                marginBottom: "20px",
                borderRadius: "10px",
              }}
            >
              <CardElement
                options={{
                  style: {
                    base: {
                      color: "#fff",
                      fontSize: "16px",
                      fontWeight: "400",
                      fontFamily: "Roboto, sans-serif",
                      letterSpacing: "0.025em",
                      borderColor: "#000",
                      "::placeholder": {
                        color: "#999",
                      },
                    },
                    invalid: {
                      color: "#FF0000",
                      iconColor: "#FF0000",
                    },
                  },
                }}
              />
            </div>
            <div className="text-center">
              <MyButtonMain
                title={isPaymentLoading ? "Please wait..." : "Pay Now"}
                onClick={() => (isPaymentLoading ? null : handlePayment())}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;
