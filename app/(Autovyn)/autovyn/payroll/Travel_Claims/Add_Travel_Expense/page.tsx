"use client";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import SmallTitle from "@/components/atoms/smallTitle";
import React, { useEffect, useRef, useState } from "react";
import { MdAddLocation } from "react-icons/md";
import { MdOutlineCurrencyRupee } from "react-icons/md";
import { RxQuestionMarkCircled } from "react-icons/rx";
import { BsFillFileEarmarkImageFill } from "react-icons/bs";
import AButton from "@/components/atoms/Buttton";
import Swal from "sweetalert2";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { MdDelete } from "react-icons/md";
import axios from "axios";
import HashloaderComponent from "@/components/Templates/hashloader";
import DataTable from "@/components/Templates/reactTable";
import AinputDate from "@/components/atoms/dateInput";
import { Button } from "@/components/ui/button";
import { FaUsers } from "react-icons/fa";

export default function AddTravelExpense() {
  const columns1 = [
    { Header: "Sr No.", accessor: (row, i) => i + 1 },
    { Header: "DATE", accessor: "expenseDate" },
    { Header: "EXP_TYPE", accessor: "expenseHead" },
    { Header: "LOCATION", accessor: "expenseLocation" },
    { Header: "Exp_AMOUNT", accessor: "expenseAmount", align: "right" },
    { Header: "EXP_AMOUNT_Limit", accessor: "expLimit", align: "right" },
    { Header: "REMARK", accessor: "expenseRemark" },
    {
      Header: "IMAGE",
      accessor: "imageSrc",
      Cell: ({ row }) => (
        <img
          src={URL.createObjectURL(row.original.imageSrc)}
          alt="Uploaded"
          className="w-14 h-8 object-cover"
        />
      ),
    },
    {
      Header: "DELETE",
      accessor: "delete",
      Cell: ({ row }) => (
        <MdDelete
          className="text-exit ml-4 cursor-pointer h-7 w-6"
          onClick={() => handleDelete(row.index)}
        />
      ),
    },
  ];

  const [formData, setFormData] = useState({
    imageSrcArray: [],
    imagePath: "",
  });

  const [imageSrc, setImageSrc] = useState(null);
  const [empData, setempData] = useState(null);

  const handleFileChange = (event: any) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith("image/")) {
      setImageSrc(file);
    }
  };

  function showSideAlert(message: any, type: any) {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 3000,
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

  function getCurrentDate(monthsBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = today.getDate();
    if (month < 10) {
      month = "0" + month;
    }
    if (day < 10) {
      day = "0" + day;
    }
    return `${year}-${month}-${day}`;
  }

  const [isLoading, setIsLoading] = useState(false);
  const [expense_type, setExpense_type] = useState([]);
  const user = useCurrentUser();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/mobile/getExpenseTypeList`,
        {
          params: {
            candCode: user?.EMPCODE,
          },
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      // console.log(response, "hello");

      const formattedData = response.data.Result.map((item) => ({
        value: item.Misc_Code,
        label: item.Misc_Name,
        expLimit: item.exp_limit,
      }));

      setExpense_type(formattedData);
      setempData({
        empName: response.data.EMPLOYEEDATA.empName,
        Designation: response.data.EMPLOYEEDATA.EMPLOYEEDESIGNATION,
      });
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const SavidAllData = async () => {
    // console.log(allData, "data")
    // console.log(data, "data")
    try {
      if (allData.length === 0) {
        showSideAlert("Please add data in the table.", "warning");
        return;
      }
      const formData1 = new FormData();
      formData1.append("empCode", user?.EMPCODE);
      formData1.append("date", data.expenseDate);
      formData1.append("remark", "Approvaal Raised from Website");
      formData1.append("empName", empData.empName);
      formData1.append("expenseArray", JSON.stringify(allData));

      for (let i = 0; i < formData.imageSrcArray.length; i++) {
        formData1.append("punchIn[]", formData.imageSrcArray[i]);
      }
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/mobile/addTravelExpense`,
        formData1,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      // console.log(response, "ok");
      setAllData([]);
      setFormData({
        imageSrcArray: [],
        imagePath: "",
      });
      Swal.fire({
        icon: "success",
        title: "Success!",
        timer: 1000,
        text: "Data saved successfully.",
      });
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const [counter, setCounter] = useState(1);
  const [allData, setAllData] = useState([]);
  const [data, setData] = useState({
    expenseDate: getCurrentDate(),
    miscCode: "",
    empName: "",
    expenseRemark: "",
    imageSrc: null,
  });

  const handleInputChange = (name: any, value: any) => {
    if (name === "miscCode") {
      const selectedExpenseType = expense_type.find(
        (expense) => expense.value == value
      );
      const selectedExpenseLabel = expense_type.find(
        (expense) => expense.value == value
      );
      if (selectedExpenseType) {
        setData((prevData) => ({
          ...prevData,
          [name]: value,
          expenseHead: selectedExpenseLabel?.label,
          expLimit: selectedExpenseType?.expLimit,
        }));
      }
    } else {
      setData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  const AddDataTable = () => {
    if (
      data.expenseDate === "" ||
      data.expenseLocation === "" ||
      data.expenseHead === "" ||
      data.expenseRemark === "" ||
      data.expenseAmount === ""
    ) {
      showSideAlert("Please fill all input fields correctly...", "warning");
    } else if (imageSrc === null) {
      Swal.fire({
        icon: "warning",
        title: "",
        text: "Please select an image...",
      });
    } else if (parseFloat(data.expenseAmount) > parseFloat(data.expLimit)) {
      showSideAlert(
        "Expense amount should match or be less than the expense amount limit",
        "warning"
      );
      return;
    } else {
      if (imageSrc) {
        setFormData((prevData) => ({
          ...prevData,
          imageSrcArray: [...prevData.imageSrcArray, imageSrc],
        }));
      }

      setAllData((prevAllData): any => [
        ...prevAllData,
        { ...data, imageSrc: imageSrc },
      ]);
      setCounter((prevCounter) => prevCounter + 1);
      showSideAlert("Expense added successfully.", "successfully");
    }

    setImageSrc(null);
    document.getElementById("imageInput").value = "";
    setFormData((prevData) => ({
      ...prevData,
      imagePath: "",
    }));

    setData({
      expenseDate: getCurrentDate(),
      miscCode: "",
      empName: "",
      Designation: "",
      expenseHead: "",
      expenseLocation: "",
      expenseAmount: "",
      expLimit: "",
      expenseRemark: "",
    });
  };
  const handleDelete = (index: any) => {
    const newData = [...allData];
    newData.splice(index, 1);
    setAllData(newData.map((item, idx) => ({ ...item, number: idx + 1 })));
    const newImageSrcArray = [...formData.imageSrcArray];
    newImageSrcArray.splice(index, 1);
    // console.log("New imageSrcArray after deletion:", newImageSrcArray);
    setFormData((prevData) => ({
      ...prevData,
      imageSrcArray: newImageSrcArray,
    }));

    showSideAlert("Expense deleted successfully", "successfully");
  };

  return (
    <>
      <div className="grid grid-cols-12 p-4 gap-2">
        <div className="col-span-12 md:col-span-12 lg:col-span-5 shadow-signUp rounded-2xl bg-gray-100 dark:bg-dark">
          <div className="p-4">
            <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex gap-x-2">
                  <FaUsers size={34} className="mt-1" title="Payroll" />
                  <SmallTitle text="add travel expense" />
                </div>
                <div className="flex justify-between gap-x-2">
                  <Button variant={"save"} onClick={SavidAllData}>
                    Save
                  </Button>

                  <Button
                    variant={"print"}
                    onClick={() => window.history.back()}
                  >
                    Back
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4 mt-4">
              <div className="col-span-12 md:col-span-6">
                <Ainput
                  type={"text"}
                  title="EmpCode"
                  name="EmpCode1"
                  value={user?.EMPCODE}
                  handleInputChange={handleInputChange}
                />
              </div>

              <div className="col-span-12 md:col-span-6">
                <Ainput
                  type={"text"}
                  title="EmpName"
                  name="empName"
                  value={empData?.empName}
                  handleInputChange={handleInputChange}
                />
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4 mt-4">
              <div className="col-span-12 md:col-span-6">
                <Ainput
                  type={"text"}
                  title="Designation"
                  name="Designation"
                  value={empData?.Designation}
                  handleInputChange={handleInputChange}
                />
              </div>

              <div className="col-span-12 md:col-span-6 relative">
                <Ainput
                  type="text"
                  title="Enter Location"
                  placeholder="Enter City Name"
                  name="expenseLocation"
                  value={data.expenseLocation}
                  handleInputChange={handleInputChange}
                />
                <MdAddLocation className="absolute top-8 right-4 h-5 w-8 -mt-1 text-exit" />
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4 mt-4">
              <div className="col-span-12 md:col-span-6">
                <AinputDate
                  type={"date"}
                  title="Date"
                  name="expenseDate"
                  value={data.expenseDate}
                  handleInputChange={handleInputChange}
                />
              </div>

              <div className="col-span-12 md:col-span-6">
                <SelectSearch
                  title={"Select Expense Type"}
                  name="miscCode"
                  selectedValue={data.miscCode} //api
                  handleInputChange={handleInputChange}
                  options={expense_type}
                />
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4 mt-4">
              <div className="col-span-12 md:col-span-6 relative">
                <Ainput
                  type={"number"}
                  title={"Expense Amount"}
                  name="expenseAmount"
                  value={data.expenseAmount}
                  handleInputChange={handleInputChange}
                />
                <MdOutlineCurrencyRupee
                  className="absolute top-8 right-4 h-5 w-8  -mt-1 "
                  style={{ color: "goldenrod" }}
                />
              </div>
              <div className="col-span-12 md:col-span-6 relative">
                <Ainput
                  type={"text"}
                  title="Expense Amount Limit"
                  name="expLimit"
                  value={data.expLimit} //api
                  disabled={true}
                  handleInputChange={handleInputChange}
                />
                <MdOutlineCurrencyRupee
                  className="absolute top-8 right-4 h-5 w-8  -mt-1  "
                  style={{ color: "goldenrod" }}
                />
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4 mt-4">
              <div className="col-span-12 md:col-span-6 relative">
                <Ainput
                  type={"text"}
                  title={"Remark"}
                  placeholder="Enter Remark Here..."
                  name="expenseRemark"
                  value={data.expenseRemark}
                  handleInputChange={handleInputChange}
                />
                <RxQuestionMarkCircled className="absolute top-8 right-4 h-5 w-8 -mt-1 text-exit" />
              </div>
              <div className="col-span-12 md:col-span-6 relative">
                <input
                  type="file"
                  name="image"
                  id="imageInput"
                  // value={formData.imagePath}
                  accept="image/png, image/jpeg, image/jpg"
                  className="mt-5 border-0 px-1.5 py-1.5 bg-white dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                  onChange={handleFileChange}
                />

                {imageSrc && (
                  <div className="flex gap-4 flex-wrap mt-3">
                    <img
                      src={URL.createObjectURL(imageSrc)}
                      alt="Selected Image"
                      className="w-full h-24 object-cover rounded"
                    />
                  </div>
                )}
                <BsFillFileEarmarkImageFill className="absolute top-8 right-4 h-5 w-8 -mt-1 text-primaryop" />
              </div>
              {formData.imagePath && (
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  {formData.imagePath.name}
                </p>
              )}
            </div>
            <div className="grid grid-cols-12 gap-4 mt-2">
              <div className="col-span-12 flex justify-center">
                <AButton
                  text="add expense"
                  color="primary"
                  onClick={AddDataTable}
                  type="submit"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-12 lg:col-span-7 shadow-signUp rounded-2xl bg-gray-100 dark:bg-dark">
          <DataTable
            columns={columns1}
            data={allData.sort(
              (a, b) => new Date(a.expenseDate) - new Date(b.expenseDate)
            )}
            filterPosition="FilterData"
            numericFilterColumns={[]}
          />
        </div>
        <HashloaderComponent isLoading={isLoading} />
      </div>
    </>
  );
}
