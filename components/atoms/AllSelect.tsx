"use client"
import React, { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ALLSelect = ({
  title,
  options,
  name,
  selectedValue,
  handleInputChange,
}) => {
  const [selected, setSelected] = useState(selectedValue);

  useEffect(() => {
    setSelected(selectedValue);
  }, [selectedValue]);

  const handleSelectionChange = (newValue) => {
    // If "select all" is chosen, set all options as selected
    if (newValue === "all") {
      const allValues = options.map((option) => option.value);
      setSelected(allValues);
      handleInputChange(name, allValues.join(","));
    } else {
      setSelected(newValue);
      handleInputChange(name, newValue);
    }
  };

  return (
    <div className="relative w-full ">
       <label className="flex capitalize text-xs mt-1" htmlFor={name}>
        {title?.toLowerCase()}
      </label>
      <Select value={selected} onValueChange={handleSelectionChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder={title} />
        </SelectTrigger>
        <SelectContent>
          {Array.isArray(options) && (
            <>
              <SelectItem value="all">Select All</SelectItem>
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

export default ALLSelect;