


// "use client"
// import React, { useEffect, useState } from "react";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// const SelectSearch = ({
//   title,
//   options,
//   name,
//   selectedValue,
//   handleInputChange,
//   isSelectAll,
//   readOnly,
//   redlabel,
//   disabled,
//   className,
//   uppertitle,
//   ...props
// }) => {
//   const [selected, setSelected] = useState(selectedValue);

//   useEffect(() => {
//     setSelected(selectedValue);
//   }, [selectedValue]);

//   const handleSelectionChange = (newValue) => {
//     setSelected(newValue);
//     handleInputChange(name, newValue);
//   };

//   return (
//     <div className="relative w-full ">
//       <label
//         className={`flex font-bold text-xs mt-1 mb-1 ${className}`}
//         htmlFor={name}
//       >
//         {title}
//         {uppertitle && (
//           <span className="ml-1">{uppertitle.toUpperCase()}</span>
//         )}
//         {redlabel && <p className="text-exit text-xs -mt-1 ml-2">{redlabel}</p>}
//       </label>
//       <Select value={selected} onValueChange={handleSelectionChange} {...props}>
//         <SelectTrigger className={`w-full ${className}`} disabled={disabled}>
//           <SelectValue></SelectValue>
//         </SelectTrigger>
//         <SelectContent>
//           {Array.isArray(options) && (
//             <>
//               {isSelectAll && options.length > 1 && <SelectItem value={options.length > 1 ? options?.map((option) => option.value)?.join(',') : 'ALL'} >All {title?.toUpperCase()}</SelectItem>}
//               {/* {isSelectAll && <SelectItem value="all">Select All</SelectItem>} */}
//               {options.map(({ value, label }, index) => (
//                 <SelectItem key={index} value={value?.toString()}>
//                   {label}
//                 </SelectItem>
//               ))}
//             </>
//           )}
//         </SelectContent>
//       </Select>
//     </div>
//   );
// };

// export default SelectSearch;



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
  redlabel,
  disabled,
  className,
  uppertitle,
   labelClass,
  ...props
}) => {
  const [selected, setSelected] = useState(selectedValue);

  useEffect(() => {
    setSelected(selectedValue);
  }, [selectedValue]);

  const handleSelectionChange = (newValue) => {
    setSelected(newValue);
    handleInputChange(name, newValue);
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
    <div className="relative w-full ">
       <label
        className={`flex font-semibold text-sm mt-1 mb-2 text-[#193A69] dark:text-[#E2E8F0] ${labelClass || 'text-xs'}`}
        htmlFor={name}
      >
        {toTitleCase(title)}
        {uppertitle && (
          <span className="ml-1">{uppertitle}</span>
        )}
        {redlabel && <p className="text-exit text-xs -mt-1 ml-2">{redlabel}</p>}
      </label>
      <Select value={selected} onValueChange={handleSelectionChange} {...props}>
        <SelectTrigger className={`w-full ${className} text-[15px]`} disabled={disabled} >
          <SelectValue></SelectValue>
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


