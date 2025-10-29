"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import axios from "axios";
import React, { useState, useEffect } from "react";
import { FaUsers } from "react-icons/fa";
import { MdDelete, MdNoteAdd } from "react-icons/md";
import Swal from "sweetalert2";
import Fselect from "@/components/atoms/Fselect";
import Ainput from "@/components/atoms/Input";

const DynamicTable = () => {
  const user = useCurrentUser();
  
  const [loader, setLoader] = useState(false);
  const [Gh, setGh] = useState([]);
  const [Tl, setTl] = useState([]);
  const [Dse, setDse] = useState([]);
  const [formData, setFormData] = useState({});
  const [tableData, setTableData] = useState([{ DSE: "", FROM: "", UPTO: "" }]);
  const columns = [
    { Field_Name: "FROM", Field_Type: "DATE", Field_Req: 1, Field_Attr: 1 },
    { Field_Name: "UPTO", Field_Type: "DATE", Field_Req: 1, Field_Attr: 1 },
  ];

  const showSideAlert = (message, type) => {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 5000,
      timerProgressBar: true,
      customClass: {
        container: "side-alert-container",
        popup: `side-alert-${type}`,
        title: "side-alert-title",
        icon: "side-alert-icon",
      },
    });

    Toast.fire({
      icon: type,
      title: message,
    });
  };

  const handleInputChange = (rowIndex, column, value) => {
    const newData = [...tableData];
    if (!newData[rowIndex]) {
      newData[rowIndex] = {};
    }
    newData[rowIndex][column] = value;
    setTableData(newData);
  };

  const handleFormDataChange = (name, value) => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
      EMPCODE: prevFormData.GROUP_HEAD,
      Created_By: user?.name,
      Export_Type: 1,
      ServerId: 1,
    }));
  };

  const handleKeyDown = (e, rowIndex, columnIndex) => {
    if (e.key === "Tab") {
      if (rowIndex === tableData.length - 1 && columnIndex === columns.length - 1) {
        e.preventDefault();
        addNewRow();
      }
    }
  };

  const addNewRow = () => {
    const newRow = { DSE: "", FROM: "", UPTO: "" };
    setTableData([...tableData, newRow]);
  };

  const handleDeleteRow = (rowIndex) => {
    const newData = tableData.filter((item, index) => index !== rowIndex);
    setTableData(newData);
  };

  useEffect(() => {
    MastersApi();
  }, []);

  const MastersApi = async () => {
    setLoader(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Incentive/findMasters`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setGh(result.data.data.GroupHead[0]);
      setTl(result.data.data.TeamLeader[0]);
      setDse(result.data.data.Dse[0]);
      setLoader(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoader(false);
    }
  };

  const handleSubmit = async () => {
    setLoader(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Incentive/CreateTeam`,
        formData,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log("Response:", response.data);
    } catch (error) {
      console.error("Error uploading files:", error);
    }
    setLoader(false);
  };

  return (
    <div className="w-full overflow-x-hidden">
      <div className="rounded-lg mb-4 bg-white shadow-md dark:bg-dark px-6 py-2">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex">
            <FaUsers size={34} className="mt-1" title="Payroll" />
            <MediumTitle text="Create Team" />
          </div>
        </div>
      </div>
      <div className="rounded-lg mb-4 bg-off shadow-md dark:bg-dark px-6 py-2">
        <div className="flex flex-col md:flex-row md:items-start justify-start gap-4">
          <div className="sm:w-1/2 md:w-1/4">
            <Fselect
              name="GROUP_HEAD"
              option={Gh}
              handleInputChange={handleFormDataChange}
              title={"Group Head"}
              errorMsg={!Gh.length ? "No options Found" : ""}
            />
          </div>
          <div className="sm:w-1/2 md:w-1/4">
            <Ainput
              title="From"
              type="date"
              name="TeamFrom"
              handleInputChange={handleFormDataChange}
            />
          </div>
          <div className="sm:w-1/2 md:w-1/4">
            <Ainput
              title="Upto"
              type="date"
              name="TeamTo"
              handleInputChange={handleFormDataChange}
            />
          </div>
          <div className="sm:w-1/2 md:w-1/4">
            <Fselect
              name="TL"
              option={Tl}
              handleInputChange={handleFormDataChange}
              title={"Team Leader"}
              errorMsg={!Tl.length ? "No options Found" : ""}
            />
          </div>
          <div className="sm:w-1/2 md:w-1/4">
            <Ainput
              title="From"
              type="date"
              name="TeamFrom"
              handleInputChange={handleFormDataChange}
            />
          </div>
          <div className="sm:w-1/2 md:w-1/4">
            <Ainput
              title="Upto"
              type="date"
              name="TeamTo"
              handleInputChange={handleFormDataChange}
            />
          </div>
          <div className="sm:w-1/2 md:w-1/4 mt-5">
            <Button type="button" variant={"save"} onClick={handleSubmit}>
              Create
            </Button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-12 relative">
        <div className="mt-1 col-span-12 w-full">
          <div className="overflow-x-auto w-full h-[400px] bg-off shadow-md rounded-lg shadow-primary dark:bg-dark px-6 py-2">
            <MediumTitle text="DSE Section" />

            <table className="border-collapse table-auto w-full text-sm shadow-md">
              <thead>
                <tr>
                  <th className="border py-2 px-4 text-center uppercase">Sr.</th>
                  <th className="border py-2 px-4 text-center uppercase">DSE</th>
                  {columns.map((column, index) => (
                    <th key={index} className="border py-2 px-4 text-center uppercase">{column.Field_Name}</th>
                  ))}
                  <th className="border py-2 px-4 text-center uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, rowIndex) => (
                  <tr key={rowIndex} className="hover:bg-gray-100">
                    <td className="border text-center">{rowIndex + 1}</td>
                    <td className="border">
                      <Fselect
                        name="DSE"
                        option={Dse}
                        handleInputChange={(name, value) => handleInputChange(rowIndex, 'DSE', value)}
                        errorMsg={!Dse.length ? "No options Found" : ""}
                      />
                    </td>
                    {columns.map((column, columnIndex) => (
                      <td key={columnIndex} className="border">
                        <input
                          type={column.Field_Type.toLowerCase()}
                          value={row[column.Field_Name] || ''}
                          onChange={(e) => handleInputChange(rowIndex, column.Field_Name, e.target.value)}
                          onKeyDown={(e) => handleKeyDown(e, rowIndex, columnIndex)}
                          className="flex h-9 w-full dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>
                    ))}
                    <td className="border py-2 px-4 text-center">
                      <MdDelete
                        className="h-5 w-5 mx-auto text-red-500 hover:cursor-pointer text-exit"
                        onClick={() => handleDeleteRow(rowIndex)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="w-full mt-4 flex justify-end">
              <MdNoteAdd
                className="h-7 w-7 text-green-500 hover:cursor-pointer"
                onClick={addNewRow}
              />
            </div>
          </div>
          <HashloaderComponent isLoading={loader} />
        </div>
      </div>
    </div>
  );
};

export default DynamicTable;
