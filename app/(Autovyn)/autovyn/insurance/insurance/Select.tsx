"use client"
import React, { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SelectSearch = ({
  title,
  options,
  name,
  selectedValue,
  handleInputChange,
  isSelectAll,
  readOnly,
  redlabel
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
      <label className="flex block uppercase text-sm font-bold mb-1" htmlFor={name}>
        {title}
        {redlabel && <p className=" text-exit text-sm -mt-1 ml-2">{redlabel}</p>}
      </label>
      <Select value={selected} onValueChange={handleSelectionChange}>
        <SelectTrigger className="w-full" disabled={readOnly}>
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

export default SelectSearch;



