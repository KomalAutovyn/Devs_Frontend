"use client";
import React, { useEffect, useState } from "react";
import Einput from "@/components/atoms/Einput";
import Image from "next/image";
import axios from "axios";
import { Button } from "@/components/ui/button";
import ExcelJS from 'exceljs';
import Swal from "sweetalert2";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Eselect from "@/components/atoms/Eselect";
import TdsTable from "./TdsTable";
import SmallTitle from "@/components/atoms/smallTitle";
import XsTitle from "./xsTitle";
import { EButton } from "@/components/atoms/Ebutton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import { useToast } from "@/components/ui/use-toast";
import HashloaderComponent from "@/components/Templates/hashloader";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";


interface TDSCalcData {
  Tran_Id: number | null;
  Emp_Code: string;
  Emp_Name: string;
  PAN_No: string | null;
  Designation: string | null;
  BrLocation: string | null;
  Residence: string | null;
  Salaried: string;
  Emp_Add: string | null;
  Landlord_PAN: string;
  PF: number | null;
  Age: number;
  Inv_01: number | null;
  Inv_02: number | null;
  Inv_03: number | null;
  Inv_04: number | null;
  Inv_05: number | null;
  Inv_06: number | null;
  Inv_07: number | null;
  Inv_08: number | null;
  Inv_09: number | null;
  Inv_10_1: number | null;
  Inv_10_2: number | null;
  Inv_11: number;
  Inv_12_1: number | null;
  Inv_12_2: number | null;
  Inv_13_1: number | null;
  Inv_13_2: number | null;
  Inc_01: number | null;
  Inc_02: number | null;
  Inc_03: number | null;
  Inc_04: number | null;
  Inc_05: number | null;
  Inc_06: number | null;
  Inc_07: number | null;
  Inc_08: number | null;
  Inc_09: number | null;
  Inc_10: number | null;
  Inc_11: number | null;
  Inc_12: number | null;
  Inc_13: number | null;
  Inc_14: number | null;
  Inc_15: number | null;
  Inc_16: number | null;
  Inc_17: number | null;
  Inc_18: number | null;
  Inc_19: number | null;
  Inc_20: number | null;
  Inc_21: number | null;
  Inc_22: number | null;
  Inc_23: number | null;
  Inc_24: number | null;
  Inc_25: number;
  Inc_26: number | null;
  Inc_27: number | null;
  Inc_28: number | null;
  Inc_29: number | null;
  Ded_80C_1: number;
  Ded_80C_2: number | null;
  Ded_80D_1: number;
  Ded_80D_2: number | null;
  Ded_80G_Head: string | null;
  Ded_80G_1: number | null;
  Ded_80G_2: number | null;
  Totl_Ded: number;
  Net_Inc_1: number;
  Net_Inc_2: number;
  Tax_Payable: number;
  Rebate_87A: number;
  Surcharge: number;
  Edu_Cess: number;
  Totl_Tax: number;
  TDS_Deducation: number;
  Bal_Tax: number;
  FY_Mnth: number;
  Avg_Tds: number;
  Loc_Code: string | null;
  USR_Code: number;
  Export_Type: string | null;
  ENTR_DATE: string;  // or Date if you want to handle dates
  ENTR_TIME: number;
  MOD_USER: number;
  MOD_DATE: string;  // or Date if you want to handle dates
  MOD_TIME: number;
}
const initialData: TDSCalcData = {
  Tran_Id: null,
  Emp_Code: "",
  Emp_Name: "",
  PAN_No: null,
  Designation: null,
  BrLocation: null,
  Residence: null,
  Salaried: "",
  Emp_Add: null,
  Landlord_PAN: "",
  PF: null,
  Age: 0,
  Inv_01: 0,
  Inv_02: 0,
  Inv_03: 0,
  Inv_04: 0,
  Inv_05: 0,
  Inv_06: 0,
  Inv_07: 0,
  Inv_08: 0,
  Inv_09: 0,
  Inv_10_1: 0,
  Inv_10_2: 0,
  Inv_11: 0,
  Inv_12_1: 0,
  Inv_12_2: 0,
  Inv_13_1: 0,
  Inv_13_2: 0,
  Inc_01: 0,
  Inc_02: 0,
  Inc_03: 0,
  Inc_04: 0,
  Inc_05: 0,
  Inc_06: 0,
  Inc_07: 0,
  Inc_08: 0,
  Inc_09: 0,
  Inc_10: 0,
  Inc_11: 0,
  Inc_12: 0,
  Inc_13: 0,
  Inc_14: 0,
  Inc_15: 0,
  Inc_16: 0,
  Inc_17: 0,
  Inc_18: 0,
  Inc_19: 0,
  Inc_20: 0,
  Inc_21: 0,
  Inc_22: 0,
  Inc_23: 0,
  Inc_24: 0,
  Inc_25: 0,
  Inc_26: 0,
  Inc_27: 0,
  Inc_28: 0,
  Inc_29: 0,
  Ded_80C_1: 0,
  Ded_80C_2: 0,
  Ded_80D_1: 0,
  Ded_80D_2: 0,
  Ded_80G_Head: '0',
  Ded_80G_1: 0,
  Ded_80G_2: 0,
  Totl_Ded: 0,
  Net_Inc_1: 0,
  Net_Inc_2: 0,
  Tax_Payable: 0,
  Rebate_87A: 0,
  Surcharge: 0,
  Edu_Cess: 0,
  Totl_Tax: 0,
  TDS_Deducation: 0,
  Bal_Tax: 0,
  FY_Mnth: 0,
  Avg_Tds: 0,
  Loc_Code: null,
  USR_Code: 0,
  Export_Type: '1',
  ENTR_DATE: '',  // Use a date string or Date object
  ENTR_TIME: 0,         // Decimal representation of time
  MOD_USER: 0,
  MOD_DATE: '',   // Use a date string or Date object
  MOD_TIME: 0         // Decimal representation of time
};

const columnsShow = [
  "Emp. Basic Sal.",
  "HRA Rec. From Comp.",
  "Rent Paid By Staff",
  "HRA Exempt",
  "Conveyance Allowance Paid",
  "Conveyance Allowance Exempt",
  "Other Allw. Given",
  "Arrear Of Salary",
  "Bonus/Incentive",
  "Total/Gross Sal",
  "EPF 12% of Basic Sal.",
  "TDS Deducted",
  "Medical Reimbursement",
  "Net Sal. Paid",
];
const columns = [
  "_01",
  "_02",
  "_03",
  "_04",
  "_05",
  "_06",
  "_07",
  "_08",
  "_09",
  "_10",
  "_11",
  "_12",
  "_13",
  "_14",
];
const constraints = {
  _01: { type: "text", disabled: true },
  _02: { type: "text", disabled: true },
  _03: { type: "text" },
  _04: { type: "text", disabled: true },
  _05: { type: "text", disabled: true },
  _06: { type: "text", disabled: true },
  _07: { type: "text", disabled: true },
  _08: { type: "text", disabled: true },
  _09: { type: "text", disabled: true },
  _10: { type: "text", disabled: true },
  _11: { type: "text", disabled: true },
  _12: { type: "text", disabled: true },
  _13: { type: "text", disabled: true },
  _14: { type: "text", disabled: true },
};
// Example usage:
const Tax_Slab = [
  { label: '2024-25 Rate', value: '0' },
  { label: 'New Rate (2023-24)', value: '1' },
  { label: 'Old Rate (2017-18 to 2022-23)', value: '2' },
]
const Residence = [
  { label: 'METRO', value: 'METRO' },
  { label: 'OTHER', value: 'OTHER' },
]
const initialTableDate = [
  {
    "_01": "0.00",
    "_02": "0.00",
    "_03": "0.00",
    "_04": "0.00",
    "_05": "0.00",
    "_06": "0.00",
    "_07": "0.00",
    "_08": "0.00",
    "_09": "0.00",
    "_10": "0.00",
    "_11": "0.00",
    "_12": "0.00",
    "_13": "0.00",
    "_14": "0.00",
    "Month": "Apr",
    "MonthOrder": 4
  },
  {
    "_01": "0.00",
    "_02": "0.00",
    "_03": "0.00",
    "_04": "0.00",
    "_05": "0.00",
    "_06": "0.00",
    "_07": "0.00",
    "_08": "0.00",
    "_09": "0.00",
    "_10": "0.00",
    "_11": "0.00",
    "_12": "0.00",
    "_13": "0.00",
    "_14": "0.00",
    "Month": "May",
    "MonthOrder": 5
  },
  {
    "_01": "0.00",
    "_02": "0.00",
    "_03": "0.00",
    "_04": "0.00",
    "_05": "0.00",
    "_06": "0.00",
    "_07": "0.00",
    "_08": "0.00",
    "_09": "0.00",
    "_10": "0.00",
    "_11": "0.00",
    "_12": "0.00",
    "_13": "0.00",
    "_14": "0.00",
    "Month": "June",
    "MonthOrder": 6
  },
  {
    "_01": "0.00",
    "_02": "0.00",
    "_03": "0.00",
    "_04": "0.00",
    "_05": "0.00",
    "_06": "0.00",
    "_07": "0.00",
    "_08": "0.00",
    "_09": "0.00",
    "_10": "0.00",
    "_11": "0.00",
    "_12": "0.00",
    "_13": "0.00",
    "_14": "0.00",
    "Month": "Jul",
    "MonthOrder": 7
  },
  {
    "_01": "0.00",
    "_02": "0.00",
    "_03": "0.00",
    "_04": "0.00",
    "_05": "0.00",
    "_06": "0.00",
    "_07": "0.00",
    "_08": "0.00",
    "_09": "0.00",
    "_10": "0.00",
    "_11": "0.00",
    "_12": "0.00",
    "_13": "0.00",
    "_14": "0.00",
    "Month": "Aug",
    "MonthOrder": 8
  },
  {
    "_01": "0.00",
    "_02": "0.00",
    "_03": "0.00",
    "_04": "0.00",
    "_05": "0.00",
    "_06": "0.00",
    "_07": "0.00",
    "_08": "0.00",
    "_09": "0.00",
    "_10": "0.00",
    "_11": "0.00",
    "_12": "0.00",
    "_13": "0.00",
    "_14": "0.00",
    "Month": "Sep",
    "MonthOrder": 9
  },
  {
    "_01": "0.00",
    "_02": "0.00",
    "_03": "0.00",
    "_04": "0.00",
    "_05": "0.00",
    "_06": "0.00",
    "_07": "0.00",
    "_08": "0.00",
    "_09": "0.00",
    "_10": "0.00",
    "_11": "0.00",
    "_12": "0.00",
    "_13": "0.00",
    "_14": "0.00",
    "Month": "Oct",
    "MonthOrder": 10
  },
  {
    "_01": "0.00",
    "_02": "0.00",
    "_03": "0.00",
    "_04": "0.00",
    "_05": "0.00",
    "_06": "0.00",
    "_07": "0.00",
    "_08": "0.00",
    "_09": "0.00",
    "_10": "0.00",
    "_11": "0.00",
    "_12": "0.00",
    "_13": "0.00",
    "_14": "0.00",
    "Month": "Nov",
    "MonthOrder": 11
  },
  {
    "_01": "0.00",
    "_02": "0.00",
    "_03": "0.00",
    "_04": "0.00",
    "_05": "0.00",
    "_06": "0.00",
    "_07": "0.00",
    "_08": "0.00",
    "_09": "0.00",
    "_10": "0.00",
    "_11": "0.00",
    "_12": "0.00",
    "_13": "0.00",
    "_14": "0.00",
    "Month": "Dec",
    "MonthOrder": 12
  },
  {
    "_01": "0.00",
    "_02": "0.00",
    "_03": "0.00",
    "_04": "0.00",
    "_05": "0.00",
    "_06": "0.00",
    "_07": "0.00",
    "_08": "0.00",
    "_09": "0.00",
    "_10": "0.00",
    "_11": "0.00",
    "_12": "0.00",
    "_13": "0.00",
    "_14": "0.00",
    "Month": "Jan",
    "MonthOrder": 13
  },
  {
    "_01": "0.00",
    "_02": "0.00",
    "_03": "0.00",
    "_04": "0.00",
    "_05": "0.00",
    "_06": "0.00",
    "_07": "0.00",
    "_08": "0.00",
    "_09": "0.00",
    "_10": "0.00",
    "_11": "0.00",
    "_12": "0.00",
    "_13": "0.00",
    "_14": "0.00",
    "Month": "Feb",
    "MonthOrder": 14
  },
  {
    "_01": "0.00",
    "_02": "0.00",
    "_03": "0.00",
    "_04": "0.00",
    "_05": "0.00",
    "_06": "0.00",
    "_07": "0.00",
    "_08": "0.00",
    "_09": "0.00",
    "_10": "0.00",
    "_11": "0.00",
    "_12": "0.00",
    "_13": "0.00",
    "_14": "0.00",
    "Month": "Mar",
    "MonthOrder": 15
  }
]

