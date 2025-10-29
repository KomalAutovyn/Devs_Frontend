
import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const CustomDatePicker = ({
  className = "",
  title = "",
  name,
  value,
  handleInputChange,
  redlabel = "",
  disabled = false,
}) => {
  const handleDateChange = (selectedDate) => {
    if (selectedDate) {
      const now = new Date(); // get current time
      // apply current time to selected date
      selectedDate.setHours(
        now.getHours(),
        now.getMinutes(),
        now.getSeconds()
      );

      const pad = (n) => (n < 10 ? "0" + n : n);
      const formatted = `${selectedDate.getFullYear()}-${pad(
        selectedDate.getMonth() + 1
      )}-${pad(selectedDate.getDate())} ${pad(selectedDate.getHours())}:${pad(
        selectedDate.getMinutes()
      )}:${pad(selectedDate.getSeconds())}`;

      handleInputChange(name, formatted);
    }
  };

  // Convert string value to Date object if needed
  const selectedDateValue = value ? new Date(value) : null;

  return (
    <div className="w-full [&_.react-datepicker-wrapper]:w-full">
      <label className="flex text-xs font-bold mt-1 mb-1">
        {title}
        {redlabel && <span className="text-exit ml-1">{redlabel}</span>}
      </label>
      <DatePicker
        disabled={disabled}
        selected={selectedDateValue}
        onChange={handleDateChange}
        dateFormat="dd/MM/yyyy"
        placeholderText="dd/MM/yyyy"
        className={`h-[25px] w-full z-30 rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300 ${className}`}
      />
    </div>
  );
};

export default CustomDatePicker;