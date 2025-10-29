 



// import React, { useState, useEffect, useRef } from "react";
// import { BiChevronDown } from "react-icons/bi";
// import { AiOutlineSearch } from "react-icons/ai";
// import { cn } from "@/lib/utils";

// const InventorySelect1 = ({
//   title,
//   widthdiv,
//   name,
//   handleInputChange,
//   className,
//   isMulti,
//   initialValue,
//   readOnly,
//   disabled,
//   autoFocus,
//   redlabel,
//   onKeyDown,
//   fetchOptions,
//   selectedItem,
//   h,
//   // Add these new props
//   externalOptions, // Options from parent component
//   onSearch // Callback to notify parent of search
// }) => {
//   const [inputValue, setInputValue] = useState("");
//   const [selectedOptions, setSelectedOptions] = useState([]);
//   const [dropdownMinWidth, setDropdownMinWidth] = useState("100%");
//   const [open, setOpen] = useState(false);
//   const [dropup, setDropup] = useState(false);
//   const [focusedIndex, setFocusedIndex] = useState(-1);
//   const [options, setOptions] = useState(externalOptions || []);
//   const containerRef = useRef(null);
//   const inputRef = useRef(null);
//   const listRef = useRef(null);
//   const focusedItemRef = useRef(null);

//   // Update options when externalOptions change
//   useEffect(() => {
//     if (externalOptions) {
//       setOptions(externalOptions);
//     }
//   }, [externalOptions]);

//   useEffect(() => {
//     if (!options || options.length === 0) return;
  
//     const canvas = document.createElement("canvas");
//     const context = canvas.getContext("2d");
//     if (!context) return;
  
//     context.font = "14px sans-serif";
//     let maxWidth = 0;
  
//     options.forEach((opt) => {
//       const label = opt.label || "";
//       const width = context.measureText(label).width;
//       if (width > maxWidth) maxWidth = width;
//     });
  
//     const padding = 40;
//     setDropdownMinWidth(`${Math.ceil(maxWidth + padding)}px`);
//   }, [options]);

//   useEffect(() => {
//     if (initialValue) {
//       let selectedValues = [];
//       if (typeof initialValue === "string") {
//         selectedValues = [initialValue];
//       } else if (Array.isArray(initialValue)) {
//         selectedValues = initialValue;
//       } else if (typeof initialValue === "object") {
//         selectedValues = Object.values(initialValue);
//       }
//       const initialSelected = options?.filter((opt) =>
//         selectedValues.includes(opt.value)
//       );
//       setSelectedOptions(initialSelected);
//     } else {
//       setSelectedOptions([]);
//     }
//     if (autoFocus && inputRef.current) {
//       inputRef.current.focus();
//     }
//     const handleClickOutside = (event) => {
//       if (
//         containerRef.current &&
//         !containerRef.current.contains(event.target)
//       ) {
//         setOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [initialValue, options, autoFocus]);

//   useEffect(() => {
//     if (focusedItemRef.current) {
//       focusedItemRef.current.scrollIntoView({
//         behavior: "smooth",
//         block: "nearest",
//       });
//     }
//   }, [focusedIndex]);

//   useEffect(() => {
//     if (open && inputRef.current) {
//       inputRef.current.focus();
//     }
//   }, [open]);

//   useEffect(() => {
//     if (selectedItem) {
//       const selectedOption = options.find((opt) => opt.value == selectedItem);
//       if (selectedOption) {
//         setSelectedOptions([selectedOption]);
//       }
//     }
//   }, [selectedItem, options]);

//   const handleSelect = (selectedOption) => {
//     if (disabled) return;
//     if (isMulti) {
//       const newSelectedOptions = selectedOptions.includes(selectedOption)
//         ? selectedOptions.filter((opt) => opt.value !== selectedOption.value)
//         : [...selectedOptions, selectedOption];
//       setSelectedOptions(newSelectedOptions);
//       handleInputChange(
//         name,
//         newSelectedOptions.map((opt) => opt.value)
//       );
//     } else {
//       setSelectedOptions([selectedOption]);
//       handleInputChange(name, selectedOption?.value);
//       setOpen(false);
//     }
//     setInputValue("");
//   };

//   const handleFocus = () => {
//     if (disabled) return;
//     if (selectedOptions.length > 0) {
//       const initialSelectedIndex = options.findIndex(
//         (opt) => opt.value === selectedOptions[0].value
//       );
//       setFocusedIndex(initialSelectedIndex);
//     }
//     setOpen(true);
//   };

