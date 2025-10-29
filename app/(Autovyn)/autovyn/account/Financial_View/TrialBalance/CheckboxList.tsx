import { useState } from "react";

const CheckboxList = ({ options, selected, setSelected, title }) => {
  const allSelected = options.length > 0 && selected.length === options.length;
  const isIndeterminate = selected.length > 0 && selected.length < options.length;

  const handleCheckboxChange = (value) => {
    setSelected((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const handleSelectAll = () => {
    if (allSelected) {
      setSelected([]);
    } else {
      setSelected(options.map((option) => option.value));
    }
  };

  return (
    <div className="p-1.5 w-full flex flex-col gap-y-2">
      <label className="whitespace-nowrap text-ellipsis font-bold uppercase">{title}</label>
      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          id="selectAll"
          checked={allSelected}
          ref={(input) => {
            if (input) input.indeterminate = isIndeterminate;
          }}
          onChange={handleSelectAll}
          className="w-4 h-4"
        />
        <label htmlFor="selectAll" className="cursor-pointer font-semibold">
          Select All
        </label>
      </div>
      <ul className="grid grid-cols-12 gap-1 w-full h-40 overflow-y-scroll">
        {options.map((option) => (
          <li key={option.value} className="col-span-12 flex items-center space-x-2 w-full">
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