export default function Home() {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [formData, setFormData] = useState<TDSCalcData>(initialData)
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [attachment, setAttachment] = useState()
  const [attachmentvalue, setAttachmentValue] = useState()
  const [AttachmentImages, setAttachmentImages] = useState([])
  const [isClicked, setIsClicked] = useState(false)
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
  // Function to generate the array of financial years
  const generateFinancialYearsArray = () => {
    const currentYear = getCurrentFinancialYear();
    const financialYears = [];
    for (let i = 0; i < 5; i++) {
      const startYear = currentYear - i;
      const endYear = startYear + 1;
      financialYears.push({
        value: `${startYear.toString()}`,
        label: `${startYear}-${endYear}`,
      });
    }
    return financialYears;
  };
  // Generate the array of financial years
  const yearoptions = generateFinancialYearsArray();
  const [yearvalue, setYearvalue] = useState(getCurrentFinancialYear())
  const [empcode, setEmpcode] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [tableData, setTableData] = useState(initialTableDate);
  const [location, setLocation] = useState([])
  useEffect(() => {
    const fetchData = async () => {
      setIsClicked(true)
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/employee/all`,
          {},
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        setEmpcode(response.data?.data);
        setLocation(response.data.Location)
        setIsClicked(false)
      } catch (err) {
        setIsClicked(false)
        console.log(err)
      }
    };
    fetchData();
  }, []);
  const handleEmpChange = async (name: string, value: string | number) => {
    setTableData(initialTableDate)
    setIsClicked(true)
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/tds/employee`,
        { value: value, yearvalue: yearvalue },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(response.data,"sksksksk")
      setFormData(response.data.EmpDetails)

      setTableData((prev) => {
        // Create a copy of the previous state as an array
        const updatedData = [...prev];
        // Iterate over the new data
        response.data.data.forEach((newItem) => {
          // Find the index of the item with the same MonthOrder in the previous state
          const index = updatedData.findIndex((item) => item.MonthOrder === newItem.MonthOrder);

          if (index !== -1) {
            // Replace the existing item with the new one if it exists
            updatedData[index] = newItem;
          } else {
            // Otherwise, add the new item
            updatedData.push(newItem);
          }
        });

        return updatedData;
      });
      setIsClicked(false)
    } catch (err) {
      setIsClicked(false)
      console.log(err)
    }
  };
  const handleFileChange = async (event, index) => {
    const file = event.target.files[0];
    if (file) {
      await updatedataimage(file, index);
    }
  };
  const updatedataimage = async (file, index) => {
    try {
      const formdata1 = new FormData();
      formdata1.append("UTD", formData?.Emp_Code);
      formdata1.append("name", user?.name);
      formdata1.append("Image", file);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/tds/uploadedImage`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      )
      setAttachmentImages((prevImages) => {
        const updatedImages = [...prevImages];
        updatedImages[index] = result.data;
        return updatedImages;
      });
    } catch (error) {

      console.error("Error fetching data:", error);
    }
  };
  const handleInputChange = (name: string, value: string | number) => {
    if (name === 'Tax_Slab') {
      if (value === '2') {
        setFormData((prevData) => ({
          ...prevData,    // Spread the previous state to keep all the other fields unchanged
          StandardDed: '-50000.00',  // Update the specific field (using the "name" variable) with the new value
          [name]: value
        }));
      } else {
        setFormData((prevData) => ({
          ...prevData,    // Spread the previous state to keep all the other fields unchanged
          StandardDed: '-70000.00',  // Update the specific field (using the "name" variable) with the new value
          [name]: value
        }));
      }
    } else {
      setFormData((prevData) => ({
        ...prevData,    // Spread the previous state to keep all the other fields unchanged
        [name]: value,  // Update the specific field (using the "name" variable) with the new value
      }));
    }
  };
  function convertTimeToDecimal(date) {
    const [hours, minutes, seconds] = date.toTimeString().split(' ')[0].split(':').map(Number);

    // Convert to decimal format (e.g., 1.5 hours for 1 hour 30 minutes)
    return hours + minutes / 60 + seconds / 3600;
  }
  const handleSave = async () => {
    try {
      formData.Loc_Code = user?.branch
      formData.USR_Code = user?.id
      formData.Export_Type = 1
      const date = new Date(); // Current date and time
      formData.ENTR_DATE = date.toISOString().split('T')[0]; // YYYY-MM-DD format
      formData.ENTR_TIME = convertTimeToDecimal(date)
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/tds/savetds`,
        { tableData: tableData, formData: formData, totals: totals },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      )
      Swal.fire({
        icon: "success",
        title: `Saved Successfully `,
      })
      setFormData(initialData)
      setTableData(initialTableDate)
    } catch (err) {
      console.log(err)
    }

  };
  const handleUpdate = async () => {
    formData.MOD_USER = user?.id
    const date = new Date(); // Current date and time
    formData.MOD_DATE = date.toISOString().split('T')[0]; // YYYY-MM-DD format
    formData.MOD_TIME = convertTimeToDecimal(date)// HH:MM:SS format
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/tds/updatetds`,
        { tableData: tableData, formData: formData, totals: totals },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      )
      Swal.fire({
        icon: "success",
        title: `Update Successfully `,
      })
      setFormData(initialData)
      setTableData(initialTableDate)

    } catch (err) {
      console.log(err)
    }
  };
  const resetAll = () => {
    setFormData(initialData)
    setTableData(initialTableDate)
  }
  const handleImagesave = async (value, attachment) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/tds/UpdateEmpdocs`,
        { attachment: attachment, value: value, empcode: formData?.Emp_Code, name: user?.name },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      )
      toast({
        title: `Document Saved Successfully`,
        variant: "default",
      });
      const imageKey = `Image${value}`;
      setFormData((prev) => ({
        ...prev,
        [imageKey]: attachment
      }));
    } catch (error) {

      console.error("Error fetching data:", error);
    }
  };

  const showDialog = (name, value) => {
    setAttachmentImages([])
    setIsDialogOpen(true);
    setAttachment(name)
    setAttachmentValue(value)
    const imageKey = `Image${value}`;
    setAttachmentImages(formData[imageKey] || []);
  };
  const handleyear = (name, value) => {
    setYearvalue(value)
  };


  useEffect(() => {
    const sum =
      (parseFloat(formData.Inv_01) || 0) +
      (parseFloat(formData.Inv_02) || 0) +
      (parseFloat(formData.Inv_03) || 0) +
      (parseFloat(formData.Inv_05) || 0) +
      (parseFloat(formData.Inv_06) || 0) +
      (parseFloat(formData.Inv_07) || 0) +
      (parseFloat(formData.Inv_08) || 0) +
      (parseFloat(formData.Inv_09) || 0) +
      (parseFloat(formData.Inv_10_2) || 0);

    setFormData((prevData) => ({
      ...prevData,
      Inv_11: sum,
    }));
  }, [formData.Inv_01, formData.Inv_02, formData.Inv_03, formData.Inv_05, formData.Inv_06, formData.Inv_07, formData.Inv_08, formData.Inv_09, formData.Inv_10_2]);


  const calculateTotals = () => {
    const totals = {};
    tableData.forEach((row) => {
      Object.keys(row).forEach((key) => {
        if (key.startsWith("_")) {
          if (row[key] !== null && row[key] !== undefined) {
            // Convert the value to a string before replacing commas
            const value = parseFloat(
              String(row[key]).replace(/,/g, "")
            ) || 0;
            totals[key] = (totals[key] || 0) + value;
          }
        }
      });
    });

    // Format totals with commas
    Object.keys(totals).forEach((key) => {
      totals[key] = totals[key].toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    });

    return totals;
  };
  const totals = calculateTotals();

  useEffect(() => {
    // Remove commas and convert all relevant values to floats
    const total = parseFloat(totals._01?.replace(/,/g, '')) +
      (parseFloat(totals._02?.replace(/,/g, '')) - parseFloat(totals._04?.replace(/,/g, ''))) +
      parseFloat(totals._05?.replace(/,/g, '')) +
      parseFloat(totals._07?.replace(/,/g, '')) +
      parseFloat(totals._09?.replace(/,/g, '')) +
      parseFloat(totals._08?.replace(/,/g, '')) +
      parseFloat(totals._13?.replace(/,/g, '')) +
      parseFloat(formData?.StandardDed?.replace(/,/g, '') || '0');
    // Update formData.salaryincome with the total value
    setFormData(prevFormData => ({
      ...prevFormData,
      salaryincome: total.toFixed(2)
    }));

  }, [
    totals._01,
    totals._02,
    totals._04,
    totals._05,
    totals._07,
    totals._08,
    totals._09,
    totals._13,
    formData?.StandardDed
  ]);

  useEffect(() => {
    // Convert values to strings and then to numbers
    const ageSelf = parseFloat((formData.Inv_12_1 ?? '0').toString().replace(/,/g, '')) || 0;
    const amountSelf = parseFloat((formData.Inv_12_2 ?? '0').toString().replace(/,/g, '')) || 0;
    const ageParents = parseFloat((formData.Inv_13_1 ?? '0').toString().replace(/,/g, '')) || 0;
    const amountParents = parseFloat((formData.Inv_13_2 ?? '0').toString().replace(/,/g, '')) || 0;

    // Calculate deductions for self and family
    const deductionSelf = ageSelf > 60 ? 50000 : 25000;
    const deductionForSelf = Math.min(deductionSelf, amountSelf);

    // Calculate deductions for parents
    const deductionParents = ageParents > 60 ? 50000 : 25000;
    const deductionForParents = Math.min(deductionParents, amountParents);

    // Total deduction
    const totalDeduction = deductionForSelf + deductionForParents;

    // Update formData
    setFormData(prevFormData => ({
      ...prevFormData,
      Ded_80D_1: totalDeduction.toFixed(2) // Format totalDeduction to 2 decimal places
    }));
  }, [
    formData.Inv_12_1,
    formData.Inv_12_2,
    formData.Inv_13_1,
    formData.Inv_13_2
  ]);


  useEffect(() => {
    // Convert values to strings and then to numbers
    const inc22 = parseFloat((formData.Inc_22 ?? '0').toString().replace(/,/g, '')) || 0;
    const inc24 = parseFloat((formData.Inc_24 ?? '0').toString().replace(/,/g, '')) || 0;

    // Calculate the difference
    const difference = inc22 - inc24;

    // Check condition and update formData.Inc_25
    const inc25 = difference <= -200000 ? -200000 : difference;

    // Update formData
    setFormData(prevFormData => ({
      ...prevFormData,
      Inc_25: inc25.toFixed(2) // Format Inc_25 to 2 decimal places
    }));
  }, [formData.Inc_22, formData.Inc_24]);


  useEffect(() => {
    // Convert each value to a number
    const salaryincome = parseFloat((formData.salaryincome ?? '0').toString().replace(/,/g, '')) || 0;
    const inc25 = parseFloat((formData.Inc_25 ?? '0').toString().replace(/,/g, '')) || 0;
    const inc27 = parseFloat((formData.Inc_27 ?? '0').toString().replace(/,/g, '')) || 0;

    // Calculate the total gross income
    const totalGrossIncome = salaryincome + inc25 + inc27;

    // Update formData
    setFormData(prevFormData => ({
      ...prevFormData,
      totalgrossincome: totalGrossIncome.toFixed(2) // Format totalgrossincome to 2 decimal places
    }));
  }, [formData.salaryincome, formData.Inc_25, formData.Inc_27]);

  useEffect(() => {
    // Convert Inv_11 to a string, defaulting to an empty string if undefined or null
    const inv11ValueStr = String(formData.Inv_11 || '');

    // Convert Inv_11 to a number, removing commas
    const inv11Value = parseFloat(inv11ValueStr.replace(/,/g, '')) || 0;

    // Apply the threshold logic
    const threshold = 150000;
    const result = Math.min(inv11Value, threshold);

    // Update formData, formatting result to 2 decimal places
    setFormData(prevFormData => ({
      ...prevFormData,
      Ded_80C_1: result.toFixed(2) // Format Ded_80C_1 to 2 decimal places
    }));
  }, [formData.Inv_11]);


  useEffect(() => {
    // Helper function to convert value to number
    const parseValue = (value) => {
      return parseFloat(String(value)?.replace(/,/g, '')) || 0;
    };

    // Convert each value to a number
    const ded80G1 = parseValue(formData.Ded_80G_1);
    const totalded = parseValue(formData.Ded_80D_1);
    const ded80C1 = parseValue(formData.Ded_80C_1);

    // Calculate the total deduction
    const totalDeduction = ded80G1 + totalded + ded80C1;

    // Update formData
    setFormData(prevFormData => ({
      ...prevFormData,
      Totl_Ded: totalDeduction.toFixed(2) // Format totalDeduction to 2 decimal places
    }));
  }, [formData.Ded_80G_1, formData.Ded_80D_1, formData.Ded_80C_1]);

  useEffect(() => {
    // Helper function to convert value to number
    const parseValue = (value) => {
      return parseFloat(String(value)?.replace(/,/g, '')) || 0;
    };

    // Convert each value to a number
    const ded80G1 = parseValue(formData.Totl_Ded);
    const totalded = parseValue(formData.totalgrossincome);

    // Calculate the total deduction
    const totalDeduction = totalded - ded80G1;

    // Update formData
    setFormData(prevFormData => ({
      ...prevFormData,
      Net_Inc_1: totalDeduction.toFixed(2),  // Keeps two decimal places
      Net_Inc_2: Math.round(totalDeduction).toFixed(2), // Rounds to the nearest integer
    }));
  }, [formData.Totl_Ded, formData.totalgrossincome]);

  const calculateTaxOld = () => {
    let val1 = 0;
    const age = parseFloat(formData.Age);
    const netIncome2 = Math.round(parseFloat(formData.Net_Inc_2) || 0); // Assuming Net_Inc_2 is rounded

    if (age > 79) {
      if (netIncome2 <= 500000) {
        val1 = 0;
      } else if (netIncome2 <= 1000000) {
        val1 = (netIncome2 - 500000) * 0.20;
      } else if (netIncome2 > 1000000) {
        val1 = (netIncome2 - 1000000) * 0.30 + 100000;
      }
    } else if (age > 59) {
      if (netIncome2 <= 300000) {
        val1 = 0;
      } else if (netIncome2 <= 500000) {
        val1 = (netIncome2 - 300000) * 0.05;
      } else if (netIncome2 <= 1000000) {
        val1 = (netIncome2 - 500000) * 0.20 + 10000;
      } else if (netIncome2 > 1000000) {
        val1 = (netIncome2 - 1000000) * 0.30 + 110000;
      }
    } else {
      if (netIncome2 <= 250000) {
        val1 = 0;
      } else if (netIncome2 <= 500000) {
        val1 = (netIncome2 - 250000) * 0.05;
      } else if (netIncome2 <= 1000000) {
        val1 = (netIncome2 - 500000) * 0.20 + 12500;
      } else if (netIncome2 > 1000000) {
        val1 = (netIncome2 - 1000000) * 0.30 + 112500;
      }
    }
    setFormData(prevFormData => ({
      ...prevFormData,
      Tax_Payable: val1.toFixed(2)
    }));
  };
  const calculateTaxNewRate = () => {
    let val1 = 0;
    const netIncome2 = Math.round(parseFloat(formData.Net_Inc_2) || 0); // Assuming Net_Inc_2 is rounded
    if (netIncome2 <= 250000) {
      val1 = 0;
    } else if (netIncome2 <= 500000) {
      val1 = (netIncome2 - 250000) * 0.05;
    } else if (netIncome2 <= 750000) {
      val1 = (netIncome2 - 500000) * 0.10 + 12500;
    } else if (netIncome2 <= 1000000) {
      val1 = (netIncome2 - 750000) * 0.15 + 25000;
    } else if (netIncome2 <= 1250000) {
      console.log(netIncome2,"netIncome2")
      val1 = (netIncome2 - 1000000) * 0.20 + 62500;
      console.log("this")
    } else if (netIncome2 <= 1500000) {
      val1 = (netIncome2 - 1250000) * 0.25 + 112500;
    } else if (netIncome2 > 1500000) {  // Assuming the last condition is > 1500000, not > 3000000
      val1 = (netIncome2 - 1500000) * 0.30 + 175000;
    }
    console.log(netIncome2,"netIncome211")
    setFormData(prevFormData => ({
      ...prevFormData,
      Tax_Payable: val1.toFixed(2)
    }));
  };


  const calculate24and25 = () => {
    let val1 = 0;
    const netIncome2 = parseFloat(formData.Net_Inc_2) || 0;

    if (netIncome2 <= 300000) {
      val1 = 0;
    } else if (netIncome2 <= 700000) {
      val1 = (netIncome2 - 300000) * 0.05;
    } else if (netIncome2 <= 1000000) {
      val1 = (netIncome2 - 700000) * 0.10 + 20000; // 20000 is 5% of (700000 - 300000)
    } else if (netIncome2 <= 1200000) {
      val1 = (netIncome2 - 1000000) * 0.15 + 70000; // 70000 is 5% of (700000 - 300000) + 10% of (1000000 - 700000)
    } else if (netIncome2 <= 1500000) {
      val1 = (netIncome2 - 1200000) * 0.20 + 130000; // 130000 is 5% of (700000 - 300000) + 10% of (1000000 - 700000) + 15% of (1200000 - 1000000)
    } else {
      val1 = (netIncome2 - 1500000) * 0.30 + 230000; // 230000 is 5% of (700000 - 300000) + 10% of (1000000 - 700000) + 15% of (1200000 - 1000000) + 20% of (1500000 - 1200000)
    }

    setFormData(prevFormData => ({
      ...prevFormData,
      Tax_Payable: val1.toFixed(2)
    }));
  };

  useEffect(() => {
    if (formData.Tax_Slab === '2') {
      calculateTaxOld()
    } else if (formData.Tax_Slab === '1') {
      calculateTaxNewRate()
    } else if (formData.Tax_Slab === '0') {
      calculate24and25()
    }
  }, [formData.Net_Inc_2, formData.Tax_Slab]);


  useEffect(() => {
    const handleTaxPayableChange = () => {
      let val1 = 0;
      const netIncome2 = Math.round(parseFloat(formData.Net_Inc_2) || 0);
      const taxPayable = parseFloat(formData.Tax_Payable) || 0;

      if (netIncome2 <= 500000) {
        if (taxPayable < 12500) {
          val1 = -taxPayable;
        } else {
          val1 = -12500;
        }
      } else {
        val1 = 0;
      }

      setFormData(prevFormData => ({
        ...prevFormData,
        Rebate_87A: val1.toFixed(2),
        TDS_Deducation: totals._12
      }));
    };

    handleTaxPayableChange();
  }, [formData.Net_Inc_2, formData.Tax_Payable]);

  useEffect(() => {
    const calculateSurcharge = () => {
      let sur1 = 0;
      let val2 = 0;
      const netIncome2 = Math.round(parseFloat(formData.Net_Inc_2) || 0);
      const taxPayable = parseFloat(formData.Tax_Payable) || 0;
      const rebate87A = parseFloat(formData.Rebate_87A) || 0;

      if (netIncome2 > 10000000) {
        sur1 = (taxPayable + rebate87A) * 0.15;

        val2 = netIncome2 - 10000000;
        val2 = val2 * 0.07;
        val2 += (taxPayable + rebate87A) * 0.01;
        val2 = ((val2 - (netIncome2 - 10000000)) * 0.03) * 0.01;

        if (sur1 > val2) {
          sur1 = val2;
        }
      } else if (netIncome2 > 5000000) {
        sur1 = (taxPayable + rebate87A) * 0.01;

        val2 = netIncome2 - 5000000;
        val2 = val2 * 0.07;

        if (sur1 > val2) {
          sur1 = val2;
        }
      } else {
        sur1 = 0;
      }

      setFormData(prevFormData => ({
        ...prevFormData,
        Surcharge: sur1.toFixed(2),
        TDS_Deducation: totals._12
      }));
    };

    calculateSurcharge();
  }, [formData.Net_Inc_2, formData.Tax_Payable, formData.Rebate_87A]);

  useEffect(() => {
    const calculateEduCess = () => {
      const surcharge = parseFloat(formData.Surcharge) || 0;
      const rebate87A = parseFloat(formData.Rebate_87A) || 0;
      const taxPayable = parseFloat(formData.Tax_Payable) || 0;
      // Calculate the total before applying the cess
      let eduCessTotal = surcharge + rebate87A + taxPayable;
      // Apply the 4% education cess
      const val = Math.floor(eduCessTotal * 0.04);
      setFormData(prevFormData => ({
        ...prevFormData,
        Edu_Cess: val.toFixed(2),
        TDS_Deducation: totals._12
      }));
    };
    calculateEduCess();
  }, [formData.Surcharge, formData.Rebate_87A, formData.Tax_Payable]);


  useEffect(() => {
    const calculateTotalTax = () => {
      const eduCess = parseFloat(formData.Edu_Cess) || 0;
      const surcharge = parseFloat(formData.Surcharge) || 0;
      const rebate87A = parseFloat(formData.Rebate_87A) || 0;
      const taxPayable = parseFloat(formData.Tax_Payable) || 0;

      // Calculate the total tax
      const totalTax = eduCess + surcharge + rebate87A + taxPayable;

      setFormData(prevFormData => ({
        ...prevFormData,
        Totl_Tax: totalTax.toFixed(2),
        TDS_Deducation: totals._12
      }));
    };
    calculateTotalTax();
  }, [formData.Edu_Cess, formData.Surcharge, formData.Rebate_87A, formData.Tax_Payable]);

  useEffect(() => {
    const BalTax = () => {
      // Debugging
      console.log('TDS_Deducation:', formData.TDS_Deducation);

      // Convert to string and remove commas, default to '0' if undefined or null
      const tdsDeductionStr = String(formData.TDS_Deducation || '0');
      const TDS_Deducation = parseFloat(tdsDeductionStr.replace(/,/g, '')) || 0;
      const Totl_Tax = parseFloat(formData.Totl_Tax) || 0;

      // Calculate the total tax
      const totalTax = Totl_Tax - TDS_Deducation;

      // Update formData
      setFormData(prevFormData => ({
        ...prevFormData,
        Bal_Tax: totalTax.toFixed(2),
      }));
    };

    BalTax();
  }, [formData.TDS_Deducation, formData.Totl_Tax]);


  useEffect(() => {
    const calculateAvgTds = () => {
      const balTax = parseFloat(formData.Bal_Tax) || 0;
      const fyMonth = parseFloat(formData.FY_Mnth) || 0;
      // Calculate average TDS per month
      const avgTds = fyMonth > 0 ? balTax / fyMonth : 0;
      setFormData(prevFormData => ({
        ...prevFormData,
        Avg_Tds: avgTds.toFixed(2) // Format the result to 2 decimal places
      }));
    };

    calculateAvgTds();
  }, [formData.Bal_Tax, formData.FY_Mnth]);


  useEffect(() => {
    calculateRemainingMonths();
  }, [formData.Bal_Tax]);

  const calculateRemainingMonths = () => {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1; // getMonth() returns 0-based index, so add 1

    // Financial year starts from April (month 4) and ends in March (month 3)
    const financialYearStartMonth = 4; // April
    const financialYearEndMonth = 3; // March

    let remainingMonths = 0;

    // Determine the remaining months based on the current date
    if (currentMonth >= financialYearStartMonth || currentMonth <= financialYearEndMonth) {
      // Current date is within the financial year (April to March)
      remainingMonths = (financialYearEndMonth + 12 - currentMonth + 1) % 12;
    } else {
      // Current date is in the next financial year
      remainingMonths = (financialYearEndMonth - currentMonth + 1 + 12) % 12;
    }

    // Update formData with the remaining months
    setFormData(prevFormData => ({
      ...prevFormData,
      FY_Mnth: remainingMonths > 0 ? remainingMonths : 0 // Ensure no negative value
    }));
  };







  const handleSingleLine = async () => {
    if (!formData?.Tax_Slab) {
      Swal.fire({
        icon: "warning",
        title: `Please Select TDS RATE `,
      })
      return
    }
    try {
      let response;
      if (formData?.Tax_Slab === '1') {
        response = await fetch('/TDS_CALC_2023-24.xlsx');
      } else if (formData?.Tax_Slab === '2') {
        response = await fetch('/TDS_CALC_OLD_RATE(2017-2023).xlsx');
      } else if (formData?.Tax_Slab === '0') {
        response = await fetch('/TDS_CALC_OLD_RATE(2017-2023).xlsx');
      }
      // Fetch the file from the public folder

      if (!response.ok) throw new Error('Network response was not ok.');

      // Convert the response to an ArrayBuffer
      const arrayBuffer = await response.arrayBuffer();

      // Read the file into a workbook
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(arrayBuffer);

      // Access the worksheet you want to modify
      const worksheet = workbook.worksheets[0];

      // Modify the worksheet - for example, update cell O6 (row 6, column 15)
      worksheet.getCell(4, 4).value = formData.Emp_Name;
      worksheet.getCell(5, 4).value = formData.Designation;
      worksheet.getCell(6, 4).value = formData.BrLocation;
      worksheet.getCell(7, 4).value = formData.Emp_Add;
      worksheet.getCell(4, 10).value = formData.PAN_No;
      worksheet.getCell(6, 10).value = formData.Emp_Code;
      worksheet.getCell(4, 15).value = formData.PF;
      worksheet.getCell(5, 10).value = formData.Salaried;
      worksheet.getCell(5, 15).value = formData.Residence;
      worksheet.getCell(6, 15).value = formData.Age;
      worksheet.getCell(7, 15).value = formData.Landlord_PAN;

      worksheet.getCell(13, 3).value = tableData[0]._01
      worksheet.getCell(14, 3).value = tableData[1]._01
      worksheet.getCell(15, 3).value = tableData[2]._01
      worksheet.getCell(16, 3).value = tableData[3]._01
      worksheet.getCell(17, 3).value = tableData[4]._01
      worksheet.getCell(18, 3).value = tableData[5]._01
      worksheet.getCell(19, 3).value = tableData[6]._01
      worksheet.getCell(20, 3).value = tableData[7]._01
      worksheet.getCell(21, 3).value = tableData[8]._01
      worksheet.getCell(22, 3).value = tableData[9]._01
      worksheet.getCell(23, 3).value = tableData[10]._01
      worksheet.getCell(24, 3).value = tableData[11]._01
      worksheet.getCell(25, 3).value = totals._01

      worksheet.getCell(13, 4).value = tableData[0]._02
      worksheet.getCell(14, 4).value = tableData[1]._02
      worksheet.getCell(15, 4).value = tableData[2]._02
      worksheet.getCell(16, 4).value = tableData[3]._02
      worksheet.getCell(17, 4).value = tableData[4]._02
      worksheet.getCell(18, 4).value = tableData[5]._02
      worksheet.getCell(19, 4).value = tableData[6]._02
      worksheet.getCell(20, 4).value = tableData[7]._02
      worksheet.getCell(21, 4).value = tableData[8]._02
      worksheet.getCell(22, 4).value = tableData[9]._02
      worksheet.getCell(23, 4).value = tableData[10]._02
      worksheet.getCell(24, 4).value = tableData[11]._02
      worksheet.getCell(25, 4).value = totals._02


      worksheet.getCell(13, 5).value = tableData[0]._03
      worksheet.getCell(14, 5).value = tableData[1]._03
      worksheet.getCell(15, 5).value = tableData[2]._03
      worksheet.getCell(16, 5).value = tableData[3]._03
      worksheet.getCell(17, 5).value = tableData[4]._03
      worksheet.getCell(18, 5).value = tableData[5]._03
      worksheet.getCell(19, 5).value = tableData[6]._03
      worksheet.getCell(20, 5).value = tableData[7]._03
      worksheet.getCell(21, 5).value = tableData[8]._03
      worksheet.getCell(22, 5).value = tableData[9]._03
      worksheet.getCell(23, 5).value = tableData[10]._03
      worksheet.getCell(24, 5).value = tableData[11]._03
      worksheet.getCell(25, 5).value = totals._03


      worksheet.getCell(13, 6).value = tableData[0]._04
      worksheet.getCell(14, 6).value = tableData[1]._04
      worksheet.getCell(15, 6).value = tableData[2]._04
      worksheet.getCell(16, 6).value = tableData[3]._04
      worksheet.getCell(17, 6).value = tableData[4]._04
      worksheet.getCell(18, 6).value = tableData[5]._04
      worksheet.getCell(19, 6).value = tableData[6]._04
      worksheet.getCell(20, 6).value = tableData[7]._04
      worksheet.getCell(21, 6).value = tableData[8]._04
      worksheet.getCell(22, 6).value = tableData[9]._04
      worksheet.getCell(23, 6).value = tableData[10]._04
      worksheet.getCell(24, 6).value = tableData[11]._04
      worksheet.getCell(25, 6).value = totals._04


      worksheet.getCell(13, 7).value = tableData[0]._05
      worksheet.getCell(14, 7).value = tableData[1]._05
      worksheet.getCell(15, 7).value = tableData[2]._05
      worksheet.getCell(16, 7).value = tableData[3]._05
      worksheet.getCell(17, 7).value = tableData[4]._05
      worksheet.getCell(18, 7).value = tableData[5]._05
      worksheet.getCell(19, 7).value = tableData[6]._05
      worksheet.getCell(20, 7).value = tableData[7]._05
      worksheet.getCell(21, 7).value = tableData[8]._05
      worksheet.getCell(22, 7).value = tableData[9]._05
      worksheet.getCell(23, 7).value = tableData[10]._05
      worksheet.getCell(24, 7).value = tableData[11]._05
      worksheet.getCell(25, 7).value = totals._05


      worksheet.getCell(13, 8).value = tableData[0]._06
      worksheet.getCell(14, 8).value = tableData[1]._06
      worksheet.getCell(15, 8).value = tableData[2]._06
      worksheet.getCell(16, 8).value = tableData[3]._06
      worksheet.getCell(17, 8).value = tableData[4]._06
      worksheet.getCell(18, 8).value = tableData[5]._06
      worksheet.getCell(19, 8).value = tableData[6]._06
      worksheet.getCell(20, 8).value = tableData[7]._06
      worksheet.getCell(21, 8).value = tableData[8]._06
      worksheet.getCell(22, 8).value = tableData[9]._06
      worksheet.getCell(23, 8).value = tableData[10]._06
      worksheet.getCell(24, 8).value = tableData[11]._06
      worksheet.getCell(25, 8).value = totals._06


      worksheet.getCell(13, 9).value = tableData[0]._07
      worksheet.getCell(14, 9).value = tableData[1]._07
      worksheet.getCell(15, 9).value = tableData[2]._07
      worksheet.getCell(16, 9).value = tableData[3]._07
      worksheet.getCell(17, 9).value = tableData[4]._07
      worksheet.getCell(18, 9).value = tableData[5]._07
      worksheet.getCell(19, 9).value = tableData[6]._07
      worksheet.getCell(20, 9).value = tableData[7]._07
      worksheet.getCell(21, 9).value = tableData[8]._07
      worksheet.getCell(22, 9).value = tableData[9]._07
      worksheet.getCell(23, 9).value = tableData[10]._07
      worksheet.getCell(24, 9).value = tableData[11]._07
      worksheet.getCell(25, 9).value = totals._07


      worksheet.getCell(13, 10).value = tableData[0]._08
      worksheet.getCell(14, 10).value = tableData[1]._08
      worksheet.getCell(15, 10).value = tableData[2]._08
      worksheet.getCell(16, 10).value = tableData[3]._08
      worksheet.getCell(17, 10).value = tableData[4]._08
      worksheet.getCell(18, 10).value = tableData[5]._08
      worksheet.getCell(19, 10).value = tableData[6]._08
      worksheet.getCell(20, 10).value = tableData[7]._08
      worksheet.getCell(21, 10).value = tableData[8]._08
      worksheet.getCell(22, 10).value = tableData[9]._08
      worksheet.getCell(23, 10).value = tableData[10]._08
      worksheet.getCell(24, 10).value = tableData[11]._08
      worksheet.getCell(25, 10).value = totals._08


      worksheet.getCell(13, 11).value = tableData[0]._09
      worksheet.getCell(14, 11).value = tableData[1]._09
      worksheet.getCell(15, 11).value = tableData[2]._09
      worksheet.getCell(16, 11).value = tableData[3]._09
      worksheet.getCell(17, 11).value = tableData[4]._09
      worksheet.getCell(18, 11).value = tableData[5]._09
      worksheet.getCell(19, 11).value = tableData[6]._09
      worksheet.getCell(20, 11).value = tableData[7]._09
      worksheet.getCell(21, 11).value = tableData[8]._09
      worksheet.getCell(22, 11).value = tableData[9]._09
      worksheet.getCell(23, 11).value = tableData[10]._09
      worksheet.getCell(24, 11).value = tableData[11]._09
      worksheet.getCell(25, 11).value = totals._09


      worksheet.getCell(13, 12).value = tableData[0]._10
      worksheet.getCell(14, 12).value = tableData[1]._10
      worksheet.getCell(15, 12).value = tableData[2]._10
      worksheet.getCell(16, 12).value = tableData[3]._10
      worksheet.getCell(17, 12).value = tableData[4]._10
      worksheet.getCell(18, 12).value = tableData[5]._10
      worksheet.getCell(19, 12).value = tableData[6]._10
      worksheet.getCell(20, 12).value = tableData[7]._10
      worksheet.getCell(21, 12).value = tableData[8]._10
      worksheet.getCell(22, 12).value = tableData[9]._10
      worksheet.getCell(23, 12).value = tableData[10]._10
      worksheet.getCell(24, 12).value = tableData[11]._10
      worksheet.getCell(25, 12).value = totals._10


      worksheet.getCell(13, 13).value = tableData[0]._11
      worksheet.getCell(14, 13).value = tableData[1]._11
      worksheet.getCell(15, 13).value = tableData[2]._11
      worksheet.getCell(16, 13).value = tableData[3]._11
      worksheet.getCell(17, 13).value = tableData[4]._11
      worksheet.getCell(18, 13).value = tableData[5]._11
      worksheet.getCell(19, 13).value = tableData[6]._11
      worksheet.getCell(20, 13).value = tableData[7]._11
      worksheet.getCell(21, 13).value = tableData[8]._11
      worksheet.getCell(22, 13).value = tableData[9]._11
      worksheet.getCell(23, 13).value = tableData[10]._11
      worksheet.getCell(24, 13).value = tableData[11]._11
      worksheet.getCell(25, 13).value = totals._11


      worksheet.getCell(13, 14).value = tableData[0]._12
      worksheet.getCell(14, 14).value = tableData[1]._12
      worksheet.getCell(15, 14).value = tableData[2]._12
      worksheet.getCell(16, 14).value = tableData[3]._12
      worksheet.getCell(17, 14).value = tableData[4]._12
      worksheet.getCell(18, 14).value = tableData[5]._12
      worksheet.getCell(19, 14).value = tableData[6]._12
      worksheet.getCell(20, 14).value = tableData[7]._12
      worksheet.getCell(21, 14).value = tableData[8]._12
      worksheet.getCell(22, 14).value = tableData[9]._12
      worksheet.getCell(23, 14).value = tableData[10]._12
      worksheet.getCell(24, 14).value = tableData[11]._12
      worksheet.getCell(25, 14).value = totals._12



      worksheet.getCell(13, 15).value = tableData[0]._13
      worksheet.getCell(14, 15).value = tableData[1]._13
      worksheet.getCell(15, 15).value = tableData[2]._13
      worksheet.getCell(16, 15).value = tableData[3]._13
      worksheet.getCell(17, 15).value = tableData[4]._13
      worksheet.getCell(18, 15).value = tableData[5]._13
      worksheet.getCell(19, 15).value = tableData[6]._13
      worksheet.getCell(20, 15).value = tableData[7]._13
      worksheet.getCell(21, 15).value = tableData[8]._13
      worksheet.getCell(22, 15).value = tableData[9]._13
      worksheet.getCell(23, 15).value = tableData[10]._13
      worksheet.getCell(24, 15).value = tableData[11]._13
      worksheet.getCell(25, 15).value = totals._13


      worksheet.getCell(28, 5).value = formData.Inv_01
      worksheet.getCell(29, 5).value = formData.Inv_02
      worksheet.getCell(30, 5).value = formData.Inv_03
      worksheet.getCell(31, 5).value = formData.Inv_05
      worksheet.getCell(32, 5).value = formData.Inv_06
      worksheet.getCell(33, 5).value = formData.Inv_07
      worksheet.getCell(34, 5).value = formData.Inv_08
      worksheet.getCell(35, 5).value = formData.Inv_09

      worksheet.getCell(36, 4).value = formData.Inv_10_1
      worksheet.getCell(36, 5).value = formData.Inv_10_2

      worksheet.getCell(37, 5).value = formData.Inv_11

      worksheet.getCell(40, 4).value = formData.Inv_12_1
      worksheet.getCell(40, 5).value = formData.Inv_12_2

      worksheet.getCell(41, 4).value = formData.Inv_13_1
      worksheet.getCell(41, 5).value = formData.Inv_13_2

      // worksheet.getCell(27, 10).value = totals._01
      worksheet.getCell(27, 11).value = totals._01

      worksheet.getCell(28, 10).value = totals._02
      // worksheet.getCell(28, 11).value = Inc_04.Text

      worksheet.getCell(29, 10).value = totals._04
      worksheet.getCell(29, 11).value = (parseFloat(totals._02?.replace(/,/g, '')) - parseFloat(totals._04?.replace(/,/g, ''))).toFixed(2)

      worksheet.getCell(30, 10).value = totals._05
      // worksheet.getCell(30, 11).value = 0.00

      worksheet.getCell(31, 10).value = 0.00
      worksheet.getCell(31, 11).value = totals._05

      worksheet.getCell(32, 10).value = 0.00
      worksheet.getCell(32, 11).value = totals._07

      worksheet.getCell(33, 10).value = 0.00
      worksheet.getCell(33, 11).value = totals._09

      worksheet.getCell(34, 10).value = 0.00
      worksheet.getCell(34, 11).value = totals._08

      worksheet.getCell(35, 10).value = 0.00
      worksheet.getCell(35, 11).value = totals._13

      worksheet.getCell(36, 11).value = formData?.StandardDed

      // worksheet.getCell(37, 10).value = formData.salaryincome
      worksheet.getCell(37, 11).value = formData.salaryincome

      worksheet.getCell(38, 10).value = formData.Inc_22
      worksheet.getCell(38, 11).value = formData.Inc_23

      worksheet.getCell(39, 10).value = formData.Inc_24
      worksheet.getCell(39, 11).value = formData.Inc_25

      worksheet.getCell(40, 10).value = formData.Inc_26
      worksheet.getCell(40, 11).value = formData.Inc_27

      worksheet.getCell(41, 10).value = formData.Inc_28
      worksheet.getCell(41, 11).value = formData.Inc_29


      worksheet.getCell(27, 15).value = formData.Ded_80C_1
      worksheet.getCell(27, 16).value = formData.Ded_80C_2

      worksheet.getCell(28, 15).value = formData.Ded_80D_1
      worksheet.getCell(28, 16).value = formData.Ded_80D_2

      worksheet.getCell(29, 14).value = formData.Ded_80G_Head
      worksheet.getCell(29, 15).value = formData.Ded_80G_1
      worksheet.getCell(29, 16).value = formData.Ded_80G_2
      worksheet.getCell(30, 16).value = formData.totalgrossincome
      worksheet.getCell(30, 16).value = formData.Totl_Ded
      worksheet.getCell(31, 16).value = formData.Net_Inc_1
      worksheet.getCell(32, 16).value = formData.Net_Inc_2
      worksheet.getCell(33, 16).value = formData.Tax_Payable
      worksheet.getCell(34, 16).value = formData.Rebate_87A
      worksheet.getCell(35, 16).value = formData.Surcharge
      worksheet.getCell(36, 16).value = formData.Edu_Cess
      worksheet.getCell(37, 16).value = formData.Totl_Tax
      worksheet.getCell(38, 16).value = formData.TDS_Deducation
      worksheet.getCell(39, 16).value = formData.Bal_Tax
      worksheet.getCell(40, 16).value = formData.FY_Mnth
      worksheet.getCell(41, 16).value = formData.Avg_Tds


      // Generate the updated Excel file
      const updatedArrayBuffer = await workbook.xlsx.writeBuffer();

      // Create a blob and trigger download
      const blob = new Blob([updatedArrayBuffer], { type: 'application/octet-stream' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'TDS_CALC_UPDATED.xlsx';
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error handling the file:', error);
    }
  };


  return (
    <div className="grid grid-cols-12 gap-0 w-full">
      <div className="col-span-12">
        <div className={`${isLoading ? "blur-[2px]" : ""}`}>
          <div className="shadow rounded-lg w-full md:w-full dark:bg-primary dark:bg-opacity-10 pb-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex">
                  <FaUsers size={34} className="mt-1" title="Payroll" />
                  <MediumTitle text="TDS CALCULATION" />
                </div>
                <div className="flex justify-between gap-x-2">
                  <Button variant={"print"} onClick={() => window.history.back()}>
                    Back
                  </Button>

                </div>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-0  rounded py-0.5 px-2">
              <div className="col-span-12 xl:col-span-12 flex  ">
                <div className="w-full grid grid-cols-12 gap-x-4 rounded-lg">
                  <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2 flex">
                    <Eselect
                      title="EMPLOYEE NAME"
                      name="SrNo"
                      handleInputChange={handleEmpChange}
                      option={empcode}
                      initialValue={""}
                    />
                  </div>
                  <div className="col-span-12 xl:col-span-1 md:col-span-6 md:gap-2 flex mt-2">
                    <Einput
                      type="text"
                      name="Emp_Code"
                      title="EmpCode"
                      value={formData?.Emp_Code}
                      disabled
                      handleInputChange={handleInputChange}
                    />
                  </div>
                  <div className="col-span-12 xl:col-span-2 md:col-span-6 md:gap-2 mt-2">
                    <Einput
                      type="text"
                      name="Emp_Name"
                      title="Name"
                      disabled
                      value={formData?.Emp_Name}
                      handleInputChange={handleInputChange}
                    />
                  </div>
                  <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2 mt-2">
                    <Einput
                      type="text"
                      name="Designation"
                      title="Designation"
                      disabled
                      value={formData?.Designation}
                      handleInputChange={handleInputChange}
                    />
                  </div>
                  <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2 mt-2">
                    <Eselect
                      name="BrLocation"
                      h={'26px'}
                      handleInputChange={handleInputChange}
                      option={location}
                      initialValue={formData?.BrLocation?.toString()}
                      title={"Location (in Co.)"}
                    />
                    {/* <Einput
                      type="text"
                      name="BrLocation"
                      title="Location(in Co.)"
                      disabled
                      value={formData?.BrLocation}
                      handleInputChange={handleInputChange}
                    /> */}
                  </div>
                  <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                    <Einput
                      type="text"
                      name="PAN_No"
                      title="PAN No."
                      value={formData?.PAN_No}
                      handleInputChange={handleInputChange}
                    />
                  </div>

                  <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                    <Einput
                      type="text"
                      name="Salaried"
                      title="Salaried/Other"
                      disabled
                      value={formData?.Salaried}
                      handleInputChange={handleInputChange}
                    />
                  </div>

                  <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                    <Einput
                      type="text"
                      name="PF"
                      title="PF Applicable(Y/N)"
                      disabled
                      value={formData?.PF}
                      handleInputChange={handleInputChange}
                    />
                  </div>
                  <div className="col-span-12 xl:col-span-3 md:col-span-12 md:gap-2">
                    <Eselect
                      h={'26px'}
                      name="Residence"
                      handleInputChange={handleInputChange}
                      option={Residence}
                      initialValue={formData?.Residence?.toString()}
                      title={"Residence (Metro/Other)"}
                    />
                  </div>
                  <div className="col-span-12 xl:col-span-3 md:col-span-12 md:gap-2">
                    <Einput
                      type="text"
                      name="Age"
                      disabled
                      title="Age(in Years)"
                      value={formData?.Age}
                      handleInputChange={handleInputChange}
                    />
                  </div>
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 md:gap-2">
                    <Einput
                      type="text"
                      name="Emp_Add"
                      title="Address"
                      value={formData?.Emp_Add}
                      handleInputChange={handleInputChange}
                    />
                  </div>
                  <div className="col-span-12 xl:col-span-3 md:col-span-12 md:gap-2">
                    <Einput
                      type="text"
                      name="Landlord_PAN"
                      title="Landlord's PAN"
                      value={formData?.Landlord_PAN}
                      handleInputChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-12 md:col-span-12 col-span-12 mt-1">
              <hr className=" text-body-color m-1" />
            </div>
            <div className="rounded-t px-2">
              <div className="flex  items-center">
                <div className="flex gap-x-2 ">
                  <Button variant={"save"} size={"sm"} className="text-xs">
                    Populate Remaining Month Data
                  </Button>
                  <Button variant={"print"} size={"sm"} onClick={resetAll}>
                    Reset Data
                  </Button>
                  <h6 className="text-pretty text-lg uppercase mt-1 font-semibold">
                    Calculation for the Income Tax(TDS) For :
                  </h6>
                  <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2 w-40">
                    <Eselect
                      name="SrNo"
                      handleInputChange={handleyear}
                      option={yearoptions}
                      initialValue={yearvalue?.toString()}
                    />
                  </div>
                  <div className="xl:col-span-1">
                    <h6 className=" font-bold text-pretty text-xs  uppercase  text-ellipsis whitespace-nowrap mt-2">
                      TDS RATE
                    </h6>
                  </div>
                  <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 w-60">
                    <Eselect
                      name="Tax_Slab"
                      handleInputChange={handleInputChange}
                      option={Tax_Slab}
                      initialValue={formData?.Tax_Slab?.toString()}
                    />
                  </div>
                  {!formData?.Tran_Id && <Button variant={"save"} size={"sm"} onClick={handleSave} className="mt-2">
                    Save
                  </Button>}
                  {formData?.Tran_Id && <Button variant={"save"} size={"sm"} onClick={handleUpdate}className="mt-2">
                    Update
                  </Button>}

                  <Button variant={"print"} onClick={handleSingleLine} size={"sm"}className="mt-2">
                    Export
                  </Button>
                </div>
              </div>
            </div>
            <div className="col-span-12 xl:col-span-12 flex p-1 overflow-x-scroll ">
              <TdsTable
                constraints={constraints}
                columns={columns}
                columnsShow={columnsShow}
                setTableData={setTableData}
                tableData={tableData}
                totals={totals}
                Residence={formData?.Residence}
              />
            </div>
            <div className="lg:col-span-12 md:col-span-12 col-span-12">
              <hr className=" text-body-color m-1" />
            </div>
            <div className="grid grid-cols-12 gap-1  rounded p-0.5">
              <div className="col-span-12 xl:col-span-4 shadow-2xl rounded p-1 ">
                <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1 items-center ">
                  <div className="flex flex-col sm:flex-row justify-between">
                    <h1 className="text-pretty font-medium uppercase">
                      Investments
                    </h1>
                  </div>
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2 flex text-start">
                  <SmallTitle text={"Deduction U/S 80 C"} />
                </div>
                <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex">
                  <XsTitle text={"Provident Fund :"} />
                  <EButton
                    variant={"save"}
                    onClick={() => showDialog("Provident_Fund", "Inv_01")}
                    className="mt-1"
                  >
                    +
                  </EButton>
                  <Einput
                    className="text-end"
                    type="text"
                    name="Inv_01"
                    isHighlight
                    value={formData.Inv_01}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex">
                  <XsTitle text={"LIC PAID / Oth. life Ins. :"} />
                  <EButton
                    variant={"save"}
                    onClick={() => showDialog("LIC PAID / Oth. life Ins. ", "Inv_02")}
                    className="mt-1"
                  >
                    +
                  </EButton>
                  <Einput
                    type="text"
                    className="text-end"
                    name="Inv_02"
                    isHighlight
                    value={formData.Inv_02}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex">
                  <XsTitle text={"Children's Tution Fees :"} />
                  <EButton
                    variant={"save"}
                    onClick={() => showDialog("Children's Tution Fees :", "Inv_03")}
                    className="mt-1"
                  >
                    +
                  </EButton>
                  <Einput
                    type="text"
                    name="Inv_03"
                    className="text-end"
                    isHighlight
                    value={formData.Inv_03}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex">
                  <XsTitle text={"NSC Purchased :"} />
                  <EButton
                    variant={"save"}
                    onClick={() => showDialog("NSC Purchased :", "Inv_05")}
                    className="mt-1"
                  >
                    +
                  </EButton>
                  <Einput
                    type="text"
                    name="Inv_05"
                    className="text-end"
                    isHighlight
                    value={formData.Inv_05}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex">
                  <XsTitle text={"PPF Deposit :"} />
                  <EButton
                    variant={"save"}
                    onClick={() => showDialog("PPF Deposit :", "Inv_06")}

                    className="mt-1"
                  >
                    +
                  </EButton>
                  <Einput
                    type="text"
                    name="Inv_06"
                    className="text-end"
                    isHighlight
                    value={formData.Inv_06}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex">
                  <XsTitle text={"Stamp Duty on Home :"} />
                  <EButton
                    variant={"save"}
                    onClick={() => showDialog("Stamp Duty on Home :", "Inv_07")}

                    className="mt-1"
                  >
                    +
                  </EButton>
                  <Einput
                    type="text"
                    name="Inv_07"
                    className="text-end"
                    isHighlight
                    value={formData.Inv_07}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex">
                  <XsTitle text={"Repayment of Home Loan :"} />
                  <EButton
                    variant={"save"}

                    onClick={() => showDialog("Repayment of Home Loan :", "Inv_08")}
                    className="mt-1"
                  >
                    +
                  </EButton>
                  <Einput
                    type="text"
                    name="Inv_08"
                    className="text-end"
                    isHighlight
                    value={formData.Inv_08}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex">
                  <XsTitle text={"Equity linked Saving Scheme :"} />
                  <EButton
                    variant={"save"}
                    onClick={() => showDialog("Equity linked Saving Scheme :", "Inv_09")}
                    className="mt-1"
                  >
                    +
                  </EButton>
                  <Einput
                    type="text"
                    isHighlight
                    name="Inv_09"
                    className="text-end"
                    value={formData.Inv_09}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex">
                  <XsTitle text={"Others(Specify) - 1:"} />
                  <EButton
                    variant={"save"}
                    onClick={() => showDialog("Others(Specify) :", "Inv_10_1")}
                    className="mt-1"
                  >
                    +
                  </EButton>
                  <Einput
                    type="text"
                    isHighlight
                    className="text-end"
                    name="Inv_10_1"
                    value={formData.Inv_10_1}
                    handleInputChange={handleInputChange}
                  />

                </div>
                <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex">
                  <XsTitle text={"Others(Specify) - 2:"} />
                  <EButton
                    variant={"save"}
                    onClick={() => showDialog("Others(Specify) :", "Inv_10_1")}
                    className="mt-1"
                  >
                    +
                  </EButton>
                  <Einput
                    type="text"
                    name="Inv_10_2"
                    className="text-end"
                    isHighlight
                    value={formData.Inv_10_2}
                    handleInputChange={handleInputChange}
                  />
                </div>

              </div>
              <div className="col-span-12 xl:col-span-4 shadow-2xl  rounded p-1">
                <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1 items-center ">
                  <div className="flex flex-col sm:flex-row justify-between">
                    <h1 className=" text-pretty font-medium uppercase">
                      COMPUTATION FOR FY : {yearvalue} - {parseInt(yearvalue) + 1}
                    </h1>
                  </div>
                </div>
                <div className="grid grid-cols-12 gap-1  rounded">
                  <div className="col-span-12">
                    <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex py-0.5 mt-5">
                      <XsTitle text={"1 Basic Salary"} />
                      <Einput
                        type="text"

                        // name="Inv_10_1"
                        // value={totals._01}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                      <Einput
                        type="text"
                        name="_01"
                        className="text-end"
                        value={totals._01}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                    </div>
                    <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex py-0.5">
                      <XsTitle text={"2 HRA RECEIVED"} />
                      <Einput
                        type="text"
                        name="_02"
                        className="text-end"
                        value={totals._02}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                      <Einput
                        type="text"
                        // name="Inv_10_2"
                        // value={formData.Inv_10_2}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                    </div>
                    <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex py-0.5">
                      <XsTitle text={`- Less :  Exempt`} />
                      <Einput
                        type="text"
                        className="text-end"
                        name="_04"
                        value={totals._04}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                      <Einput
                        type="text"
                        name="_04"
                        className="text-end"
                        value={(parseFloat(totals._02?.replace(/,/g, '')) - parseFloat(totals._04?.replace(/,/g, ''))).toFixed(2)}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                    </div>
                    <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex py-0.5">
                      <XsTitle text={"3 Conveyance allow."} />
                      <Einput
                        type="text"
                        name="_05"
                        className="text-end"
                        value={totals._05}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                      <Einput
                        type="text"
                        name=""
                        value={0.00}
                        className="text-end"
                        handleInputChange={handleInputChange}
                        disabled
                      />
                    </div>
                    <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex py-0.5">
                      <XsTitle text={"- Less :  Exempt"} />
                      <Einput
                        type="text"
                        name="_06"
                        className="text-end"
                        value={0.00}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                      <Einput
                        type="text"
                        name="_06"
                        className="text-end"
                        value={totals._05}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                    </div>
                    <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex py-0.5">
                      <XsTitle text={"4 .Other allowance"} />
                      <Einput
                        type="text"
                        // name="_07"
                        // value={totals._07}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                      <Einput
                        type="text"
                        name="_07"
                        className="text-end"
                        value={totals._07}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                    </div>

                    <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex py-0.5">
                      <XsTitle text={"5 .Bonus Exgratia"} />
                      <Einput
                        type="text"
                        // name="_09"
                        // value={totals._09}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                      <Einput
                        type="text"
                        name="_09"
                        className="text-end"
                        value={totals._09}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                    </div>
                    <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex py-0.5">
                      <XsTitle text={"6 Arrear Salary/Leave"} />
                      <Einput
                        type="text"
                        // name="Inv_10_1"
                        // value={formData.Inv_10_1}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                      <Einput
                        type="text"
                        name=""
                        className="text-end"
                        value={totals._08}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                    </div>
                    <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex py-0.5">
                      <XsTitle text={"7 Medical Reimburse."} />
                      <Einput
                        type="text"
                        // name="_13"
                        // value={totals._13}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                      <Einput
                        type="text"
                        className="text-end"
                        name="_13"
                        value={totals._13}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                    </div>
                    <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex py-0.5">
                      <XsTitle text={"8 .Standard Deduction"} />
                      <Einput
                        type="text"
                        name=""
                        // value={formData?.StandardDed}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                      <Einput
                        type="text"
                        name="_12"
                        className="text-end"
                        value={formData?.StandardDed}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-span-12 xl:col-span-4 shadow-2xl p-1">
                <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1 items-center ">
                  <div className="flex flex-col sm:flex-row justify-between">
                    <h1 className=" font-medium text-pretty  uppercase ">
                      COMPUTATION FOR FY : {yearvalue} - {parseInt(yearvalue) + 1}
                    </h1>
                  </div>
                </div>
                <div className="grid grid-cols-12 gap-1  rounded">
                  <div className="col-span-12 ">
                    <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2 flex text-start pb-0.5">
                      <XsTitle text={"Deduction U/S 80 C"} />
                      <Einput
                        type="text"
                        name="Ded_80C_1"
                        className="text-end"
                        value={formData.Ded_80C_1}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                      <Einput
                        type="text"
                        name="Inv_10_2"
                        // value={formData.Inv_10_2}
                        handleInputChange={handleInputChange}
                        disabled
                      />
                    </div>
                    <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2 flex text-start py-0.5">
                      <XsTitle text={"Deduction U/S 80 D"} />
                      <Einput
                        type="text"
                        name="Ded_80D_1"
                        className="text-end"
                        value={formData.Ded_80D_1}
                        disabled
                        handleInputChange={handleInputChange}
                      />
                      <Einput
                        type="number"
                        // name=""
                        // value={formData.}
                        disabled
                        handleInputChange={handleInputChange}
                      />
                    </div>
                    {/* <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2 flex text-start ">
                      <XsTitle text={"Deduction U/S -1"} />
                      
                      <Einput
                        type="text"
                        name="Ded_80G_Head"
                        className="text-end"
                        isHighlight
                        value={formData.Ded_80G_Head}
                        handleInputChange={handleInputChange}
                      />
                    </div> */}
                    <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex py-0.5">
                      <XsTitle text={"Deduction U/S"} />
                      <EButton
                        variant={"save"}
                        onClick={() => showDialog("Deduction U/S -1:", "Ded_80G_Head")}
                        className="mt-1"
                      >
                        +
                      </EButton>
                      <Einput
                        type="text"
                        name="Ded_80G_1"
                        className="text-end"
                        isHighlight
                        value={formData.Ded_80G_1}
                        handleInputChange={handleInputChange}
                      />
                      <Einput
                        type="text"
                        // name="Ded_80G_2"
                        // value={formData.Ded_80G_2}
                        disabled
                        handleInputChange={handleInputChange}
                      />
                    </div>
                    <div className="col-span-12 flex mt-1 rounded  bg-white  dark:bg-input border border-body-color justify-between">
                      <div className="px-2">
                        <XsTitle text={"Total Deduction"} />
                      </div>
                      <div className="px-4">
                        <XsTitle text={formData.Totl_Ded} />
                      </div>
                    </div>
                    <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex py-0.5">
                      <XsTitle text={"Net Income"} />
                      <Einput
                        type="text"
                        disabled
                        name="Net Net_Inc_1"
                        className="text-end"
                        value={formData.Net_Inc_1}
                        handleInputChange={handleInputChange}
                      />
                    </div>
                    <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex py-0.5">
                      <XsTitle text={"Net Income (Salaried/Non Salaried)"} />
                      <Einput
                        type="text"
                        disabled
                        className="text-end"
                        name="Net_Inc_2"
                        value={formData.Net_Inc_2}
                        handleInputChange={handleInputChange}
                      />
                    </div>
                    <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex py-0.5">
                      <XsTitle text={"Tax Payable"} />
                      <Einput
                        type="text"
                        className="text-end"
                        disabled
                        name="Tax_Payable"
                        value={formData.Tax_Payable}
                        handleInputChange={handleInputChange}
                      />
                    </div>
                    <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex py-0.5">
                      <XsTitle text={"Less : Rebate U/S 87A"} />
                      <Einput
                        type="text"
                        className="text-end"
                        name="Rebate_87A"
                        value={formData.Rebate_87A}
                        disabled
                        handleInputChange={handleInputChange}
                      />
                    </div>
                    <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex py-0.5">
                      <XsTitle text={"ADD : SURCHARGE"} />
                      <Einput
                        type="text"
                        className="text-end"
                        name="Surcharge"
                        disabled
                        value={formData.Surcharge}
                        handleInputChange={handleInputChange}
                      />
                    </div>
                    <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex pt-0.5">
                      <XsTitle text={"ADD : EDUCATION + HEALTH CESS 4 %"} />
                      <Einput
                        type="text"
                        className="text-end"
                        name="Edu_Cess"
                        disabled
                        value={formData.Edu_Cess}
                        handleInputChange={handleInputChange}
                      />
                    </div>
                  </div>
                </div>
              </div>

            </div>

            <div className="col-span-12 w-full ">
              <div className="grid grid-cols-12 gap-x-0.5  rounded shadow-2xl">
                <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex px-2 justify-between rounded bg-white  dark:bg-input border border-body-color">
                  <div className="px-2">
                    <XsTitle text={"Total : -"} />
                  </div>
                  <div className="px-6">
                    <XsTitle text={formData.Inv_11?.toFixed(2)} />
                  </div>
                </div>
                <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex px-2 rounded bg-white dark:bg-input border border-body-color justify-between">
                  <div className="px-2">
                    <XsTitle text={"Salary Income : -"} />
                  </div>
                  <div className="px-6">
                    <XsTitle text={formData.salaryincome} />
                  </div>
                </div>
                <div className="col-span-12 xl:col-span-4 md:col-span-6 md:gap-2 flex px-2 rounded bg-white  dark:bg-input border border-body-color justify-between">
                  <div className="px-2">
                    <XsTitle text={"Total Tax Payable : - "} />
                  </div>
                  <div className="px-6">
                    <XsTitle text={formData.Totl_Tax} />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-12 w-full">
              <div className="grid grid-cols-12 gap-1 rounded">
                <div className="col-span-12 xl:col-span-4  shadow-2xl">
                  <div className="grid grid-cols-12 gap-0  px-2">
                    <div className="col-span-12 xl:col-span-12 md:col-span-6 md:gap-x-2 flex text-start">
                      <XsTitle text={"Deduction U/S 80 D - Mediclaim"} />
                      <XsTitle text={"AGE"} />
                      <XsTitle text={"AMOUNT"} />
                    </div>
                    <div className="col-span-12 xl:col-span-12 md:col-span-6 md:gap-x-2 flex text-start">
                      <XsTitle text={"For Self"} />
                      <EButton
                        variant={"save"}
                        onClick={() => showDialog("Others(Specify) :", "Inv_12_1")}
                        className="mt-1"
                      >
                        +
                      </EButton>
                      <Einput
                        className="text-end"
                        type="text"
                        name="Inv_12_1"
                        isHighlight
                        value={formData.Inv_12_1}
                        handleInputChange={handleInputChange}
                      />
                      <Einput
                        type="text"
                        className="text-end"
                        name="Inv_12_2"
                        isHighlight
                        value={formData.Inv_12_2}
                        handleInputChange={handleInputChange}
                      />
                    </div>
                    <div className="col-span-12 xl:col-span-12 md:col-span-6 md:gap-x-2 flex text-start">
                      <XsTitle text={"For Parents"} />
                      <EButton
                        variant={"save"}
                        onClick={() => showDialog("Others(Specify) :", "Inv_13_1")}
                        className="mt-1"
                      >
                        +
                      </EButton>

                      <Einput
                        type="text"
                        name="Inv_13_1"
                        isHighlight
                        className="text-end"
                        value={formData.Inv_13_1}
                        handleInputChange={handleInputChange}
                      />
                      <Einput
                        type="text"
                        name="Inv_13_2"
                        className="text-end"
                        isHighlight
                        value={formData.Inv_13_2}
                        handleInputChange={handleInputChange}
                      />
                    </div>
                  </div>
                </div>
                <div className="col-span-12 xl:col-span-4 md:col-span-6 flex px-2 shadow-2xl">
                  <div className="grid grid-cols-12 gap-0  rounded">

                    <div className="col-span-12 xl:col-span-12 md:col-span-6 md:gap-2 flex text-start">
                      <div className="flex">
                        <XsTitle text={"9. Income From House"} />
                      </div>
                      <div className="flex gap-x-2">
                        <Einput
                          type="text"
                          className="text-end"
                          name="Inc_22"
                          isHighlight
                          value={formData.Inc_22}
                          handleInputChange={handleInputChange}
                        />
                        <Einput
                          type="text"
                          name="Inc_23"
                          className="text-end"
                          disabled
                          value={formData.Inc_23}
                          handleInputChange={handleInputChange}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 xl:col-span-12 md:col-span-6 md:gap-2 flex text-start">
                      <div className="flex gap-x-2">

                        <XsTitle text={"Interest Paid On"} />
                        <EButton
                          variant={"save"}
                          onClick={() => showDialog("Interest Paid On :", "Inc_24")}
                          className=""
                        >
                          +
                        </EButton>
                      </div>
                      <Einput
                        type="text"
                        name="Inc_24"
                        className="text-end"
                        isHighlight
                        value={formData.Inc_24}
                        handleInputChange={handleInputChange}
                      />
                      <Einput
                        type="text"
                        name="Inc_25"
                        className="text-end"
                        disabled
                        value={formData.Inc_25}
                        handleInputChange={handleInputChange}
                      />
                    </div>
                    <div className="col-span-12 xl:col-span-12 md:col-span-6 md:gap-2 flex text-start">
                      <div className="flex">
                        <XsTitle text={"10. Other Income Recd."} />
                      </div>
                      <div className="flex gap-x-2">
                        <Einput
                          type="text"
                          name="Inc_26"
                          className="text-end"
                          disabled
                          value={formData.Inc_26}
                          handleInputChange={handleInputChange}
                        />
                        <Einput
                          type="text"
                          name="Inc_27"
                          className="text-end"
                          isHighlight
                          value={formData.Inc_27}
                          handleInputChange={handleInputChange}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 flex mt-2 rounded  bg-white  dark:bg-input border border-body-color justify-between">
                      <div className="px-2">
                        <XsTitle text={"Total Gross Income"} />
                      </div>
                      <div className="px-4">
                        <XsTitle text={formData.totalgrossincome} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-span-12 xl:col-span-4 md:col-span-6  px-2 shadow-2xl">
                  <div className="grid grid-cols-12 gap-0  rounded">
                    <div className="col-span-12  flex text-start ">
                      <XsTitle text={"TDS DEDUCTED / ADVANCE TAX"} />
                      <Einput
                        type="text"
                        name="TDS_Deducation"
                        className="text-end"
                        disabled
                        value={formData.TDS_Deducation}
                        handleInputChange={handleInputChange}
                      />
                    </div>
                    <div className="col-span-12 flex mt-2 rounded  bg-white  dark:bg-input border border-body-color justify-between">
                      <div className="px-2">
                        <XsTitle text={"Balance Tax Payable"} />
                      </div>
                      <div className="px-4">
                        <XsTitle text={formData.Bal_Tax} />
                      </div>
                    </div>

                    <div className="col-span-12  flex text-start ">
                      <XsTitle text={"No. OF Month Remain In This FY"} />
                      <Einput
                        type="text"
                        name="FY_Mnth"
                        isHighlight
                        className="text-end"
                        value={formData.FY_Mnth}
                        handleInputChange={handleInputChange}
                      />
                    </div>
                    <div className="col-span-12  flex text-start ">
                      <XsTitle text={"Average Monthly Tds"} />
                      <Einput
                        type="text"
                        name="Avg_Tds"
                        disabled
                        className="text-end"
                        value={formData.Avg_Tds}
                        handleInputChange={handleInputChange}
                      />
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-8/12 items-start mt-10">
            <DialogHeader>
              <DialogTitle className="capitalize  flex justify-center ">
                <div className="mt-2 uppercase text-xl px-4">
                  {attachment}
                </div>
                <Button variant={"save"} className="px-4 mt-1" onClick={() => handleImagesave(attachmentvalue, AttachmentImages)}>
                  Save
                </Button>
              </DialogTitle>
              <hr className="bg-body-color" />
              <DialogDescription>
                <div className="grid grid-cols-12 pt-5 gap-2 p-6">
                  {[...Array(6)].map((_, index) => {
                    return (
                      <div key={index} className="col-span-4 md:col-span-4 sm:col-span-6">
                        <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow flex">
                          <label className="flex w-full h-32 sm:h-40 md:h-44 lg:h-56 xl:h-60 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                            {!AttachmentImages[index] ? (
                              <span className="text-gray-500 dark:text-gray-400">
                                <svg
                                  className="w-6 h-6 text-gray-800 dark:text-white"
                                  aria-hidden="true"
                                  xmlns="http://www.w3.org/2000/svg"
                                  fill="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M12 3c.3 0 .6.1.8.4l4 5a1 1 0 1 1-1.6 1.2L13 7v7a1 1 0 1 1-2 0V6.9L8.8 9.6a1 1 0 1 1-1.6-1.2l4-5c.2-.3.5-.4.8-.4ZM9 14v-1H5a2 2 0 0 0-2 2v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-4v1a3 3 0 1 1-6 0Zm8 2a1 1 0 1 0 0 2 1 1 0 1 0 0-2Z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                                <span className="ml-[-30px]">Upload Image</span>
                              </span>
                            ) : (
                              <Image
                                width={80}
                                height={80}
                                src={`https://erp.autovyn.com/backend/fetch?filePath=${AttachmentImages[index]}`}
                                alt={`Uploaded`}
                                className="w-full h-full object-fill rounded-lg"
                              />
                            )}
                            <input
                              type="file"
                              className="hidden"
                              accept="image/png, image/jpeg, image/jpg"
                              onChange={(event) => handleFileChange(event, index)}
                            />
                          </label>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
        <HashloaderComponent isLoading={isClicked} />

      </div>
    </div>
  );
}