//   const handleBlur = (event) => {
//     if (
//       event.relatedTarget &&
//       (containerRef.current.contains(event.relatedTarget) ||
//         listRef.current.contains(event.relatedTarget))
//     ) {
//       return;
//     }
//     setOpen(false);
//   };

//   const handleMouseDown = (event) => {
//     if (disabled) return;
//     event.preventDefault();
//     setOpen((prevOpen) => !prevOpen);
//   };

//   const handleInputChangeDebounced = (value) => {
//     setInputValue(value);
//     // Notify parent component about the search
//     if (onSearch) {
//       onSearch(value);
//     }
//     if (value) {
//       fetchOptions(value).then((fetchedOptions) => {
//         setOptions(fetchedOptions);
//       });
//     } else {
//       setOptions(externalOptions || []);
//     }
//   };

//   useEffect(() => {
//     if (selectedItem) {
//       fetchOptions(selectedItem).then((fetchedOptions) => {
//         setOptions(fetchedOptions);
//       });
//     }
//   }, [selectedItem]);

//   useEffect(() => {
//     const handleKeyDown = (event) => {
//       if (!open || disabled) return;

//       if (event.key === "ArrowDown") {
//         event.preventDefault();
//         setFocusedIndex((prevIndex) =>
//           prevIndex < options.length - 1 ? prevIndex + 1 : 0
//         );
//       } else if (event.key === "ArrowUp") {
//         event.preventDefault();
//         setFocusedIndex((prevIndex) =>
//           prevIndex > 0 ? prevIndex - 1 : options.length - 1
//         );
//       } else if (
//         event.key === "Tab" ||
//         (event.key === "Enter" && focusedIndex >= 0)
//       ) {
//         event.preventDefault();
//         handleSelect(options[focusedIndex]);
//       }
//     };
//     document.addEventListener("keydown", handleKeyDown);
//     return () => {
//       document.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [open, focusedIndex, options, disabled]);

//   useEffect(() => {
//     if (listRef.current && containerRef.current) {
//       const listRect = listRef.current.getBoundingClientRect();
//       const containerRect = containerRef.current.getBoundingClientRect();

//       const spaceBelow = window.innerHeight - containerRect.bottom;
//       const spaceAbove = containerRect.top;

//       if (spaceBelow < listRect.height && spaceAbove > listRect.height) {
//         setDropup(true);
//       } else {
//         setDropup(false);
//       }
//     }
//   }, [open]);

//   return (
//     <div
//       className={`w-full mb-4 mt-2.5 font-medium h-8 relative ${
//         disabled ? "opacity-50" : ""
//       } ${className}`}
//       ref={containerRef}
//     >
//       <label className="flex text-xs font-bold mt-1" htmlFor={name}>
//         {title}
//         {redlabel && <p className="text-exit text-sm -mt-1 ml-2">{redlabel}</p>}
//       </label>
//       <div
//         onMouseDown={handleMouseDown}
//         style={{ minWidth: dropdownMinWidth }}
//         className={` w-${widthdiv ? widthdiv : "full"} flex items-center h-${
//           h ? h : "7"
//         } px-4 text-sm justify-between rounded dark:bg-input bg-white cursor-pointer ${
//           disabled ? "hover:cursor-not-allowed" : ""
//         } ${!selectedOptions?.length && "text-gray-700"}`}
//         onFocus={handleFocus}
//         onBlur={handleBlur}
//         tabIndex={disabled ? -1 : 0}
//       >
//         <div
//           className={`truncate ${selectedOptions?.length ? "" : "opacity-30"}`}
//         >
//           {selectedOptions?.length
//             ? selectedOptions.map((opt) => opt?.label).join(", ")
//             : title}
//         </div>
//         {!disabled && (
//           <BiChevronDown size={20} className={`${open && "rotate-180"}`} />
//         )}
//       </div>
//       {open && !disabled && (
//         <div className="z-10 absolute w-full mt-1 shadow-darkshadow">
//           <div className="flex items-center px-2 sticky top-0 bg-white dark:bg-input rounded-md">
//             <AiOutlineSearch size={16} className="text-gray-700 mt-3" />
//             <input
//               ref={inputRef}
//               type="text"
//               value={inputValue}
//               onChange={(e) => handleInputChangeDebounced(e.target.value)}
//               placeholder="Search..."
//               className={cn(
//                 "flex h-7 mt-2 ml-1 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm transition-colors file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300",
//                 className
//               )}
//               disabled={disabled}
//               onFocus={handleFocus}
//               onBlur={handleBlur}
//               onKeyDown={onKeyDown}
//             />
//           </div>
//           <div className="w-full py-2 bg-white dark:bg-input ">
//             <ul
//               ref={listRef}
//               style={{ minWidth: dropdownMinWidth }}
//               className={`
//               ${dropup ? "bottom-full -mt-6 " : "top-full"}
//                 bg-white dark:bg-input overflow-y-auto  w-full  max-h-60  border-t-2 border-y-grey
//                 `}
//               tabIndex={-1}
//               onMouseDown={(e) => e.preventDefault()}
//             >
//               {options.map((opt, index) => (
//                 <li
//                   key={opt.value}
//                   className={`p-2 text-sm hover:bg-grey hover:text-black dark:text-white cursor-pointer ${
//                     focusedIndex === index ? "bg-grey text-black" : ""
//                   }`}
//                   data-value={opt.value}
//                   onMouseDown={(e) => e.preventDefault()}
//                   onClick={() => handleSelect(opt)}
//                   ref={focusedIndex === index ? focusedItemRef : null}
//                 >
//                   {opt?.label}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default InventorySelect1;


















