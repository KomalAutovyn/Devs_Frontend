import { Checkbox } from "antd";
import MediumTitle from "../atoms/MediumTitle";

const BranchRightsSection = ({
  data,
  selected,
  handleCheckbox,
  SelectAllChange,
  Title,
}) => {
  return (
    <div className="relative  flex flex-col dark:bg-primary dark:bg-opacity-10  break-words w-full mb-6 shadow-lg rounded-lg bg-blueGray-100 border-0">
      <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1 uppercase">
        <div className="text-center flex justify-between">
          <Checkbox
            className=" text-xl font-bold dark:text-white"
            indeterminate={selected.length > 0 && selected.length < data.length}
            checked={selected.length === data.length}
            onChange={SelectAllChange}
          >
            <MediumTitle text={"Select All"} />
          </Checkbox>
          <MediumTitle text={Title} />
        </div>
      </div>

      <div className="flex-auto px-8  lg:px-10 mt-1 py-0.5 h-[360px] overflow-y-scroll ">
        {data.map((branch) => (
          <div key={branch.Code}>
            <Checkbox
              key={branch.Code}
              checked={selected.includes(branch.Code)}
              onChange={() => handleCheckbox(branch.Code)}
              className="dark:text-white w-1/2 font-semibold uppercase whitespace-nowrap"
            >
              {branch.Code} - {branch.Name}
            </Checkbox>
            <br />
          </div>
        ))}
      </div>

      <div className="py-1.5"> </div>
    </div>
  );
};

export default BranchRightsSection;
