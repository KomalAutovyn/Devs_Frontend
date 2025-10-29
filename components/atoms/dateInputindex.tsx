import React, { ChangeEvent, FC, InputHTMLAttributes } from "react";
import { Input } from "../ui/input";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface AinputProps extends InputHTMLAttributes<HTMLInputElement> {
  title: string;
  type: string;
  name: string;
  redlabel: string;
  onInput: (name: string, value: string) => void;
  handleInputChange: (name: string, value: string) => void;
  required?: boolean;
  value: string | number | null;
  readOnly?: string; // Should be readOnly, not readonly
  errorMessage?: string;
  max?: number | string;
  isHighlight: number | string;

}

const AinputDateIndex: FC<AinputProps> = ({
  title,
  name,
  handleInputChange,
  required,
  value,
  readOnly,
  redlabel,
  errorMessage,
  disabled,
  isHighlight,
  className,
  max,
  index,
  idx
}) => {
  const handleChange = (name, value) => {
    handleInputChange(index, idx, name, value);
  };
  const formatDateInput = (input: string): string => {
    if (input.length === 6) {
      const day = input.slice(0, 2);
      const month = input.slice(2, 4);
      const year = `20${input.slice(4, 6)}`;
      return `${year}/${month}/${day}`
    } else if (input.length === 8) {
      const day = input.slice(0, 2);
      const month = input.slice(2, 4);
      const year = input.slice(4);
      return `${year}/${month}/${day}`;
    } else if (input.length === 4) {
      const day = input.slice(0, 2);
      const month = input.slice(2, 4);
      const year = new Date().getFullYear()
      return `${year}/${month}/${day}`;
    }
    return input;
  };
  const isValidDate = (dateString: string): boolean => {
    const regex = /^\d{4}\/\d{2}\/\d{2}$/; // Regular expression to match YYYY/MM/DD format
    if (!regex.test(dateString)) return false; // Check format
    const [year, month, day] = dateString.split("/").map(Number); // Split and parse the components
    const date = new Date(year, month - 1, day); // Create a Date object

    // Check if the components match the actual date
    return (
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day
    );
  };
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Tab") {
      const inputValue = event.currentTarget.value; // Capture the input value as typed
      const date = formatDateInput(inputValue); // Format the date

      if (isValidDate(date)) {
        handleInputChange(index, idx, name, date); // If valid, update the value
      } else {
        console.error("Invalid date format or value.");
        handleInputChange(index, idx, name, ""); // Optionally clear or show an error
      }
    }
  };
  return (
    <div className="w-full">
      <label className="flex  text-xs  mt-1 mb-1" htmlFor={name}>
        {title}
        {redlabel && (
          <p className="text-exit text-xs -mt-[3px] ml-2 ">{redlabel}</p>
        )}
        {errorMessage && (
          <p className="text-exit text-xs ml-2 ">{errorMessage}</p>
        )}
      </label>
      <DatePicker
        selected={value}
        onChange={(date: string) => handleChange(name, date)}
        dateFormat="dd/MM/yyyy"
        onKeyDown={handleKeyDown}
        className={`flex h-8 w-28 rounded-md dark:bg-input bg-white px-3 py-1 text-xs shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300  ${className}`}
        disabled={disabled}
        placeholderText={"DD/MM/YYYY"}
        readOnly={readOnly}
        required={required}
      />
    </div>
  );
};

export default AinputDateIndex;
