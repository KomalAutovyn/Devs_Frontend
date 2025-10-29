import React, { useState, useEffect, useRef } from "react";
import { BiChevronDown } from "react-icons/bi";
import { AiOutlineSearch } from "react-icons/ai";
import { cn } from "@/lib/utils";

const EselectAll = ({
  title,
  name,
  option,
  handleInputChange,
  className,
  isMulti,
  initialValue,
  readOnly,
  disabled,
  autoFocus,
  redlabel,
  h,
  mb,
  onKeyDown,
  required,
}) => {
  const [inputValue, setInputValue] = useState("");
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [open, setOpen] = useState(false);
  const [isTouched, setIsTouched] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (initialValue) {
      const selectedValues = Array.isArray(initialValue)
        ? initialValue
        : typeof initialValue === "string"
          ? [initialValue]
          : Object.values(initialValue);

      const initialSelected = option?.filter((opt: any) =>
        selectedValues.includes(opt.value)
      );
      setSelectedOptions(initialSelected);
    } else {
      setSelectedOptions([]);
    }
  }, [initialValue, option]);

  useEffect(() => {
    const handleClickOutside = (event:any) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (selectedOption: any) => {
    if (disabled) return;
    setIsTouched(true);

    if (isMulti) {
      const newSelectedOptions = selectedOptions.some(
        (opt) => opt.value === selectedOption.value
      )
        ? selectedOptions.filter((opt) => opt.value !== selectedOption.value)
        : [...selectedOptions, selectedOption];

      setSelectedOptions(newSelectedOptions);
      handleInputChange(
        name,
        newSelectedOptions.map((opt) => opt.value)
      );
    } else {
      setSelectedOptions([selectedOption]);
      handleInputChange(name, selectedOption?.value);
      setOpen(false);
    }
    setInputValue("");
  };

  const handleSelectAll = () => {
    if (disabled || !isMulti || !Array.isArray(option) || option.length === 0) return;

    const allSelected = option.length === selectedOptions.length;

    if (allSelected) {
      setSelectedOptions([]);
      handleInputChange(name, []);
    } else {
      setSelectedOptions(option);
      handleInputChange(name,
        option.map((opt) => opt.value)
      );
    }
  };

  const filteredOptions = option?.filter((opt) =>
    opt?.label?.toLowerCase().includes(inputValue.toLowerCase())
  );

 

  return (
    <div
      className={`w-full mb-${mb ? mb : 4} font-medium mt-1 relative ${disabled ? "opacity-50" : ""}`}
      ref={containerRef}
    >
      <label className="flex capitalize font-bold text-xs mt-1 mb-1" htmlFor={name}>
        {title?.toLowerCase()}
        {redlabel && <p className="text-exit text-xs -mt-1 ml-2">{redlabel}</p>}
      </label>

      <div className="relative">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          className={`w-full px-4 py-2 text-sm rounded dark:bg-input bg-white hover:cursor-pointer  ${disabled ? "cursor-not-allowed" : ""}`}
          placeholder={selectedOptions.length ? selectedOptions.map((opt) => opt.label).join(", ") : title}
          disabled={disabled}
        />
        {!disabled && <BiChevronDown size={20} className={`absolute right-2 top-2.5 ${open && "rotate-180"}`} />}
      </div>

      {open && !disabled && (
        <div className="z-10 absolute w-full mt-1 shadow-darkshadow bg-white dark:bg-input rounded-md">
          {isMulti && (
            <div className="p-2 border-b">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={
                    selectedOptions.length === option.length &&
                    option.every((opt) =>
                      selectedOptions.some((sel) => sel.value === opt.value)
                    )
                  }
                  onChange={handleSelectAll}
                  className="mr-2 h-4 w-4 hover:cursor-pointer"
                />
                Select All
              </label>
            </div>
          )}
          <div className="py-2 max-h-60 overflow-y-auto">
            <ul className="space-y-1">
              {filteredOptions.map((opt) => (
                <li
                  key={opt.value}
                  className="flex items-center p-2 hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer"
                  onMouseDown={() => handleSelect(opt)}
                >
                  {isMulti && (
                    <input
                      type="checkbox"
                      checked={selectedOptions.some((sel) => sel.value === opt.value)}
                      onChange={() => handleSelect(opt)}
                      className="mr-2 h-4 w-4"
                    />
                  )}
                  <span>{opt.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default EselectAll;
