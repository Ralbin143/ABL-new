import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { newFreeOrder, newOrder } from '@/store/orders/OrderSlice';
import Cookies from "js-cookie";
import { apiClient, instance } from '@/shared/api/apiClient';
import { NEW_SIGNATURE, UPLOAD } from '@/shared/config/apiConst';
import { getCustomer } from '@/store/customers/CustomerSlice';
import { useNavigate } from "react-router-dom";

const getBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });

export function useBookRide() {
  const { appSettings } = useSelector((state) => state?.appSettings);
  const { data } = useSelector((state) => state?.vehicles?.vehicles);
  const { returnData } = useSelector((state) => state?.returnData);
  const { isTaxSuccess, taxData } = useSelector((state) => state?.tax);
  const navigate = useNavigate();
  const { isSuccess, orders } = useSelector((state) => state?.orders);

  useEffect(() => {
    sessionStorage.setItem("vehicleData", JSON.stringify(data));
  }, []);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  const dispatch = useDispatch();

  const udtlCookie = Cookies.get("udtl");
  const userID = JSON.parse(udtlCookie)?.uid || [];
  const userName = JSON.parse(udtlCookie)?.fullName || "";

  useEffect(() => {
    const data = {
      customer_id: userID,
    };
    dispatch(getCustomer(data));
    // eslint-disable-next-line
  }, []);

  const { customers } = useSelector((state) => state?.customer);
  const { locations } = useSelector((state) => state?.locations);

  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [signatureImage, setSignatureImage] = useState(customers[0]?.signature);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");
  const [fileList, setFileList] = useState(customers[0]?.documents);
  const [saveLoading, setSaveLoading] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setSignatureImage(customers[0]?.signature);
      setFileList(customers[0]?.documents);
    }, 100);
    // eslint-disable-next-line
  }, [customers]);

  const startDrawing = (position) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.beginPath();
    ctx.moveTo(position.x, position.y);
  };

  const draw = (position) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.lineTo(position.x, position.y);
    ctx.stroke();
  };

  const endDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    setSignatureImage(canvas.toDataURL());
  };

  const getEventPosition = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    let eventPosition;
    if (e?.touches && e?.touches?.length) {
      eventPosition = e.touches[0];
    } else if (e?.changedTouches && e?.changedTouches.length) {
      eventPosition = e.changedTouches[0];
    } else {
      eventPosition = e;
    }

    return {
      x: eventPosition.clientX - rect.left,
      y: eventPosition.clientY - rect.top,
    };
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    setSignatureImage(null);
  };

  const handleCancel = () => setPreviewOpen(false);
  const handlePreview = async (file) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj);
    }
    setPreviewImage(file.url || file.preview);
    setPreviewOpen(true);
    setPreviewTitle(
      file.name || file.url.substring(file.url.lastIndexOf("/") + 1)
    );
  };

  const handleChange = async ({ fileList: newFileList }) => {
    const updatedFileList = await Promise.all(
      newFileList?.map(async (file) => {
        if (!file.url && !file.preview) {
          file.preview = await getBase64(file.originFileObj);
        }
        return file;
      })
    );

    setFileList(updatedFileList);
  };

  const [agree, setAgree] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleOk = async () => {
    setIsModalOpen(false);
    const data = {
      customer_id: userID,
      signature: signatureImage,
    };
    await instance
      .post(NEW_SIGNATURE, data)
      .then((response) => {})
      .catch((err) => {});
  };
  const handleCancels = () => {
    setIsModalOpen(false);
  };

  const saveNewOrder = () => {
    setSaveLoading(true);

    const data = {
      bookingSource: "Web",
      source: locations?.source,
      destination: locations?.destination,
      routeNo: locations?.routeNo,
      vehicleId: locations?.vehicleId,
      customerId: customers[0]?.user_id,
      customerName: customers[0]?.fullName,
      scheduledDate: locations?.pickupDate,
      scheduledTime: locations?.pickupTime,
      shortDescription: locations?.shortDescription,
      totalAmount: locations?.totalAmount,
      paymentStatus: "",
      paymentReference: "",
      paymentMode: "",
      signature: signatureImage,
      documents: fileList,
      meetAndGreet: locations.meetAndGreet,
      meetAndGreetCost: locations.meetAndGreetCost,
      noOfBags: locations.noOfBags,
      noOfPassengers: locations.noOfPassengers,
      tripOccasion: locations?.tripOccasion,
      tripOccasionDetails: locations?.tripOccasionDetails,
      totalKms: locations?.travelLength,
      totalHours: locations?.hour,
      rideType: locations?.rideType,
      stops:
        locations?.rideType === "oneway-trip" ||
        locations?.rideType === "round-trip"
          ? locations?.stops
          : [],
      returnStops:
        returnData?.returnViaSameRoute === "Yes"
          ? locations?.rideType === "oneway-trip" ||
            locations?.rideType === "round-trip"
            ? locations?.stops
            : []
          : [],
      nightCharge: locations?.nightCharge,
      primeTimeCost: taxData[0]?.primeTimeCost,
      bagType: locations?.bagType,
      flightInformation: locations?.flightInformation,
      needCarSeat: locations?.needCarSeat,
      seatCount: locations?.seats,
      additionalInfo: locations?.additionalInfo,
      gratuiryTypeCash: locations?.gratuiryTypeCash,
      gratuityAmount: locations?.gratuity,
      gratuityFinalAmount: locations?.gratuityFinalAmount,
      discount: locations?.discount,
      voucherAmount: locations?.voucherAmount,
      voucherCode: locations?.voucherCode,
      returnDate: locations?.returnDate,
      returnTime: locations?.returnTime,
      wheelChair: locations?.needWheelChair,
      carryOnBagsCount: locations?.carryBags,
      checkedBagCount: locations?.checkedBags,
      walletAmount: locations?.walletAmount,
      tax: locations?.tax,
      additionalSeats: locations?.seats,
      needWheelChair: locations?.needWheelChair,
      baseRate: locations?.baseRate,
      PackageName: locations?.PackageName,
      returnnoOfPassengers: returnData?.noOfPassengers,
      returnmeetAndGreet: returnData?.meetAndGreet,
      returngratuityAmount: returnData?.gratuityAmount,
      returngratuityFinalAmount: returnData?.returngratuityFinalAmount,
      returnnoOfBags: returnData?.noOfBags,
      returncheckedBagCount: returnData?.checkedBagCount,
      returncarryOnBagsCount: returnData?.carryOnBagsCount,
      returnneedWheelChair: returnData?.needWheelChair,
      returnseats: returnData?.seats,
      returnCharge: returnData?.returnCharge,
      returnViaSameRoute: returnData?.returnViaSameRoute,
      returnNightCharge: returnData?.returnNightCharge,
      gratuityFinalAmount: locations?.gratuityFinalAmount,
      returngratuityFinalAmount: locations?.returngratuityFinalAmount,
      multicityData: locations?.multicityData || [],
      subTotal: locations?.subTotal,
      returnShortDescription: returnData?.returnShortDescription,
      returnFlightInfo: returnData?.returnFlightInfo,
      shortDescription: locations?.shortDescription,
    };

    if (locations?.totalAmount === 0) {
      dispatch(newFreeOrder(data));
      navigate("/success?success=true");
    } else {
      dispatch(newOrder(data));
    }
  };

  useEffect(() => {
    if (isSuccess) {
      setSaveLoading(false);
      window.location.href = orders;
    }
  }, [isSuccess]);

  const containerRef = useRef(null);
  const [showButton, setShowButton] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      if (scrollTop + clientHeight >= scrollHeight - 5) {
        setShowButton(false);
      } else {
        setShowButton(true);
      }
    };

    container.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      container.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const uploadDocument = async (files) => {
    for (const file of files) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("custId", userID);
      try {
        const response = await apiClient.upload(UPLOAD, formData);
        setFileList((prev) => [...(prev || []), response.data]);
      } catch (_) {
        /* ignore hidden upload errors */
      }
    }
  };

  return {
    appSettings,
    isTaxSuccess,
    dispatch,
    customers,
    locations,
    canvasRef,
    signatureImage,
    previewOpen,
    previewImage,
    previewTitle,
    fileList,
    saveLoading,
    agree,
    setAgree,
    isModalOpen,
    showModal,
    handleOk,
    handleCancels,
    startDrawing,
    draw,
    endDrawing,
    getEventPosition,
    clearSignature,
    handleCancel,
    handlePreview,
    handleChange,
    saveNewOrder,
    uploadDocument,
    userID,
  };
}

export default useBookRide;
