import { Checkbox } from "antd";

const Acheckbox = ({ name, handleInputChange, label, value, disabled }) => {
  const handleCheckboxChange = (checked) => {
    handleInputChange(name, checked);
  };

  return (
    <div className="">
      <Checkbox
        onChange={(e) => handleCheckboxChange(e.target.checked)}
        checked={value}
        disabled={disabled}
      >
        <label className="flex capitalize font-bold text-xs text-black dark:text-white" htmlFor={name}>
          {label?.toLowerCase()}
        </label>
      </Checkbox>
    </div>
  );
};

export default Acheckbox;
