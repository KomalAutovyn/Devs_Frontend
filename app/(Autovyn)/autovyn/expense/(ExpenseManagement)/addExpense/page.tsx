"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import axios from "axios";
import React, { useState, useRef, useEffect } from "react";
import { FaUsers } from "react-icons/fa";
import { MdDelete, MdNoteAdd } from "react-icons/md";
import Swal from "sweetalert2";
import Fselect from "@/components/atoms/Fselect";
import Ainput from "@/components/atoms/Input";
import { Wallet } from "lucide-react";
// Mock function to simulate fetching data from a database

const DynamicTable = () => {
  const user = useCurrentUser();
  function showSideAlert(message, type) {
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
  }

  const [loader, setloader] = useState(true);
  const [templates, setTemplates] = useState([]);
  const [tableData, setTableData] = useState([]);
  const [branch, setbranch] = useState([]);
  const [EMPLOYEE, setEMPLOYEE] = useState([]);
  const [selectedTemp, setselectedTemp] = useState<{
    id: number;
    name: string;
  }>();
  const [columns, setColumns] = useState([]);
  const [selectedtempId, setselectedtempId] = useState(null);
  const [selectedEmp, setselectedEmp] = useState(null);
  const [Remark, setRemark] = useState(null);
  const [selectedBranch, setselectedBranch] = useState(null);
  const [constraints, setConstraints] = useState([]);
  const [varable, setvarable] = useState(0);

  // const columns = ['LOCATION', "description", 'name', 'age', 'email', 'UOM', 'RATE', 'QTY', 'AMOUNT'];
  // const constraints = {
  //   description: { type: "TEXT", required: false },
  //   LOCATION: { type: "TEXT", required: false },
  //   name: { type: "TEXT", required: false },
  //   age: { type: "TEXT", required: false },
  //   email: { type: "TEXT", required: false },
  //   UOM: { type: "TEXT", required: false },
  //   RATE: { type: "TEXT", required: true },
  //   QTY: { type: "NUMBER", required: true },
  //   AMOUNT: { type: "NUMBER", required: false },
  // };

  // const columns = ["description", "LOCATION", "UOM", "Rate", "QTY", "Amount"];
  const inputRefs = useRef([]);

  useEffect(() => {
    BranchApi();
    tabledataapi();
    setselectedBranch(user?.branch);
  }, []);
  useEffect(() => {
    if (varable) {
      handletemplateChange();
    }
  }, [varable]);

  useEffect(() => {
    if (tableData.length === 0) {
      addNewRow();
    }
  }, [tableData]);

  const BranchApi = async () => {
    setloader(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/branch/onlybranch`,
        user,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      response.data.data = await Promise.all(
        response.data.data?.map(async (item) => ({
          value: item.Code,
          label: item.Name,
        }))
      );

      console.log(response.data.data, "this is branch ");
      const filteredBranches = filterBranches(response.data.data, user?.branch);

      // Set the filtered branches
      setbranch(filteredBranches);

      setTimeout(() => {
        setloader(false);
      }, 700);
    } catch (error) {
      console.error("Error fetching branches:", error);
      return { error: "Unknown Error Found" }; // Return a meaningful error message
    }
  };
  function filterBranches(data, userBranches) {
    // Split the user's branches into an array
    const branchList = userBranches?.toString()?.split(",") || [];
    console.log(branchList, "branchList");

    return data.filter((item) => branchList.includes(item.value?.toString()));
  }
  const handleInputChange = (rowIndex, field, value, inputIndex) => {
    const constraint = constraints[field].type;

    if (constraint === "NUMBER") {
      if (!isNaN(value)) {
        const newData = tableData.map((item, index) => {
          if (index === rowIndex) {
            const updatedItem = { ...item, [field]: value?.trim() };
            if (updatedItem["RATE"] && parseFloat(updatedItem["QTY"]))
              updatedItem["AMOUNT"] =
                parseFloat(updatedItem["RATE"]) *
                  parseFloat(updatedItem["QTY"]) || null;
            return updatedItem;
          }
          return item;
        });
        setTableData(newData);
      }
    } else if (constraint === "TEXT" || constraint === "DATE") {
      const newData = tableData.map((item, index) => {
        if (index === rowIndex) {
          return { ...item, [field]: value };
        }
        return item;
      });
      setTableData(newData);
    } else if (constraint === "DOC") {
      const allowedFileTypes = ["image/png", "image/jpeg", "application/pdf"];

      if (!allowedFileTypes.includes(value?.type) && value) {
        // Clear the input and the reference
        if (inputRefs.current[inputIndex]) {
          inputRefs.current[inputIndex].value = "";
        }
        showSideAlert(`Only images or PDF files are allowed.`, "warning");
        return;
      }

      const newData = tableData.map((item, index) => {
        if (index === rowIndex) {
          return { ...item, [field]: value };
        }
        return item;
      });
      setTableData(newData);
    }
  };

  const handleInputForm = (name, value) => {
    setselectedTemp(value);
    if (value) {
      setvarable((prev) => prev + 1);
    }
  };
  const handleInputRemark = (name, value) => {
    setRemark(value);
  };
  const handleInputForm1 = (name, value) => {
    setselectedEmp(value);
  };
  const handleInputForm2 = (name, value) => {
    setselectedBranch(value);
  };
  const handleKeyDown = (e, rowIndex, columnIndex) => {
    if (e.key === "Tab") {
      const lastRow = tableData[tableData.length - 1];
      if (
        rowIndex === tableData.length - 1 &&
        columnIndex === columns.length - 1
      ) {
        e.preventDefault();
        addNewRow();
      }
    }
  };
  const addNewRow = async () => {
    const lastRow = tableData[tableData.length - 1];
    if (lastRow) {
      for (const [field, constraint] of Object.entries(constraints)) {
        const value = lastRow[field];
        if (
          constraint.required &&
          (value === null ||
            value === undefined ||
            value?.toString()?.trim() === "")
        ) {
          showSideAlert(
            `Please fill in the ${field} before adding a new one.`,
            "warning"
          );
          return;
        }
      }
    }
    const newRow = { LOCATION: selectedBranch?.toString()?.split(",")[0] };
    setTableData([...tableData, newRow]);
  };
  const handleDeleteRow = (rowIndex) => {
    const newData = tableData.filter((item, index) => index !== rowIndex);
    setTableData(newData);
  };

  const tabledataapi = async () => {
    setloader(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/templateFetch`,
        {
          EMPCODE: user?.EMPCODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      setEMPLOYEE(result.data.employee);
      result.data.data = await Promise.all(
        result.data.data?.map(async (item) => ({
          value: item.id,
          label: item.name,
        }))
      );

      setTemplates(result.data.data);
      setTimeout(() => {
        setloader(false);
      }, 700);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const handletemplateChange = async () => {
    setloader(true);
    if (!selectedTemp) {
      setloader(false);
      return;
    }
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/EditTemplate`,
        {
          template: { id: selectedTemp?.value, name: selectedTemp.label },
          Created_By: user?.id,
          EMPCODE: user?.EMPCODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      const columns = result.data.data?.map((item) => item.Field_Name);

      const constraints = result.data.data?.reduce((acc, item) => {
        acc[item.Field_Name] = {
          type: item.Field_Type,
          required: item.Field_Req === 1 ? true : false,
        };
        return acc;
      }, {});
      // setbtnBlock(false)
      setColumns(columns);
      setselectedtempId(selectedTemp);
      setConstraints(constraints);
      setTableData([]);
      // setTemplateName(result.data.temlatename);
      // seteditTemp(template)
      setTimeout(() => {
        setloader(false);
      }, 700);
      // setTemplates(result.data.data)
    } catch (error) {
      setTimeout(() => {
        setloader(false);
      }, 700);
      console.error("Error fetching data:", error);
    }
  };
  const handleSubmit = async () => {
    setloader(true);

    const lastRow = tableData[tableData.length - 1];
    if (lastRow) {
      for (const [field, constraint] of Object.entries(constraints)) {
        const value = lastRow[field];
        if (
          constraint.required &&
          (value === null ||
            value === undefined ||
            value?.toString()?.trim() === "")
        ) {
          setloader(false);

          showSideAlert(
            `Please fill in the ${field} in last row before Saving the Expense`,
            "warning"
          );
          return;
        }
      }
    }
    if (!user?.EMPCODE) {
      setloader(false);

      showSideAlert(
        "Please update your employee code first on your user",
        "warning"
      );
      return;
    }
    if (!Remark) {
      setloader(false);

      showSideAlert("Please Enter Remark", "warning");
      return;
    }
    console.log();
    if (selectedBranch?.toString()?.includes(",")) {
      setloader(false);

      showSideAlert(
        "Please select main location from which you are adding expense",
        "warning"
      );
      return;
    }
    const formData = new FormData();
    tableData.forEach((row, rowIndex) => {
      Object.keys(row).forEach((key) => {
        if (row[key] instanceof File) {
          formData.append(`row${rowIndex}_${key}`, row[key]);
        } else {
          formData.append(`row${rowIndex}_${key}`, row[key]);
        }
      });
    });
    console.log(selectedTemp, "askjjdhkashd");

    formData.append("selectedTemp", selectedtempId?.value);
    formData.append("Created_By", user?.EMPCODE);
    formData.append("EMPCODE", selectedEmp);
    formData.append("Remark", Remark);
    formData.append("selectedBranch", selectedBranch?.toString());

    try {
      // const response = await axios.post('http://localhost:5000/upload', formData, {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/saveExpense`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            compcode: user?.Comp_Code,
          },
        }
      );

      setRemark(null);
      setTableData([]);
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Expense saved successfully.",
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "error!",
        text: `${error.response?.data?.message}`,
      });
      console.error("Error uploading files:", error);
    } finally {
      setTimeout(() => {
        setloader(false);
      }, 700);
    }
  };

  return (
    <div className="w-full overflow-x-hidden">
      <div className="rounded-lg mb-4 bg-white shadow-md  dark:bg-dark px-6 py-2">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {" "}
          <div className="flex">
            <Wallet
              className="w-8 h-8 text-green-500 mt-1"
              size={30}
              title="Expense Management"
            />
            <MediumTitle text="Add Expense Details" />
          </div>
          <div className="sm:w-1/2 md:w-1/4 flex justify-normal items-center gap-4">
            <Fselect
              setFirst={true}
              name="TemplateMain"
              option={templates}
              handleChangeData={handleInputForm}
              errorMsg={!templates.length ? "No options Found" : ""}
            />
            <Button
              // disabled={btnBlock ? false : true}
              type="button"
              variant={"save"}
              onClick={handletemplateChange}
            >
              Set
            </Button>

            <Button variant={"print"} onClick={() => history.back()}>
              Back
            </Button>
          </div>
        </div>
      </div>
      <div className="rounded-lg mb-4 bg-white shadow-md  dark:bg-dark px-6 py-2">
        <div className="flex flex-col md:flex-row md:items-start justify-start gap-4">
          <div className="sm:w-1/2 md:w-1/4">
            <Fselect
              initialValue={user?.EMPCODE}
              name="employee"
              option={EMPLOYEE}
              handleInputChange={handleInputForm1}
              title={"Select employee"}
              errorMsg={!EMPLOYEE.length ? "No options Found" : ""}
            />
          </div>
          <div className="sm:w-1/2 md:w-1/4">
            <Fselect
              name="LOCATION1"
              initialValue={user?.branch}
              option={branch}
              handleInputChange={handleInputForm2}
              title={"Branch"}
              errorMsg={!branch.length ? "No options Found" : ""}
            />
          </div>
          <div className="sm:w-1/2 md:w-1/4 flex-col justify-end mt-auto">
            <Ainput
              type={"text"}
              name={"Remark"}
              title="Remark"
              value={Remark || ""}
              handleInputChange={handleInputRemark}
              className="ring-1 focus-visible:ring-2 -mt-1"
            />
          </div>
          <div className="sm:w-1/2 md:w-1/4 mt-auto">
            <Button
              // disabled={btnBlock ? false : true}
              type="button"
              variant={"save"}
              onClick={handleSubmit}
            >
              Save Expense
            </Button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-12 relative">
        <div className="mt-1 col-span-12 w-full">
          <div className="overflow-x-auto w-full h-[400px]  bg-white shadow-md rounded-lg shadow-primary dark:bg-dark px-6 py-2">
            <MediumTitle text={selectedtempId?.label} />

            <table className="border-collapse table-auto w-full text-sm shadow-md">
              <thead>
                <tr>
                  <th className="border py-2 px-4 text-center uppercase">
                    Sr.
                  </th>
                  {/* <th className="border py-2 px-4 text-center uppercase">LOCATION</th> */}
                  {columns.map((column, index) => (
                    <th
                      key={index}
                      className="border py-2 px-4 text-center uppercase"
                    >
                      {column}
                    </th>
                  ))}

                  <th className="border py-2 px-4 text-center uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((item, rowIndex) => (
                  <tr key={rowIndex} className="hover:bg-gray-100">
                    <td className="border text-center">{rowIndex + 1}</td>
                    {columns.map((column, columnIndex) => {
                      if (column === "LOCATION") {
                        return (
                          <td key={columnIndex} className="border">
                            <select
                              value={item[column]}
                              onChange={(e) =>
                                handleInputChange(
                                  rowIndex,
                                  column,
                                  e.target.value,
                                  `${rowIndex}-${columnIndex}`
                                )
                              }
                              className="flex h-9 w-full dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                            >
                              <option value="" disabled>
                                Select LOCATION
                              </option>
                              {branch?.map((LOCATION, index) => (
                                <option key={index} value={LOCATION?.value}>
                                  {LOCATION?.label}
                                </option>
                              ))}
                            </select>
                          </td>
                        );
                      } else {
                        return (
                          <td key={columnIndex} className="border">
                            <input
                              type={
                                constraints[column].type === "DOC"
                                  ? "file"
                                  : constraints[column].type === "DATE"
                                  ? "date"
                                  : "text"
                              }
                              value={
                                constraints[column].type === "DOC"
                                  ? undefined
                                  : item[column]
                                  ? item[column]
                                  : ""
                              }
                              accept={
                                constraints[column].type === "DOC"
                                  ? "image/*,application/pdf"
                                  : undefined
                              }
                              onChange={(e) =>
                                handleInputChange(
                                  rowIndex,
                                  column,
                                  constraints[column].type === "DOC"
                                    ? e.target.files[0]
                                    : e.target.value,
                                  `${rowIndex}-${columnIndex}`
                                )
                              }
                              onKeyDown={(e) =>
                                handleKeyDown(e, rowIndex, columnIndex)
                              }
                              ref={
                                constraints[column].type === "DOC"
                                  ? (el) =>
                                      (inputRefs.current[
                                        `${rowIndex}-${columnIndex}`
                                      ] = el)
                                  : null
                              }
                              className="flex h-9 w-full dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                            />
                          </td>
                        );
                      }
                    })}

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
                className="h-7 w-7 text-green-500 hover:cursor-pointer "
                onClick={() => addNewRow()}
              />
            </div>
          </div>
          <div className="flex justify-end mt-4"></div>
          <HashloaderComponent isLoading={loader} />
        </div>
      </div>
    </div>
  );
};

export default DynamicTable;

//comment
