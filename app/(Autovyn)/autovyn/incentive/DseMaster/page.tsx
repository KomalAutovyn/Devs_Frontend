"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaBoxOpen, FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import MediumTitle from "@/components/atoms/MediumTitle";
import SmallTitle from "@/components/atoms/smallTitle";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import Eselect from "@/components/atoms/Eselect";
import Ainput from "@/components/atoms/Input";
import { AddMaster, FindMaster } from "@/action/masters";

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

const Approver2 = () => {
  const user = useCurrentUser();
  const showdata = async () => {
    try {
      window.location.href = `${process.env.NEXT_PUBLIC_URL}/Incentive/DseImportFormat?compcode=${user?.Comp_Code}`;
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };
  const YearArray = [
    { label: "2024", value: 2024 },
    { label: "2025", value: 2025 }
  ]
  const generateFinancialYearsArray = () => {
    const currentYear = getCurrentFinancialYear();
    const financialYears = [];

    for (let i = 0; i < 5; i++) {
      const startYear = currentYear - i;
      const endYear = startYear + 1;
      financialYears.push({
        value: `${startYear}`,
        label: `${startYear}`,
      });
    }

    return financialYears;
  };
  const getCurrentFinancialYear = () => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const financialYearStartMonth = 3; // April (0-indexed)

    // Check if the current month is before April
    if (currentDate.getMonth() < financialYearStartMonth) {
      // If so, return the previous year as the start year of the financial year
      return currentYear - 1;
    }

    // Otherwise, return the current year as the start year of the financial year
    return currentYear;
  };
  const yearoptions = generateFinancialYearsArray();

  const monthsArray = [
    { label: "Apr", value: 4 },
    { label: "May", value: 5 },
    { label: "Jun", value: 6 },
    { label: "Jul", value: 7 },
    { label: "Aug", value: 8 },
    { label: "Sep", value: 9 },
    { label: "Oct", value: 10 },
    { label: "Nov", value: 11 },
    { label: "Dec", value: 12 },
    { label: "Jan", value: 1 },
    { label: "Feb", value: 2 },
    { label: "Mar", value: 3 },
  ];
  const [saveDisabled, setSaveDisabled] = useState(false);
  const [updateDisabled, setUpdateDisabled] = useState(true);
  const [isLoading, setisLoading] = useState(false);

  const [excelfile, setFile] = useState();
  const [isLoadingonpage, setisLoadingonpage] = useState(false);
  const [tabledata, setTabledata] = useState([]);
  const [ErrorData, setErrorData] = useState([]);
  const [CorrectData, setCorrectData] = useState([]);
  let fileInputRef = useRef(null);
  const columns = [
    { Header: "UTD", accessor: "UTD", align: "center" },
    { Header: "SR. No.", accessor: "Misc_Code", align: "center" },
    { Header: "Name", accessor: "Misc_Name", align: "center" },
    { Header: "Abbr", accessor: "Misc_Abbr", align: "center" },
    { Header: "Parent", accessor: "Misc_Dtl1", align: "center" },
    {
      Header: "DOJ",
      accessor: "Join_Date",
      align: "center",
      Cell: ({ value }) => {
        const date = new Date(value);
        const formattedDate = date.toLocaleDateString("en-GB");
        return <span>{formattedDate == '01/01/1970' ? null : formattedDate}</span>;
      },
    },


    // {
    //   Header: "Exp. Date",
    //   accessor: "Exp_Date",
    //   align: "center",
    //   Cell: ({ value }) => {
    //     const date = new Date(value);
    //     const formattedDate = date.toLocaleDateString("en-GB");
    //     return <span>{formattedDate}</span>;
    //   },
    // },
  ];

  const handleButtonClick = async () => {
    try {
      setTabledata([]);
      setisLoadingonpage(true);
      const formData = new FormData();
      formData.append("excel", excelfile, excelfile.name);
      formData.append("created_by", user?.name);
      formData.append("Loc_Code", user?.branch);
      formData.append("Month", dates?.MONTH);
      formData.append("Year", dates?.YEAR);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Incentive/DSEImportExcel`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Set the content type for Excel files
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      if (response.status == 200) {
        setErrorData(response?.data?.ErroredData || []);
        setCorrectData(response?.data?.CorrectData || []);
        setisLoadingonpage(false);
      }
      showSideAlert(response.data.Message, "success");
    } catch (error) {
      showSideAlert(
        error?.response?.data?.Message || "Error! Invalid Format",
        "error"
      );
      setisLoadingonpage(false);

      console.error("Error uploading file:", error);
    }
  };
  // const handleChange = (event) => {
  //   const file = event.target.files[0];
  //   setFile(file);
  // };
  const [data, setData] = useState([]);


  const [dates, setDates] = useState({
    MONTH: new Date().getMonth() + 1,
    YEAR: new Date().getFullYear().toString(),
    region: null,
    location: null,
    department: null,
  });
  console.log(dates);
  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const initialFormData = {
    UTD: null,
    Misc_Code: null,
    Misc_Name: null,
    Misc_Abbr: null,
    Misc_Dtl1: null,
    Misc_Add1: null,
    Misc_Add2: null,
    Exp_Date: null,
    Join_Date: null,
    Birth_Date: null,
    Misc_Type: null,
    CC_Group: null,
    CC_Ledg: null,
    Loc_code: null
  }
  const [formData, setFormData] = useState(initialFormData);
  const handleInputChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const [Locaiotn, setLocaiotn] = useState([]);
  const [Tl, setTl] = useState([]);
  const formatDateForInput = (date) => {
    if (!date) return ''; // Ensure empty string for null or undefined
    return new Date(date).toISOString().split('T')[0];
  };
  const [dates1, setDates1] = useState({
    MONTH: new Date().getMonth() + 1,
    YEAR: new Date().getFullYear().toString(),
  })
  const fetchtabledata = async () => {
    setFormData(initialFormData);
    setData([]);
    setUpdateDisabled(true);
    setSaveDisabled(false);
    const data = {
      Misc_Type: 621,
      CC_Group: dates?.MONTH,
      CC_Ledg: dates?.YEAR
    };
    setisLoadingonpage(true);

    MastersApi();

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Incentive/findMastersDetail`,
        data,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setDates1(dates)
      // setGh(result.data.data.GroupHead[0]);
      setData(result.data.data);
      // setDse(result.data.data.Dse[0]);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setisLoadingonpage(false);

    }
    return;
  };
  const Reset = async () => {
    setData([]);
    setFormData(initialFormData);
    setDates({
      MONTH: new Date().getMonth() + 1,
      YEAR: new Date().getFullYear().toString(),
      region: null,
      location: null,
      department: null,
    });
    setDates1({
      MONTH: new Date().getMonth() + 1,
      YEAR: new Date().getFullYear().toString(),
    })
    setUpdateDisabled(true);
    setSaveDisabled(false);
  };
  const ImportFromPrevMonthDSE = async (item) => {
    const data = {
      Misc_Type: 621,
      CC_Group: dates?.MONTH,
      CC_Ledg: dates?.YEAR
    };

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Incentive/ImportFromPrevMonthDSE`,
        data,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      fetchtabledata();
      // setGh(result.data.data.GroupHead[0]);
      // setData(result.data.data);
      // setDse(result.data.data.Dse[0]);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    return;
  };
  const MastersApi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Incentive/findMasters`,
        dates,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      // setGh(result.data.data.GroupHead[0]);
      setTl(result.data.data.TeamLeader[0]);
      setLocaiotn(result.data.data.Location[0]);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const FindEmployeeApi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Incentive/findEmployeeName`,
        {
          Misc_Name: formData.Misc_Name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setFormData({
        ...formData,
        Misc_Abbr: result.data.data[0][0].Misc_Abbr,
      });
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const handleKeyDown = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      FindEmployeeApi();
    }
  };
  const handleRowDoubleClick = (row) => {
    console.log(row)
    setFormData({
      ...row,
      Loc_code: row.Loc_code?.toString(),
      Join_Date: row.Join_Date ? new Date(row.Join_Date).toISOString() : null, // Ensure ISO format or null
      Birth_Date: row.Birth_Date ? new Date(row.Birth_Date).toISOString() : null, // Ensure ISO format or null
    });
    setUpdateDisabled(false);
    setSaveDisabled(true);
  };
  const handleupdate = async () => {
    const data = {
      Created_by: user?.name,
      MiscMst: formData,
      MONTH: dates?.MONTH,   // add month
      YEAR: dates?.YEAR,
    };
    setisLoadingonpage(true);
    let response;
    try {
      response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/master/updateMaster/${formData?.UTD}`,
        data,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setisLoadingonpage(false);
    } catch (e) {
      setisLoadingonpage(false);
      console.log(e.response);
      Swal.fire({
        icon: "warning",
        title: "Wait!",
        text: e?.response?.data?.message || "There is something Wrong please check data",
      });
    }
    if (response?.status == 200) {
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Master update successfully.",
      });
      await fetchtabledata();
      setFormData(initialFormData);
      setSaveDisabled(false);
      setUpdateDisabled(true);
    }

  };

  const handlesave = async () => {
    if (formData.Misc_Name == null || formData.Misc_Name == "") {
      Swal.fire({
        icon: "warning",
        title: "Please Ensure",
        text: "Name can not be Empty ",
      });
    } else {
      const data = {
        Created_by: user?.name,
        MiscMst: {
          UTD: formData.UTD,
          Misc_Code: formData.Misc_Code,
          Misc_Name: formData.Misc_Name,
          Misc_Abbr: formData.Misc_Abbr,
          Misc_Dtl1: formData.Misc_Dtl1,
          Misc_Add1: formData.Misc_Add1,
          Misc_Add2: formData.Misc_Add2,
          Join_Date: formData.Join_Date,
          Exp_Date: formData.Exp_Date,
          Misc_Type: 621,
          Loc_Code: formData.Loc_code,
          MONTH :dates?.MONTH ,
          YEAR :dates?.YEAR
        },
      };
      setisLoadingonpage(true);
      const response = await AddMaster(data, user);
      setisLoadingonpage(false);
      if (response == 200) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Master saved successfully.",
        });
        await fetchtabledata();
        MastersApi();
        setFormData(initialFormData);
      } else if (response == 201) {
        Swal.fire({
          icon: "warning",
          title: "Invalid Master Creation!",
          text: "Master Already Created...!",
        });
      }
      else {
        Swal.fire({
          icon: "warning",
          title: "Invalid Master Creation!",
          text: "Employee Not Created Please Create the Employee Master First...!",
        });
      }
      setSaveDisabled(false);
      setUpdateDisabled(true);
    }
  };
  return (
    <div className="grid grid-cols-12 gap-2 w-full">
      <div className="col-span-12 gap-2 shadow-lg rounded-xl">
        <div className="rounded-t bg-white dark:bg-dark px-3 py-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div className="flex">
              <FaBoxOpen size={34} className="mt-1" title="Incentive" />
              <MediumTitle text="DSE MASTER" />
            </div>
            <Button variant={"print"} onClick={()=>history.back()}>
              Back
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-2">
          <div className="lg:col-span-3 md:col-span-6 col-span-12">

            <SelectSearch
              selectedValue={dates?.MONTH?.toString()}
              options={monthsArray}
              title={"Month From"}
              name={"MONTH"}
              handleInputChange={handleDateChange}
              className={`lg:col-span-4 md:lg-cols-6 col-span-12`}
            />
          </div>

          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <SelectSearch
              selectedValue={dates?.YEAR?.toString()}
              options={yearoptions}
              title={"financial year"}
              name={"YEAR"}
              handleInputChange={handleDateChange}
              className={`lg:col-span-4 md:lg-cols-6 col-span-12 `}
            />
          </div >
          <div className="lg:col-span-4 md:col-span-6 col-span-12 flex items-end gap-2">
            <Button variant={"save"} onClick={fetchtabledata}>
              Show
            </Button>
            <div>
              {/* <p>

                Import from previous Month
              </p> */}
              <Button variant={"save"} onClick={ImportFromPrevMonthDSE}>
                Import
              </Button>
            </div>
            <div className="flex items-end">
              <Button variant={"save"} onClick={Reset}>
                Reset
              </Button>
            </div>
          </div>
          <div className="lg:col-span-3 md:col-span-6 col-span-12 ">

          </div>
        </div>
        <div className="grid lg:grid-cols-2 gap-2 shadow-lg mt-2">
          <div className="dark:bg-primary dark:bg-opacity-10 p-2 rounded">


            <DataTable
              columns={columns}
              data={data}
              onRowDoubleClick={handleRowDoubleClick}
              filterPosition="FilterData"
              numericFilterColumns={[]}
            // title={name}
            />
          </div>

          <div className="dark:bg-primary dark:bg-opacity-10 p-2 rounded">
            <p className="w-full px-2 flex items-center rounded mt-2 bg-white dark:bg-dark h-8">
              {monthsArray.find((m) => m.value == dates1.MONTH)?.label}{" - "}
              {yearoptions.find((m) => m.value == dates1.YEAR)?.label}
            </p>
            <div className="grid grid-cols-12 gap-2">


              <div className="lg:col-span-4 md:col-span-6 col-span-12">
                <Eselect
                  name="Misc_Dtl1"
                  option={Tl}
                  initialValue={formData?.Misc_Dtl1}
                  handleInputChange={handleInputChange}
                  title={"Team Leader"}
                  h={"9"}
                  errorMsg={!Tl.length ? "No options Found" : ""}
                />
              </div>
              <div className="lg:col-span-4 md:col-span-6 col-span-12">
                <Ainput
                  type={"text"}
                  title={"EMPCODE:"}
                  name={"Misc_Name"}
                  handleInputChange={handleInputChange}
                  value={formData.Misc_Name}
                  onKeyDown={handleKeyDown}
                />
              </div>
              <div className="lg:col-span-4 md:col-span-6 col-span-12">
                <Ainput
                  value={formData.Misc_Abbr}
                  handleInputChange={handleInputChange}
                  type={"text"}
                  title={"Employee Name:"}
                  name={"Misc_Abbr"}
                />
              </div>

              <div className="lg:col-span-4 md:col-span-6 col-span-12">
                {/* <Ainput
                  value={formatDateForInput(formData.Birth_Date)}
                  handleInputChange={handleInputChange}
                  type={"date"}
                  title={"Team Shifting Date:"}
                  name={"Birth_Date"}
                /> */}
                <Eselect
                  name="Loc_code"
                  option={Locaiotn}
                  initialValue={formData?.Loc_code}
                  handleInputChange={handleInputChange}
                  title={"Branch"}
                  h={"9"}
                  errorMsg={!Locaiotn.length ? "No options Found" : ""}
                />
              </div>
              <div className="lg:col-span-4 md:col-span-6 col-span-12">

                <Ainput
                  value={formatDateForInput(formData.Join_Date)}
                  handleInputChange={handleInputChange}
                  type={"date"}
                  title={"DOj:"}
                  name={"Join_Date"}
                // disabled={updateDisabled}
                />
              </div>

              <div className="lg:col-span-4 md:col-span-6 col-span-12">

                <Ainput
                  value={formatDateForInput(formData.Exp_Date)}
                  handleInputChange={handleInputChange}
                  type={"date"}
                  title={"Expiry Date:"}
                  name={"Exp_Date"}
                  disabled={updateDisabled}
                />
              </div>
              <div className="lg:col-span-4 md:col-span-6 col-span-12 flex items-end gap-2">
                <Button
                  variant={"save"}
                  onClick={handlesave}
                  disabled={saveDisabled}
                >
                  Save
                </Button>
                <Button
                  variant={"update"}
                  onClick={handleupdate}
                  disabled={updateDisabled}
                >
                  Update
                </Button>
              </div>
            </div>
          </div>

        </div>
      </div>

      <HashloaderComponent isLoading={isLoadingonpage} />
    </div>
  );
};

export default Approver2;
