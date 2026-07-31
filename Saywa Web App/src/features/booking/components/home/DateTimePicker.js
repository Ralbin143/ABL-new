import dayjs from "dayjs";
import { useEffect, useState } from "react";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import "react-toastify/dist/ReactToastify.css";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import "./datePickerStyles.css";
import { Popper } from "@mui/material";

function CustomPopper(props) {
  return (
    <Popper
      {...props}
      sx={{
        "& .MuiAutocomplete-paper": {
          backgroundColor: "#4e4e4e",
          color: "#fff",
        },
        "& .MuiAutocomplete-option": {
          color: "#fff",
          "&:hover": {
            backgroundColor: "#333",
          },
          "&[aria-selected='true']": {
            backgroundColor: "#444",
          },
        },
      }}
    />
  );
}

function generateTimeSlots(itemDate) {
  const now = new Date();

  // ---- FIX for Safari ----
  let selectedDate;
  if (itemDate) {
    // Accept formats: MM-DD-YYYY, MM/DD/YYYY, YYYY-MM-DD
    const parts = itemDate.includes("-")
      ? itemDate.split("-")
      : itemDate.split("/");

    let mm, dd, yyyy;

    if (parts[0].length === 4) {
      // YYYY-MM-DD
      yyyy = parts[0];
      mm = parts[1];
      dd = parts[2];
    } else {
      // MM-DD-YYYY or MM/DD/YYYY
      mm = parts[0];
      dd = parts[1];
      yyyy = parts[2];
    }

    selectedDate = new Date(`${yyyy}-${mm}-${dd}T00:00:00`); // ISO → Safari safe
  } else {
    selectedDate = now;
  }
  // -------------------------

  const isToday = now.toDateString() === selectedDate.toDateString();

  let start = new Date(selectedDate);

  if (isToday) {
    start = new Date(now.getTime() + 90 * 60 * 1000);

    const minutes = start.getMinutes();
    const rounded = Math.ceil(minutes / 15) * 15;
    start.setMinutes(rounded);
    start.setSeconds(0);
  } else {
    start.setHours(0, 0, 0, 0);
  }

  const end = new Date(selectedDate);
  end.setHours(23, 59, 0, 0);

  const timeSlots = [];
  const current = new Date(start);

  while (current <= end) {
    const hours = current.getHours();
    const minutes = current.getMinutes();
    const period = hours >= 12 ? "PM" : "AM";
    const formattedHour = hours % 12 === 0 ? 12 : hours % 12;
    const formattedMinute = minutes.toString().padStart(2, "0");
    timeSlots.push(`${formattedHour}:${formattedMinute} ${period}`);
    current.setMinutes(current.getMinutes() + 15);
  }

  return timeSlots;

  // const now = new Date();
  // const selectedDate = itemDate ? new Date(itemDate) : now;

  // // 🕐 Check if selected date is today
  // const isToday = now.toDateString() === selectedDate.toDateString();

  // // 🕓 Start time
  // let start = new Date(selectedDate);
  // if (isToday) {
  //   // Add 1.5 hours (90 mins) to current time
  //   start = new Date(now.getTime() + 90 * 60 * 1000);

  //   // Round up to nearest 15-minute mark
  //   const minutes = start.getMinutes();
  //   const rounded = Math.ceil(minutes / 15) * 15;
  //   start.setMinutes(rounded);
  //   start.setSeconds(0);
  // } else {
  //   // If not today, start from midnight
  //   start.setHours(0, 0, 0, 0);
  // }

  // // 🕛 End of day
  // const end = new Date(selectedDate);
  // end.setHours(23, 59, 0, 0);

  // const timeSlots = [];
  // const current = new Date(start);

  // // ⏱ Generate slots with 15-min gap
  // while (current <= end) {
  //   const hours = current.getHours();
  //   const minutes = current.getMinutes();
  //   const period = hours >= 12 ? "PM" : "AM";
  //   const formattedHour = hours % 12 === 0 ? 12 : hours % 12;
  //   const formattedMinute = minutes.toString().padStart(2, "0");
  //   timeSlots.push(`${formattedHour}:${formattedMinute} ${period}`);

  //   // Move 15 minutes forward
  //   current.setMinutes(current.getMinutes() + 15);
  // }

  // return timeSlots;
}

