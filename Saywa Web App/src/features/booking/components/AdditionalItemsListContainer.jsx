import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { CheckNightCalculation } from "./CheckNightCalculation";
import Cookies from "js-cookie";
import { apiClient } from '@/shared/api/apiClient';
import {
  CHECK_REFERAL_URL,
  GET_ALL_OFFERS_URL,
  TRIP_COUNT,
} from '@/shared/config/apiConst';
import MyButtonSecondary from '@/shared/ui/rootComponents/MyButtonSecondary';
import { AiOutlineCloseCircle } from "react-icons/ai";
import {
  setDiscountReducer,
  setReferalCodeReducer,
  setWalletAmountReducer,
} from '@/store/Places';
import { useDispatch } from "react-redux";
import { getTaxSliceItem } from '@/store/tax/TaxSlice';

function AdditionalItemsListContainer({ totalBaseRate }) {
  const dispatch = useDispatch();
  const [customerData, setCustomerData] = useState([]);
  const [tripType, setTripType] = useState(0);
  const [walletBalance, setWalletBalance] = useState(0);
  const [isReferalLoading, setIsReferalLoading] = useState(false);
  const [voucherCode, setVoucherCode] = useState("");

  const { isTaxSuccess, taxData } = useSelector((state) => state?.tax);

  const [isRefereralApplied, setIsRefereralApplied] = useState(false);
  const [referalStatus, setReferalStatus] = useState("");

  const { locations } = useSelector((state) => state?.locations);
  const { returnData } = useSelector((state) => state?.returnData);
  const { appSettings } = useSelector((state) => state?.appSettings);

  const [discountValue, setDiscountValue] = useState(0);

  const checkReferalVoucher = async () => {
    setIsReferalLoading(true);
    const data = {
      userEmail: JSON.parse(Cookies.get("udtl")).email,
      voucherCode: voucherCode,
    };
    const response = await apiClient.post(CHECK_REFERAL_URL, data);
    const result = response.data;

    if (result.result == "Available") {
      dispatch(setReferalCodeReducer(voucherCode));

      setIsRefereralApplied(true);
    } else {
      setReferalStatus(result.result);
      setIsRefereralApplied(false);
    }
    setIsReferalLoading(false);
  };

  useEffect(() => {
    loadOffers();
    loadTripsCount();
    multiCityPrimeTime();
    dispatch(getTaxSliceItem());
  }, []);

  const loadOffers = async () => {
    const data = {
      cid: JSON.parse(Cookies.get("udtl")).uid,
      email: JSON.parse(Cookies.get("udtl")).email,
    };
    const result = await apiClient.post(GET_ALL_OFFERS_URL, data);

    setCustomerData(result.data[0]);
  };

  const loadTripsCount = async () => {
    const data = {
      customerId: JSON.parse(Cookies.get("udtl")).uid,
    };
    if (isTaxSuccess) {
      await apiClient.post(TRIP_COUNT, data).then((response) => {
        if (response?.data?.count === 0) {
          setDiscountValue(taxData[0]?.welcomeDiscount);
        } else if (response?.data?.count % 3 === 0) {
          setDiscountValue(taxData[0]?.fourthDiscount);
        } else {
          setDiscountValue(0);
        }
      });
    }
  };

  const calculateDiscount = () => {
    const discountAmount = discountValue + walletBalance;
    dispatch(setDiscountReducer(discountAmount));
    return discountAmount;
  };

  const multiCityPrimeTime = () => {
    if (locations.rideType === "multi-city-trip") {
      const sumOfPrimeTimeDistance = locations?.multicityData?.reduce(
        (acc, curr) =>
          CheckNightCalculation(curr.pickupTime)?.isNightTime
            ? acc + CheckNightCalculation(curr.pickupTime)?.amount
            : acc,
        0
      );

      return sumOfPrimeTimeDistance;
    } else {
      return 0;
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between">
        <div>Base Rate</div>
        <div>$ {Math.ceil(totalBaseRate).toFixed(2)}</div>
      </div>

      <div className="d-flex justify-content-between">
        <div style={{ fontSize: "14px", color: "#c59c6c" }}>
          {tripType === 30 ? (
            <div>Welcome discount</div>
          ) : tripType === 20 ? (
            <div>Trip discount</div>
          ) : (
            <div>Discount</div>
          )}
        </div>
        <div style={{ fontSize: "14px", color: "#c59c6c" }}>
          $ {calculateDiscount().toFixed(2)}
        </div>
      </div>
      {customerData?.wallet_balance !== 0 && (
        <div
          className="d-flex flex-column justify-content-between mt-2 mb-3"
          style={{
            padding: "5px 10px",
            borderRadius: "5px",
            background: "#282828",
          }}
        >
          <div className="d-flex justify-content-between gap-2 align-items-center">
            <small style={{ fontSize: ".8rem" }}>
              You have <b> $ {customerData?.wallet_balance}</b> in your Wallet.
              Would you like to use it?
            </small>
            <small
              style={{
                width: "160px",
                textAlign: "center",
                background:
                  walletBalance === 0
                    ? `#${appSettings?.secondaryColor}`
                    : "red",
                cursor: "pointer",
                padding: "5px 10px",
                borderRadius: "5px",
                color: "white",
                fontSize: ".8rem",
                fontWeight: "bold",
              }}
              onClick={() => {
                walletBalance === 0
                  ? setWalletBalance(customerData?.wallet_balance)
                  : setWalletBalance(0);

                walletBalance === 0
                  ? dispatch(
                      setWalletAmountReducer(customerData?.wallet_balance)
                    )
                  : dispatch(setWalletAmountReducer(0));
              }}
            >
              {walletBalance === 0 ? "Apply" : "Remove"}
            </small>
          </div>
        </div>
      )}
      {isReferalLoading ? (
        <div className="py-4 text-center">Please wait...</div>
      ) : isRefereralApplied ? (
        <div className="d-flex justify-content-between">
          <div className="d-flex flex-column">
            <div
              style={{
                fontSize: ".9rem",
                lineHeight: "1.9rem",
              }}
            >
              Referral code applied!
            </div>
            <small
              style={{
                fontSize: "12px",
                color: "#b0b0b0",
                fontWeight: "300",
                lineHeight: "15px",
              }}
            >
              Your referral bonus will be credited to your wallet once your ride
              is completed.
            </small>
          </div>
          <div
            onClick={() => {
              setVoucherCode("");
              setIsRefereralApplied(false);
            }}
          >
            <AiOutlineCloseCircle
              color="#edeb4e"
              style={{ cursor: "pointer" }}
            />
          </div>
        </div>
      ) : (
        <div className="d-flex flex-column ">
          <div className="d-flex align-items-end">
            <div className="d-flex flex-column w-100">
              <label style={{ fontSize: "14px" }}>Referral Code</label>
              <input
                className="emptyInput"
                value={voucherCode}
                onChange={(e) => setVoucherCode(e.target.value)}
                type="text"
              />
            </div>

            <div>
              <MyButtonSecondary
                onClick={() => {
                  checkReferalVoucher();
                }}
                title={"Apply"}
                fontSize="14px"
                padding={"6px 10px"}
              />
            </div>
          </div>
          <div className="text-danger">{referalStatus}</div>
        </div>
      )}
    </div>
  );
}

export default AdditionalItemsListContainer;
