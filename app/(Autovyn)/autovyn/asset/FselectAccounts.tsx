import React, { useState, useEffect, useRef } from "react";
import { BiChevronDown } from "react-icons/bi";
import { AiOutlineSearch } from "react-icons/ai";
import clsx from "clsx";

const FselectAccounts = ({
  title,
  widthdiv,
  name,
  handleInputChange,
  className,
  isMulti,
  initialValue,
  readOnly,
  disabled,
  autoFocus,
  redlabel,
  onKeyDown,
  fetchOptions,
  selectedItem,
}) => {
  const [inputValue, setInputValue] = useState("");
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [open, setOpen] = useState(false);
  const [dropup, setDropup] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [options, setOptions] = useState([]);
  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const focusedItemRef = useRef(null);

  const customClassNames = {
    control: clsx(
      "flex h-12 w-full px-3 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50",
      "bg-white dark:bg-input dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
    ),
    menu: clsx(
      "rounded-md mt-2 shadow-lg",
      "bg-white text-black dark:bg-input dark:text-white"
    ),
    singleValue: clsx(
      "transition-colors py-0",
      "text-black dark:text-white"
    ),
    placeholder: clsx(
      "placeholder:text-slate-500 dark:placeholder:text-slate-400"
    ),
    input: clsx(
      "text-black dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 m-0"
    ),
    option: (isFocused) =>
      clsx(
        "cursor-pointer transition-colors p-2 text-sm",
        isFocused
          ? "bg-gray-200 text-black dark:bg-gray-700 dark:text-white"
          : "bg-white text-black dark:bg-input dark:text-white"
      ),
  };

  const customStyles = {
    menuList: (provided) => ({
      ...provided,
      maxHeight: "200px",
      "@media (min-width: 1024px)": {
        width: "100%",
      },
    }),
    input: (base) => ({
      ...base,
      margin: "0 !important",
      padding: "0 !important",
    }),
  };

  useEffect(() => {
    // Same logic for setting initialValue and fetching options
    if (selectedItem) {
      fetchOptions(selectedItem).then((fetchedOptions) => {
        setOptions(fetchedOptions);
      });
    }
  }, [selectedItem]);

  // Rest of the component logic remains the same

  return (
    <div
    className={clsx(
        "w-full mb-4 mt-2.5 font-medium h-10 relative", // Height updated
        disabled && "opacity-50",
        className
      )}
      ref={containerRef}
    >
      <label
        className="flex uppercase text-xs font-bold -mt-1 mb-1 text-yellow"
        htmlFor={name}
      >
        {title}
        {redlabel && <p className="text-exit text-sm -mt-1 ml-2">{redlabel}</p>}
      </label>
      <div
        onMouseDown={(event) => setOpen((prevOpen) => !prevOpen)}
        className={clsx(
          `w-${widthdiv || "full"} flex items-center h-9 px-4 text-sm justify-between rounded dark:bg-input bg-white cursor-pointer`,
          customClassNames.control,
          disabled && "hover:cursor-not-allowed",
          !selectedOptions?.length && "text-gray-700"
        )}
        tabIndex={disabled ? -1 : 0}
      >
        <div className="truncate">
          {selectedOptions?.length
            ? selectedOptions.map((opt) => opt?.label).join(", ")
            : title}
        </div>
        {!disabled && (
          <BiChevronDown size={20} className={open && "rotate-180"} />
        )}
      </div>
      {open && !disabled && (
        <div className="z-10 absolute w-full mt-1 shadow-darkshadow">
          <div className="flex items-center px-2 sticky top-0 bg-white dark:bg-input rounded-md">
            <AiOutlineSearch size={16} className="text-gray-700 mt-3" />
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Search..."
              className={clsx(
                "flex h-10 mt-2 ml-1 w-full rounded-md dark:bg-input bg-white px-3 py-2 text-sm", // Height and padding updated
                customClassNames.input
              )}
              disabled={disabled}
              onFocus={() => setOpen(true)}
            />
          </div>
          <div className="w-full py-2 bg-white dark:bg-input">
            <ul
              ref={listRef}
              className={clsx(
                `${dropup ? "bottom-full -mt-6" : "top-full"}`,
                "bg-white dark:bg-input overflow-y-auto max-h-60 border-t-2 border-y-grey"
              )}
            >
              {options.map((opt, index) => (
                <li
                  key={opt.value}
                  className={customClassNames.option(focusedIndex === index)}
                  onClick={() => handleSelect(opt)}
                  ref={focusedIndex === index ? focusedItemRef : null}
                >
                  {opt?.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default FselectAccounts;
