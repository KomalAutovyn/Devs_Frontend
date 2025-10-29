"use client";
import React, { useEffect, useState } from "react";
import Financeform from "../_finance";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useFormData } from "../Context/FormDataContext";
import Swal from "sweetalert2";
import { Button } from "@/components/ui/button";
import Fselect from "@/components/atoms/Fselect";
import HashloaderComponent from "@/components/Templates/hashloader";
import FselectMulti from "@/components/atoms/Fselectmulti";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaTag } from "react-icons/fa";
import PaginatedTable from "@/components/Templates/PaginatedTable";
import Ainput from "@/components/atoms/Input";
const columns1 = [
  { Header: "SRNo", accessor: "Tran_Id" },
  { Header: "Model", accessor: "Model_Group" },
  { Header: "Invoice", accessor: "DMS_Inv" },
  {
    Header: "Date",
    accessor: "INV_Date",
    Cell: ({ value }) => {
      const date = new Date(value); // Handle different formats
      const formattedDate = `${("0" + date.getDate()).slice(-2)}/${(
        "0" +
        (date.getMonth() + 1)
      ).slice(-2)}/${date.getFullYear()}`;
      return formattedDate;
    },
  },
  { Header: "Customer Name", accessor: "Ledg_Name" },
  { Header: "Financer", accessor: "Financer_name" },
  { Header: "Financer Branch", accessor: "fin_branch" },
  { Header: "RM", accessor: "RM" },
  { Header: "SRM", accessor: "SRM" },
  { Header: "Chassis", accessor: "Chas_No" },
  { Header: "Dealer Location", accessor: "branch" },
  { Header: "Financer Type", accessor: "Financer_Type" },
  // { Header: "Do No.", accessor: "Fin_Dono" },
  // { Header: "Customer Id.", accessor: "Cust_Id" },
]

