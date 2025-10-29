import React, { ChangeEvent, FC, InputHTMLAttributes } from "react";
import { Input } from "../ui/input";
import AinputDate from "./dateInput";
import CustomDatePicker from "../Templates/CustomDatePicker";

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
   labelClass?: string;
}

const Ainput: FC<AinputProps> = ({
  title,
  type,
  name,
  handleInputChange,
  required,
  value,
  readOnly,
  redlabel,
  errorMessage,
  onInput,
  onKeyDown,
  onBlur,
  disabled,
  isHighlight,
  className,
  max,
  ShortName,
  labelClass
}) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    const year = value.split('-')[0];
    if (type === "date") {
      if (year.length <= 4) {
        handleInputChange(name, value);
      }
    } else {
      if (max !== undefined) {
        if (value.length <= max) {
          handleInputChange(name, value);
        }
      } else {
        handleInputChange(name, value);
      }
    }
  };


  const toTitleCase = (str) => {
    if (!str) return '';
    return str
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };



  return (
    <div className="relative w-full">
      <label   className={`flex  text-sm font-semibold mt-1 mb-2 text-[#193A69] dark:text-[#E2E8F0] ${labelClass || "text-xs"}`} htmlFor={name}>
        {ShortName ? title : toTitleCase(title)}

        {redlabel && (
          <p className="text-exit text-xs -mt-[3px] ml-2 ">{redlabel}</p>
        )}
        {errorMessage && (
          <p className="text-exit text-xs ml-2 ">{errorMessage}</p>
        )}
      </label>


      {type === "date" ? (
        // ✅ Use AinputDate when type is date
        <CustomDatePicker
          // label={title}
          name={name}
          // redlabel={redlabel}
          onChange={handleInputChange}
          required={required}
          value={value}
          readOnly={readOnly}
          errorMessage={errorMessage}
          disabled={disabled}
          className={`h-9 ${isHighlight ? "bg-[#FFFFC5] dark:bg-[#FFFFC5] dark:text-black" : ""} ${className}`}
          max={max}
          isHighlight={isHighlight}
        />
      ) : (
        <Input
          type={type}
          name={name}
          redlabel={redlabel}
          onChange={handleChange}
          value={value || ""}
          readOnly={readOnly}
          required={required}
          onInput={onInput}
          onKeyDown={onKeyDown}
          onBlur={onBlur}
          disabled={disabled}
          max={max}
          className={`h-9 ${isHighlight ? "bg-[#FFFFC5] dark:bg-[#FFFFC5] dark:text-black" : ""
            }  ${className}`}
        />)}

    </div>
  );
};

export default Ainput;