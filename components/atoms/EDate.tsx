import React, { FC } from "react";
import { styled } from "@mui/material/styles";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker as MuiDatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
import "dayjs/locale/en-gb";
import { TextField } from "@mui/material";
import { cn } from "@/lib/utils";
import DesktopDatePicker from "@mui/lab/DesktopDatePicker";
import { makeStyles, createStyles } from "@material-ui/core";
dayjs.locale("en-gb");

const DatePicker = styled(MuiDatePicker)(({ theme }) => ({
  height: "0.5em",
  width: "100%",
  padding: 0,
  margin: 0,
  "& .MuiInputBase-root": {
    fontSize: "0.875rem",
    color: theme.palette.mode === "dark" ? "white" : "black", // Ensure text color changes in dark mode
  },
  "& .MuiInputBase-input": {
    padding: "5px",
  },
  "& .MuiSvgIcon-root": {
    color: theme.palette.mode === "dark" ? "white" : "black",
  },
}));

interface EinputProps {
  title: string;
  type: string;
  name: string;
  handleInputChange: (name: string, value: string) => void;
  required?: boolean;
  value: string | number | null;
  readOnly?: boolean;
  redlabel: string;
  className?: string;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
}

const EDate: FC<EinputProps> = ({
  title,
  type,
  name,
  handleInputChange,
  required,
  value,
  readOnly,
  redlabel,
  className,
  onKeyDown,
}) => {
  const dateValue = value ? dayjs(value, "DD/MM/YYYY") : null;

  const handleDateChange = (newValue: any) => {
    handleInputChange(name, newValue ? newValue.format("DD/MM/YYYY") : "");
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div>
        <div className="mt-1">
          <label className="flex uppercase text-xs font-bold mt-1" htmlFor={name}>
            {title}{redlabel && <p className="text-exit text-sm -mt-1 ml-2">{redlabel}</p>}
          </label>
          <div
            className={cn(
              "h-7 flex w-full rounded-md text-sm transition-colors",
              readOnly ? "bg-gray-200" : "dark:bg-input bg-white",
              "file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder-text-slate-400 dark:focus-visible:ring-slate-300"
            )}
          >
            <DatePicker
              value={dateValue}
              onChange={handleDateChange}
              format="DD/MM/YYYY"
              renderInput={(params) => (
                <TextField
                  {...params}
                  name={name}
                  InputProps={{ ...params.InputProps, readOnly }}
                  inputProps={{
                    className: cn(
                      params.inputProps.className,
                      "dark:text-white" // Ensure text color changes in dark mode
                    ),
                  }}
                />
              )}
            />
          </div>
        </div>
      </div>
    </LocalizationProvider>
  );
};

export default EDate;
