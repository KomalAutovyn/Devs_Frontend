"use client";
import { cn } from "@/lib/utils";
import { FaShieldAlt, FaUsers } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import Ainput from "../../Input";
import SmallTitle from "@/components/atoms/smallTitle";
import { useEffect, useState } from "react";
import DataTable from "../../reactTable";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import axios from "axios";
import SelectSearch from "../../Select";
import { useToast } from "@/components/ui/use-toast";
import { useSearchParams } from "next/navigation";
import MediumTitle from "@/components/atoms/MediumTitle";

function showSideAlert(message, type) {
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
interface CreTargets {
  CRE_CODE?: string | null;
  MONTH?: string | null;
  YEAR?: string | null;
  TARGET?: number | null;
  Created_by?: string | null;
  CRE_NAME: string | null;
}

export default function CardDemo({ className, ...props }: CardProps) {
  const user = useCurrentUser();
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const search = searchParams.get("a");
  const initialCreTargets: CreTargets = {
    CRE_CODE: null,
    MONTH: new Date().getMonth() + 1,
    YEAR: new Date().getFullYear(),
    TARGET: null,
    Created_by: user?.name,
    CRE_NAME: null,
  };
  const [CRE, setCRE] = useState(initialCreTargets);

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

  const generateFinancialYearsArray = () => {
    const currentYear = getCurrentFinancialYear();
    const financialYears = [];

    for (let i = 0; i < 5; i++) {
      const startYear = currentYear - i;
      const endYear = startYear + 1;
      financialYears.push({
        value: `${startYear}`,
        label: `${startYear}-${endYear}`,
      });
    }

    return financialYears;
  };
  const yearoptions = generateFinancialYearsArray();
  const [tabledata1, setTabledata1] = useState([]);

  const fetchData = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/insurance/findcredata`,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
          params: {
            user_code: search,
          },
        }
      );
      setTabledata1(response.data.tabledata);
      setCRE((prevData) => ({
        ...prevData,
        ...response.data.result,
      }));
    } catch (error) {
      // Handle the error here
      console.error(
        "An error occurred while fetching advanced deduction data:",
        error
      );
      // Optionally, show an error message to the user
    }
  };

  const saveData = async () => {
    if (!CRE.TARGET) {
      showSideAlert("Current Month Target must be Selected", "info");
      return;
    }

    const targetExists = tabledata1.some((row) => {
      console.log(CRE.TARGET,'CRE.TARGET')
      console.log(row.TARGET,'row.TARGET')
      console.log(row.MONTH,'row.MONTH')
      console.log(CRE.MONTH,'CRE.MONTH')
      return row.TARGET == CRE.TARGET && row.MONTH == CRE.MONTH;;
    });

    if (targetExists) {
      showSideAlert("The target already exists in the table", "info");
      return;
    }
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/insurance/SaveCre`,
        {
          CRE_CODE: CRE?.CRE_NAME,
          MONTH: CRE.MONTH,
          YEAR: CRE.YEAR,
          TARGET: CRE.TARGET,
          Created_by: CRE.Created_by,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Target Saved successfully",
        });
        await fetchData();
      } else if (response.status === 201) {
        Swal.fire({
          icon: "success",
          title: "Target Updated successfully",
        });
        await fetchData();
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: error?.response.data,
      });
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const handleInputChange = (name, value) => {
    console.log(name, value, "snksd");
    setCRE((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const columns1 = [
    {
      Header: "CRE NAME",
      accessor: "CRE_CODE",
      width: 20,
      align: "left",
    },
    {
      Header: "MONTH",
      accessor: "MONTH",
      width: 10,
      align: "left",
      Cell: ({ value }) => months[value - 1],
    },
    {
      Header: "YEAR",
      accessor: "YEAR",
      width: 10,
      align: "left",
    },
    {
      Header: "TARGET",
      accessor: "TARGET",
      width: 10,
      align: "left",
    },
    {
      Header: "Created By",
      accessor: "Created_by",
      width: 5,
    },
  ];
  const handleTableClick = (row) => {};
  return (
    <main className="grid grid-cols-12 w-full gap-2">
      <div className="col-span-12 xl:col-span-4  md:col-span-12 ">
        <div className="justify-center p-1 shadow dark:bg-primary dark:bg-opacity-10 rounded-lg">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <div className="col-span-6  md:col-span-6 md:gap-2">
                <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                  <FaShieldAlt size={34} className="" title="Payroll" />
                </div>
              </div>
              <div className="col-span-6  md:col-span-6 md:gap-2">
                <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                  <Button
                    variant={"print"}
                    onClick={() => window.history.back()}
                  >
                    back
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2 p-3">
            <div className="lg:col-span-12 md:col-span-12 col-span-12">
              <Ainput
                value={CRE.CRE_CODE}
                handleInputChange={handleInputChange}
                title="Cre Code"
                name={"CRE_CODE"}
                type="number"
                readOnly="true"
              />
            </div>

            <div className="lg:col-span-12 md:col-span-12 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={CRE.CRE_NAME}
                title="CRe Name"
                name={"CRE_NAME"}
                type="text"
                readOnly="true"
              />
            </div>

            <div className="lg:col-span-12 md:col-span-12 col-span-12">
              <SelectSearch
                selectedValue={CRE.MONTH?.toString()}
                options={monthsArray}
                title="Month"
                name={"MONTH"}
                handleInputChange={handleInputChange}
              />
            </div>

            <div className="lg:col-span-12 md:col-span-12 col-span-12">
              <SelectSearch
                selectedValue={CRE.YEAR?.toString()}
                options={yearoptions}
                title={"Year"}
                name={"Year"}
                handleInputChange={handleInputChange}
              />
            </div>

            <div className="lg:col-span-12 md:col-span-12 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={CRE.TARGET}
                title="Current Month Target"
                name={"TARGET"}
                type="text"
              />
            </div>

            <Button
              className="lg:col-span-12 md:col-span-12 col-span-12 mt-4"
              variant={"save"}
              onClick={saveData}
            >
              Set Target
            </Button>

            <div className="py-8"></div>
          </div>
        </div>
      </div>
      <div className="col-span-12 xl:col-span-8  md:col-span-12 mt-1">
        <div className="justify-center  ">
          <Card className={cn("w-full", className)} {...props}>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6  ">
              <div className="flex items-center justify-start ">
                <FaShieldAlt size={34} className="" title="Payroll" />
                <div className="p-1 ">
                  <MediumTitle text={`Previous Target`} />
                </div>
              </div>
            </div>
            <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2 w-full">
              <div className="col-span-12 xl:col-span-12">
                <DataTable
                  columns={columns1}
                  data={tabledata1}
                  onRowDoubleClick={handleTableClick}
                  excelname={"Cre_Target"}
                  filterPosition="FilterData"
                            numericFilterColumns={[]}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