const Payoutpendingdata = () => {
  const { formData, setFormData } = useFormData();
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);
  // Function to get current date in YYYY-MM-DD format
  function getCurrentDate() {
    const today = new Date();
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = today.getDate();

    if (month < 10) month = "0" + month;
    if (day < 10) day = "0" + day;

    return `${year}-${month}-${day}`;
  }

  // Function to get the start date of the current financial year
  function getFinancialYearStartDate() {
    const today = new Date();
    const month = today.getMonth() + 1;
    const year = month >= 4 ? today.getFullYear() : today.getFullYear() - 1;
    return `${year}-04-01`;
  }

  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: getFinancialYearStartDate(),
    DATE_TO: currentDate,
    ffin_code: "",
  });

  const [showform, setShowform] = useState(false);
  const [showtable, setShowtable] = useState(true);
  const [rowdata, setRowdata] = useState({});
  const [tabledata, setTabledata] = useState([]);
  const [financer, setFinancer] = useState([]);
  const [branch, setBranch] = useState([]);

  const handleShowStates = (showForm, showTable) => {
    setShowform(showForm);
    setShowtable(showTable);
  };

  const handleDateChange = (name: any, value: any) => {
    console.log(name, value, "slsls");
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  const doubleclicked = async (row) => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/searchfinanceapprove`,
        {
          Tran_Id: row.Tran_Id,
          FINANCE_DATE: user?.FINANCE_DATE
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      const mergedData = {
        ...result.data.icm_mst[0],
        ...result.data.icm_ext[0],
        ...result.data.newcar[0],
        gstinc: user?.FINANCE_GST_INCLUDED === 2 ? false : true,
      };
      console.log(mergedData, "mergedData");
      setRowdata(mergedData);
      setShowtable(false);
      setShowform(true);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  }

  const back = () => {
    setShowform(false);
    setShowtable(true);
  }

  const data = async () => {
    if (dates.ffin_code == "") {
      Swal.fire({
        icon: "info",
        title: "Select Financer ",
        text: " ...",
      });
    } else {
      setTabledata([]);
      setIsClicked(true);
      const loc = dates.branch?.map((Item) => Item.value);
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/payout/viewpayoutpendingTable`,
          {
            Created_by: user?.name,
            ffin_code: dates.ffin_code,
            multi_loc: loc,
            dateFrom: dates.DATE_FROM,
            dateto: dates.DATE_TO,
            FINANCE_PAYMENT_MODE: user?.FINANCE_PAYMENT_MODE,
            FINANCE_DATE: user?.FINANCE_DATE,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        if (result.data.length === 0) {
          Swal.fire({
            icon: "info",
            title: "Data Not Found",
            text: "There is no data between this date.",
          });
          setIsClicked(false);
        } else {
          setTabledata(result.data);
          setIsClicked(false);
        }
      } catch (err) {
        console.log(err);
        setIsClicked(false);
      }
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setIsClicked(true);
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
          {
            dateFrom: dates.DATE_FROM,
            dateto: dates.DATE_TO,
            multi_loc: user?.branch,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        setFormData((prevData) => ({
          ...prevData,
          Financer: response.data.financer,
          Branch: response.data.branch1,
          fintype: response.data.fintype,
        }));
        setIsClicked(false);
      } catch (err) {
        setIsClicked(false);
        console.log(err);
      }
    };

    if (formData.Financer.length === 0) {
      fetchData();
    }
  }, [formData.Financer]);
  return (
    <div>
      {showform && (
        <div>
          <Financeform
            back={back}
            header="PAYOUT PENDING DATA"
            rowdata={rowdata}
            financer={financer}
            branch={branch}
            setShowStates={handleShowStates}
            dataapi={data}
          />
        </div>
      )}
      {showtable && (
        <div>
          <div className="md:col-span-12 gap-2">
            <div className="rounded-t bg-white dark:bg-dark px-3 py-2">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                  <FaTag size={20} className="" />
                  <span>PAYOUT DETAILS PENDING</span>
                </div>
                <Button
                  size={"default"}
                  variant={"print"}
                  onClick={() => {
                    history.back();
                  }}
                  className="mr-3"
                >
                  back
                </Button>
              </div>
            </div>
          </div>
          <div
            className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
            id="pdfContent"
          >
            <div className="md:col-span-3 flex gap-x-2">
              <div className="w-1/2">
                <Ainput
                  title="Date From"
                  type="date"
                  name="DATE_FROM"
                  value={dates.DATE_FROM}
                  handleInputChange={handleDateChange}
                />
              </div>

              {/* DATE TO */}
              <div className="w-1/2">
                <Ainput
                  title="Date To"
                  type="date"
                  name="DATE_TO"
                  value={dates.DATE_TO}
                  handleInputChange={handleDateChange}
                />
              </div>
            </div>
            <div className="md:col-span-3 font-bold">
              <Fselect
                initialValue={dates.ffin_code}
                name={"ffin_code"}
                option={formData.Financer}
                handleInputChange={handleDateChange}
                title="Financier/HYP"
                errorMsg={!formData.Financer.length ? "No options Found" : ""}
                isSelectAll={true}
              />
            </div>
            <div className="md:col-span-3">
              <FselectMulti
                initialValue={dates.branch}
                name={"branch"}
                option={formData.Branch}
                handleInputChange={handleDateChange}
                title="branch"
                errorMsg={!formData.Branch.length ? "No options Found" : ""}
                isMulti={true}
              />
            </div>
            <div className="md:col-span-2 mt-6">
              <Button variant={"save"} onClick={data}>
                Show
              </Button>
            </div>

            <div className="md:col-span-3"></div>

            <div className="md:col-span-12 ">
              <div>
                {/* <DataTable
                  columns={columns1}
                  data={tabledata}
                  onRowDoubleClick={doubleclicked}
                  filterPosition="FilterData"
                  numericFilterColumns={[]}
                /> */}

                <PaginatedTable
                  onRowDoubleClick={doubleclicked}
                  columns={columns1}
                  data={tabledata}
                />
              </div>
            </div>
          </div>
        </div>
      )}
      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Payoutpendingdata;
