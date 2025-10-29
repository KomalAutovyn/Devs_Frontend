import { useEffect, useState } from "react";

const CheckboxList = ({ options, selected, setSelected, title }) => {
  const allValues = options.map((option) => option.value);
  const allSelected = selected.length === options.length;

  const handleCheckboxChange = (value) => {
    setSelected((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const handleSelectAll = () => {
    if (allSelected) {
      setSelected([]);
    } else {
      setSelected(allValues);
    }
  };

  return (
    <div className="p-1.5 border rounded shadow-md w-full mt-6 flex flex-col gap-y-2 bg-white dark:bg-dark">
      
      {/* Title and Select All on one line */}
      <div className="flex items-center w-full px-2 gap-2">
        <label className="font-bold uppercase whitespace-nowrap">{title}</label>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id={`${title}-select-all`}
            checked={allSelected}
            onChange={handleSelectAll}
            className="w-4 h-4"
          />
          <label htmlFor={`${title}-select-all`} className="cursor-pointer font-medium">
            Select All
          </label>
        </div>
      </div>

      {/* Checkbox List */}
      <ul className="grid grid-cols-12 gap-2 w-full px-2">
        {options.map((option) => (
          <li key={option.value} className="col-span-2 flex items-center space-x-2 w-full">
            <input
              type="checkbox"
              id={option.value}
              checked={selected.includes(option.value)}
              onChange={() => handleCheckboxChange(option.value)}
              className="w-4 h-4"
            />
            <label htmlFor={option.value} className="cursor-pointer w-full truncate">
              {option.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CheckboxList;
