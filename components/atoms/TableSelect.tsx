"use client"
import React, { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const TableSelect = ({
  title,
  options,
  name,
  selectedValue,
  handleInputChange,
  isSelectAll,
  readOnly,
  redlabel,
  className
}) => {
  const [selected, setSelected] = useState(selectedValue);

  useEffect(() => {
    setSelected(selectedValue);
  }, [selectedValue]);

  const handleSelectionChange = (newValue) => {
    setSelected(newValue);
    handleInputChange(name, newValue);
  };

  return (
    <div className="relative w-full ">
      <label className="flex capitalize text-xs mt-1" htmlFor={name}>
        {title?.toLowerCase()}
        {redlabel && <p className="text-exit text-xs -mt-1 ml-2">{redlabel}</p>}
      </label>
      <Select value={selected} onValueChange={handleSelectionChange}>
        <SelectTrigger className={className} disabled={readOnly}>
          <SelectValue placeholder={title} ></SelectValue>
        </SelectTrigger>
        <SelectContent>
          {Array.isArray(options) && (
            <>
              {isSelectAll && options.length > 1 && <SelectItem value={options.length > 1 ? options?.map((option) => option.value)?.join(',') : 'ALL'} >All {title?.toUpperCase()}</SelectItem>}
              {/* {isSelectAll && <SelectItem value="all">Select All</SelectItem>} */}
              {options.map(({ value, label }, index) => (
                <SelectItem key={index} value={value?.toString()}>
                  {label}
                </SelectItem>
              ))}
            </>
          )}
        </SelectContent>
      </Select>
    </div>
  );
};

export default TableSelect;