function DateTimePicker({
  setCurrentDate,
  setPickupDateError,
  setPickupTime,
  pickupTimeError,
  pickupDateError,
  dateValue,
  itemDate,
  itemTime,
}) {
  const [value, setValue] = useState(dayjs(itemDate));
  const [flagDateSeting, setFlagDateSeting] = useState(true);
  const [toDayDate, setToDayDate] = useState();
  const [formtPickDate, setFormtPickDate] = useState();

  const [valueTime, setValueTime] = useState(itemTime);

  useEffect(() => {
    setValueTime(itemTime);
  }, [itemTime]);

  useEffect(() => {
    setValue(dayjs(itemDate));
  }, []);

  const currentDate = itemDate
    ? new Date(dayjs(itemDate).format("YYYY-MM-DD"))
    : new Date();

  const startHour = flagDateSeting
    ? (currentDate.getMinutes() + 90) % 60 <= 30
      ? currentDate.getHours() + Math.floor(90 / 60) + 1
      : currentDate.getHours() + Math.floor(90 / 60)
    : 0;
  const startMinute = flagDateSeting ? (currentDate.getMinutes() + 90) % 60 : 0;

  const resetHour =
    (startHour >= 23 && startMinute >= 45) || startHour >= 24 ? 0 : startHour;
  const restMinute =
    (startHour >= 23 && startMinute >= 45) || startHour >= 24 ? 0 : startMinute;

  const sHour =
    restMinute >= 0 && restMinute <= 15
      ? resetHour
      : restMinute > 15 && restMinute <= 30
      ? resetHour
      : restMinute > 30 && restMinute <= 45
      ? resetHour
      : restMinute < 59 && restMinute >= 46
      ? resetHour + 1
      : "";

  const sMinute =
    restMinute === 0
      ? 0
      : restMinute >= 0 && restMinute <= 15
      ? 15
      : restMinute > 15 && restMinute <= 30
      ? 30
      : restMinute > 30 && restMinute <= 45
      ? 45
      : restMinute <= 59 && restMinute > 45
      ? 0
      : "";

  const timeSlots = Array.from(
    new Array((24 - sHour) * 4 - Math.floor(sMinute / 15))
  ).map((_, index) => {
    const totalMinutes = sMinute + index * 15;
    const currentHour = (sHour + Math.floor(totalMinutes / 60)) % 24;
    const currentMinute = totalMinutes % 60;
    let period = "AM";

    if (currentHour >= 12) {
      period = "PM";
    }

    const formattedHour = currentHour % 12 === 0 ? 12 : currentHour % 12;
    const formattedMinute = currentMinute === 0 ? "00" : currentMinute;

    return `${formattedHour}:${formattedMinute} ${period}`;
  });

  const [formData, setFromData] = useState({
    inputDate: itemDate,
    // inputDate: "",
    inputTime: "",
    // inputTime: timeSlots.length > 0 ? timeSlots[0] : "",
  });

  if (formData?.inputDate === undefined || formData.inputDate === null) {
    setPickupDateError("Please select date");
  }

  if (formData.inputTime !== "") {
    setPickupTime(formData.inputTime);
  }

  const flagChecking = () => {
    if (formtPickDate === toDayDate) {
      setFlagDateSeting(true);
    } else {
      setFlagDateSeting(false);
    }
  };

  useEffect(() => {
    setToDayDate(dayjs().format("MM/DD/YYYY"));
  }, []);

  useEffect(() => {
    flagChecking();
    setFromData({
      ...formData,
      ["inputDate"]: value?.format?.("MM-DD-YYYY") || formtPickDate,
    });
  }, [formtPickDate]);

  const timePicker = (newValue) => {
    if (newValue) {
      setValueTime(newValue);
      setFromData({ ...formData, inputTime: newValue });
    }
    // setValueTime(e.target.innerText);
    // setFromData({ ...formData, ["inputTime"]: e.target.textContent });
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "5px",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
        }}
      >
        <div className="d-flex flex-column pkp-container w-100">
          <small>Pickup Date </small>
          <DatePicker
            className="plain-date-picker my-3 ms-3"
            value={
              itemDate ? dayjs(itemDate, ["MM-DD-YYYY", "YYYY-MM-DD"]) : null
            }
            shouldDisableDate={(current) =>
              current && current < dayjs().startOf("day")
            }
            format="MM-DD-YYYY"
            onChange={(date) => {
              setCurrentDate(date ? date.format("MM-DD-YYYY") : "");
            }}
            slotProps={{ textField: { size: "small", fullWidth: true } }}
          />

          <div className="text-danger">{pickupDateError}</div>
        </div>

        <div className="d-flex flex-column pkp-container w-100">
          <small>Pickup Time</small>
          <Autocomplete
            id="disabled-options-demo"
            PopperComponent={CustomPopper} // 👈 attach custom Popper
            options={generateTimeSlots(itemDate)}
            sx={{
              width: "100%",
              "& .MuiAutocomplete-paper": {
                backgroundColor: "#1e1e1e", // dropdown background
                color: "red", // text color
              },
              "& .MuiAutocomplete-option": {
                "&:hover": {
                  backgroundColor: "#333", // hover color
                },
                "&[aria-selected='true']": {
                  backgroundColor: "#444", // selected item color
                },
              },
              "& .MuiInputLabel-root": {
                color: "white",
              },
              "& .MuiInputBase-input": {
                color: "white",
              },
              "& .MuiSvgIcon-root": {
                color: "white",
              },
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
              "& .MuiInputBase-input::placeholder": {
                color: "#888",
                opacity: 1,
                fontFamily: "poppins",
                fontSize: "14px",
              },
            }}
            clearIcon={false}
            value={valueTime}
            renderInput={(params) => (
              <TextField {...params} placeholder="Select time" />
            )}
            onChange={(e, newValue) => {
              timePicker(newValue);
            }}
          />

          <div className="text-danger">
            {pickupTimeError && pickupTimeError}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DateTimePicker;
