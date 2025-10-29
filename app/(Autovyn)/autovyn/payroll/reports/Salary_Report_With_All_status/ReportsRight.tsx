
import { Checkbox } from "antd";
import MediumTitle from "../atoms/MediumTitle";
import { useEffect, useState } from "react";
import Ainput from "../atoms/Input";
import { FaSearch } from "react-icons/fa";

const ReportsRight = ({
  data,
  selected,
  handleCheckbox,
  SelectAllChange,
  Title,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState(data);

  const handleData = (name, value) => {
    setSearchTerm(value);
  };

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredData(data);
    } else {
      setFilteredData(
        data.filter(entry =>
          `${entry.value} - ${entry.label}`.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
  }, [searchTerm, data]);

  return (
    <div className="relative flex flex-col bg-white dark:bg-primary dark:bg-opacity-10 shadow-md rounded-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex justify-between items-center p-3 border-b border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-dark rounded-t">
        <Checkbox
          indeterminate={selected.length > 0 && selected.length < data.length}
          checked={selected.length === data.length}
          onChange={SelectAllChange}
          className="text-sm font-semibold dark:text-white"
        >
          <span className="uppercase">{Title}</span>
        </Checkbox>
        <div className="relative w-40">
          <FaSearch className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
          <input
            value={searchTerm}
            onChange={(e) => handleData("searchTerm", e.target.value)}
            placeholder="Search..."
            className="pl-7 pr-2 py-1.5 rounded-md text-sm border border-gray-300 dark:border-gray-600 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* List */}
      <div className="p-3 gap-y-4  overflow-y-auto h-[540px] custom-scrollbar">
        {filteredData.length > 0 ? (
          filteredData.map((branch) => (
            <div key={branch.value} className="whitespace-nowrap">
              <Checkbox
                checked={selected.includes(branch.value)}
                onChange={() => handleCheckbox(branch.value)}
                className="text-sm font-medium uppercase dark:text-white"
              >
                {branch.value} - {branch.label}
              </Checkbox>
            </div>
          ))
        ) : (
          <p className="col-span-2 text-gray-400 text-sm italic">No results found</p>
        )}
      </div>
    </div>
  );
};

export default ReportsRight;