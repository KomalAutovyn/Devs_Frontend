import React, { ChangeEvent, FC, InputHTMLAttributes } from "react";
import { Input } from "@/components/ui/input";

interface AinputProps extends InputHTMLAttributes<HTMLInputElement> {
  title: string;
  type: string;
  name: string;
  redlabel:string;
  onInput:(name: string, value: string) => void;
  handleInputChange: (name: string, value: string) => void;
  required?: boolean;
  value: string | number | null;
  readOnly?: string; // Should be readOnly, not readonly
  errorMessage?: string; 
}

const Ainput: FC<AinputProps> = ({
  title,
  type,
  name,
  handleInputChange,
  required,
  value,
  readOnly,
  redlabel,
  errorMessage, 
  onInput,
  }) => {

 
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    const year = value.split('-')[0];
    if(type == "date"){
      if (year.length <= 4) {
        handleInputChange(name, value);
      };
    }else{
    handleInputChange(name, value);
    }
  };

  return (
    <div className="relative w-full">
     <label className="flex  uppercase  text-sm font-bold mt-1" htmlFor={name}>
        {title}{redlabel &&<p className="text-exit text-xs -mt-[3px] ml-2 ">{redlabel}</p>}{errorMessage && <p className="text-exit text-xs ml-2 ">{errorMessage}</p>}
      </label>

      <Input
        type={type}
        name={name}
        redlabel={redlabel}
        onChange={handleChange}
        value={value || ""}
        readOnly={readOnly}
        required={required}
        onInput={onInput}
      />
     
    </div>
  );
};

export default Ainput;