import React, { useState, useEffect, useRef } from "react";
import { BiChevronDown } from "react-icons/bi";
import { AiOutlineSearch } from "react-icons/ai";
import { cn } from "@/lib/utils";

const InventorySelect1 = ({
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
  h,
  // Add these new props
  externalOptions, // Options from parent component
  onSearch // Callback to notify parent of search
}) => {
  const [inputValue, setInputValue] = useState("");
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [dropdownMinWidth, setDropdownMinWidth] = useState("100%");
  const [open, setOpen] = useState(false);
  const [dropup, setDropup] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [options, setOptions] = useState(externalOptions || []);
  const [isSearching, setIsSearching] = useState(false);
  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const focusedItemRef = useRef(null);

  // Update options when externalOptions change and we're not actively searching
  useEffect(() => {
    if (!isSearching && externalOptions) {
      setOptions(externalOptions);
    }
  }, [externalOptions, isSearching]);

  useEffect(() => {
    if (!options || options.length === 0) return;
  
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) return;
  
    context.font = "14px sans-serif";
    let maxWidth = 0;
  
    options.forEach((opt) => {
      const label = opt.label || "";
      const width = context.measureText(label).width;
      if (width > maxWidth) maxWidth = width;
    });
  
    const padding = 40;
    setDropdownMinWidth(`${Math.ceil(maxWidth + padding)}px`);
  }, [options]);

  useEffect(() => {
    if (initialValue) {
      let selectedValues = [];
      if (typeof initialValue === "string") {
        selectedValues = [initialValue];
      } else if (Array.isArray(initialValue)) {
        selectedValues = initialValue;
      } else if (typeof initialValue === "object") {
        selectedValues = Object.values(initialValue);
      }
      const initialSelected = options?.filter((opt) =>
        selectedValues.includes(opt.value)
      );
      setSelectedOptions(initialSelected);
    } else {
      setSelectedOptions([]);
    }
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false);
        setIsSearching(false); // Reset searching state when closing dropdown
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [initialValue, options, autoFocus]);

  useEffect(() => {
    if (focusedItemRef.current) {
      focusedItemRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [focusedIndex]);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  useEffect(() => {
    if (selectedItem) {
      const selectedOption = options.find((opt) => opt.value == selectedItem);
      if (selectedOption) {
        setSelectedOptions([selectedOption]);
      }
    }
  }, [selectedItem, options]);

  const handleSelect = (selectedOption) => {
    if (disabled) return;
    if (isMulti) {
      const newSelectedOptions = selectedOptions.includes(selectedOption)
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
      setIsSearching(false); // Reset searching state after selection
    }
    setInputValue("");
  };

  const handleFocus = () => {
    if (disabled) return;
    if (selectedOptions.length > 0) {
      const initialSelectedIndex = options.findIndex(
        (opt) => opt.value === selectedOptions[0].value
      );
      setFocusedIndex(initialSelectedIndex);
    }
    setOpen(true);
  };

  const handleBlur = (event) => {
    if (
      event.relatedTarget &&
      (containerRef.current.contains(event.relatedTarget) ||
        listRef.current.contains(event.relatedTarget))
    ) {
      return;
    }
    setOpen(false);
    setIsSearching(false); // Reset searching state on blur
  };

  const handleMouseDown = (event) => {
    if (disabled) return;
    event.preventDefault();
    setOpen((prevOpen) => !prevOpen);
    if (!open) {
      setIsSearching(false); // Reset searching state when opening dropdown
    }
  };

  const handleInputChangeDebounced = async (value) => {
    setInputValue(value);
    
    // Notify parent component about the search
    if (onSearch) {
      onSearch(value);
    }
    
    if (value) {
      setIsSearching(true);
      try {
        const fetchedOptions = await fetchOptions(value);
        setOptions(fetchedOptions);
      } catch (error) {
        console.error("Error fetching options:", error);
        setOptions(externalOptions || []);
      }
    } else {
      setIsSearching(false);
      setOptions(externalOptions || []);
    }
  };

  useEffect(() => {
    if (selectedItem) {
      fetchOptions(selectedItem).then((fetchedOptions) => {
        setOptions(fetchedOptions);
      });
    }
  }, [selectedItem]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!open || disabled) return;

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setFocusedIndex((prevIndex) =>
          prevIndex < options.length - 1 ? prevIndex + 1 : 0
        );
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setFocusedIndex((prevIndex) =>
          prevIndex > 0 ? prevIndex - 1 : options.length - 1
        );
      } else if (
        event.key === "Tab" ||
        (event.key === "Enter" && focusedIndex >= 0)
      ) {
        event.preventDefault();
        handleSelect(options[focusedIndex]);
      } else if (event.key === "Escape") {
        setOpen(false);
        setIsSearching(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, focusedIndex, options, disabled]);

  useEffect(() => {
    if (listRef.current && containerRef.current) {
      const listRect = listRef.current.getBoundingClientRect();
      const containerRect = containerRef.current.getBoundingClientRect();

      const spaceBelow = window.innerHeight - containerRect.bottom;
      const spaceAbove = containerRect.top;

      if (spaceBelow < listRect.height && spaceAbove > listRect.height) {
        setDropup(true);
      } else {
        setDropup(false);
      }
    }
  }, [open, options]); // Added options to dependency array

  return (
    <div
      className={`w-full mb-4 mt-2.5 font-medium h-8 relative ${
        disabled ? "opacity-50" : ""
      } ${className}`}
      ref={containerRef}
    >
      <label className="flex text-xs font-bold mt-1" htmlFor={name}>
        {title}
        {redlabel && <p className="text-exit text-sm -mt-1 ml-2">{redlabel}</p>}
      </label>
      <div
        onMouseDown={handleMouseDown}
        style={{ minWidth: dropdownMinWidth }}
        className={` w-${widthdiv ? widthdiv : "full"} flex items-center h-${
          h ? h : "7"
        } px-4 text-sm justify-between rounded dark:bg-input bg-white cursor-pointer ${
          disabled ? "hover:cursor-not-allowed" : ""
        } ${!selectedOptions?.length && "text-gray-700"}`}
        onFocus={handleFocus}
        onBlur={handleBlur}
        tabIndex={disabled ? -1 : 0}
      >
        <div
          className={`truncate ${selectedOptions?.length ? "" : "opacity-30"}`}
        >
          {selectedOptions?.length
            ? selectedOptions.map((opt) => opt?.label).join(", ")
            : title}
        </div>
        {!disabled && (
          <BiChevronDown size={20} className={`${open && "rotate-180"}`} />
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
              onChange={(e) => handleInputChangeDebounced(e.target.value)}
              placeholder="Search..."
              className={cn(
                "flex h-7 mt-2 ml-1 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm transition-colors file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300",
                className
              )}
              disabled={disabled}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onKeyDown={onKeyDown}
            />
          </div>
          <div className="w-full py-2 bg-white dark:bg-input ">
            <ul
              ref={listRef}
              style={{ minWidth: dropdownMinWidth }}
              className={`
              ${dropup ? "bottom-full -mt-6 " : "top-full"}
                bg-white dark:bg-input overflow-y-auto  w-full  max-h-60  border-t-2 border-y-grey
                `}
              tabIndex={-1}
              onMouseDown={(e) => e.preventDefault()}
            >
              {options.length > 0 ? (
                options.map((opt, index) => (
                  <li
                    key={opt.value}
                    className={`p-2 text-sm hover:bg-grey hover:text-black dark:text-white cursor-pointer ${
                      focusedIndex === index ? "bg-grey text-black" : ""
                    }`}
                    data-value={opt.value}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleSelect(opt)}
                    ref={focusedIndex === index ? focusedItemRef : null}
                  >
                    {opt?.label}
                  </li>
                ))
              ) : (
                <li className="p-2 text-sm text-gray-500 dark:text-gray-400">
                  No options found
                </li>
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventorySelect1;