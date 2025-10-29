import React, { ChangeEvent, FC, InputHTMLAttributes } from "react";
import { Input } from "../ui/input";

interface UpperscseinputProps extends InputHTMLAttributes<HTMLInputElement> {
  title: string;
  type: string;
  name: string;
  onInput: (name: string, value: string) => void;
  handleInputChange: (name: string, value: string) => void;
  required?: boolean;
  value: string | number | null;
  readOnly?: string; // Should be readOnly, not readonly
  errorMessage?: string;
}

const Uppercaseinput: FC<AinputProps> = ({
  title,
  type,
  name,
  handleInputChange,
  required,
  value,
  readOnly,
  errorMessage,
  onInput,
}) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.toUpperCase();
    handleInputChange(name, value);
  };

  return (
    <div className="relative w-full">
      <label className="flex  capitalize text-xs mb-1" htmlFor={name}>
        {title}{errorMessage && <p className="text-exit text-xs ml-2 ">{errorMessage}</p>}
      </label>

      <Input
        type={type}
        name={name}
        onChange={handleChange}
        value={value || ""}
        readOnly={readOnly}
        required={required}
        onInput={onInput}
      />

    </div>
  );
};

export default Uppercaseinput;
