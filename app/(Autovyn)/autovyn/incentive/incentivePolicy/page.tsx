"use client";
import React, { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";
import CustomInputWithDatalist from "@/components/atoms/selectsearch";
import axios from "axios";
import Ainput from "@/components/atoms/Input";
import HashloaderComponent from "@/components/Templates/hashloader";
import { FaBoxOpen, FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";
import SmallTitle from "@/components/atoms/smallTitle";
import SelectSearch from "@/components/atoms/Select";
import BranchRightsSection from "@/components/Templates/branchrightssection";
import { onlybranch } from "@/action/branch";
const PolicyForm = ({ title, rows, onChange, headersShow }) => {
  const handleInputChange = (name, value) => {
    const [header, rowIndex] = name.split('-');

    onChange(prevState => {
      const newData = [...prevState];
      newData[rowIndex] = {
        ...newData[rowIndex],
        [header]: value,
      };
      return newData;
    });
  };


  return (
    <div className="p-1 mt-0 border rounded-md bg-gray-100">
      <h6 className="text-lg font-bold text-left px-3 mb-1 ">{title}</h6>
      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-2">Type</th>
            {headersShow.map((header, index) => (
              <th key={index} className="border border-gray-300 text-center">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              <td className="border text-center p-0 m-0">{row.type}</td>
              {row.Headers.map((header, colIndex) => (
                <td key={colIndex} className="border border-gray-300 p-0 text-center">
                  <Ainput
                    value={row[header]}
                    name={`${header}-${rowIndex}`}
                    handleInputChange={handleInputChange}
                    type="number"
                    className="-mt-2 rounded-none max-h-5"
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
const PolicyForm2 = ({ title, rows, onChange, headersShow }) => {

  // Handle input change in the table
  const handleInputChange = (name, value) => {
    const [key, rowIndex] = name.split('-');
    const updatedData = [...rows]; // Clone current data
    updatedData[rowIndex][key] = value; // Update the specific cell value
    onChange(updatedData); // Set updated data
  };

  return (
    <div className="p-1 mt-0 border rounded-md bg-gray-100">
      <p className="font-bold text-left px-3 mb-1 ">{title}</p>
      <table className="w-full border-collapse border border-gray-300">
        <thead >
          <tr className="bg-gray-200">
            {/* <th className="border border-gray-300 px-2">Type</th> */}
            {headersShow.map((header, index) => (
              <th key={index} className="border border-gray-300 text-center">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="text-center">
              {row.Headers.map((header, headerIndex) => (
                <td key={headerIndex} className="border border-gray-300">
                  <Ainput
                    value={row[header]}
                    name={`${header}-${rowIndex}`}
                    handleInputChange={handleInputChange}
                    type="number"
                    className="-mt-2 rounded-none max-h-5"
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {/* <pre className="mt-4 bg-gray-100 p-2 rounded">{JSON.stringify(rows, null, 2)}</pre> */}
    </div>
  );
};
const PolicyPage = () => {
  const [isloading, setisloading] = useState(false);
  const [retailData, setRetailData] = useState([
    { type: "RM", Headers: ["sale_dse_nos", "sale_dse_1", "sale_dse_2", "sale_dse_3", "sale_dse_4", "sale_dse_5", "sale_dse_6", "sale_dse_7", "sale_dse_8", "sale_dse_9", "sale_dse_10", "sale_dse_11"] },
    { type: "SRM", Headers: ["sale_tl_nos", "sale_tl_1", "sale_tl_2", "sale_tl_3", "sale_tl_4", "sale_tl_5", "sale_tl_6", "sale_tl_7", "sale_tl_8", "sale_tl_9", "sale_tl_10", "sale_tl_11"] },
  ]);
  const [rtoData, setRtoData] = useState([
    { type: "RM", Headers: ["rto_dse_nos", "RTO_dse_Penetration", "rto_dse_1", "rto_dse_2", "rto_dse_3", "rto_dse_4", "rto_dse_5", "rto_dse_6", "rto_dse_7", "rto_dse_8", "rto_dse_9", "rto_dse_10", "rto_dse_11",] },
    { type: "SRM", Headers: ["rto_tl_nos", "RTO_tl_Penetration", "rto_tl_1", "rto_tl_2", "rto_tl_3", "rto_tl_4", "rto_tl_5", "rto_tl_6", "rto_tl_7", "rto_tl_8", "rto_tl_9", "rto_tl_10", "rto_tl_11",] },
  ]);
  const [Mi, setMi] = useState([
    { type: "RM", Headers: ["MI_dse_nos", "MI_dse_Penetration", "MI_dse_1", "MI_dse_2", "MI_dse_3", "MI_dse_4", "MI_dse_5", "MI_dse_6", "MI_dse_7", "MI_dse_8", "MI_dse_9", "MI_dse_10", "MI_dse_11",] },
    { type: "SRM", Headers: ["MI_tl_nos", "MI_tl_Penetration", "MI_tl_1", "MI_tl_2", "MI_tl_3", "MI_tl_4", "MI_tl_5", "MI_tl_6", "MI_tl_7", "MI_tl_8", "MI_tl_9", "MI_tl_10", "MI_tl_11",] },
  ]);
  const [Mcp, setMcp] = useState([
    { type: "RM", Headers: ["MCP_dse_nos", "MCP_tl_Penetration", "MCP_dse_1", "MCP_dse_2", "MCP_dse_3", "MCP_dse_4", "MCP_dse_5", "MCP_dse_6", "MCP_dse_7", "MCP_dse_8", "MCP_dse_9", "MCP_dse_10", "MCP_dse_11"] },
    { type: "SRM", Headers: ["MCP_tl_nos", "MCP_dse_Penetration", "MCP_tl_1", "MCP_tl_2", "MCP_tl_3", "MCP_tl_4", "MCP_tl_5", "MCP_tl_6", "MCP_tl_7", "MCP_tl_8", "MCP_tl_9", "MCP_tl_10", "MCP_tl_11"] },
  ]);
  const [Msr, setMsr] = useState([
    { type: "RM", Headers: ["MSR_dse_nos", "MSR_dse_Penetration", "MSR_dse_1", "MSR_dse_2", "MSR_dse_3", "MSR_dse_4", "MSR_dse_5", "MSR_dse_6", "MSR_dse_7", "MSR_dse_8", "MSR_dse_9", "MSR_dse_10", "MSR_dse_11",] },
    { type: "SRM", Headers: ["MSR_tl_nos", "MSR_tl_Penetration", "MSR_tl_1", "MSR_tl_2", "MSR_tl_3", "MSR_tl_4", "MSR_tl_5", "MSR_tl_6", "MSR_tl_7", "MSR_tl_8", "MSR_tl_9", "MSR_tl_10", "MSR_tl_11",] },
  ]);
  const [Ew, setEw] = useState([
    { type: "RM", Headers: ["ew_dse_nos", "EW_dse_Penetration", "ew_dse_1", "ew_dse_2", "ew_dse_3", "ew_dse_4", "ew_dse_5", "ew_dse_6", "ew_dse_7", "ew_dse_8", "ew_dse_9", "ew_dse_10", "ew_dse_11",] },
    { type: "SRM", Headers: ["ew_tl_nos", "EW_tl_Penetration", "ew_tl_1", "ew_tl_2", "ew_tl_3", "ew_tl_4", "ew_tl_5", "ew_tl_6", "ew_tl_7", "ew_tl_8", "ew_tl_9", "ew_tl_10", "ew_tl_11",] },
  ]);
  const [Complaint, setComplaint] = useState([
    { type: "RM", Headers: ["Cmpl_dse_nos", "Cmpl_dse_Penetration", "Cmpl_dse_1", "Cmpl_dse_2", "Cmpl_dse_3", "Cmpl_dse_4", "Cmpl_dse_5", "Cmpl_dse_6", "Cmpl_dse_7", "Cmpl_dse_8", "Cmpl_dse_9", "Cmpl_dse_10", "Cmpl_dse_11",] },
    { type: "SRM", Headers: ["Cmpl_tl_nos", "Cmpl_tl_Penetration", "Cmpl_tl_1", "Cmpl_tl_2", "Cmpl_tl_3", "Cmpl_tl_4", "Cmpl_tl_5", "Cmpl_tl_6", "Cmpl_tl_7", "Cmpl_tl_8", "Cmpl_tl_9", "Cmpl_tl_10", "Cmpl_tl_11",] },
  ]);
  const [NfSale, setNfSale] = useState([
    { type: "RM", Headers: ["NF_sale_dse_1", "NF_sale_dse_2", "NF_sale_dse_3", "NF_sale_dse_4", "NF_sale_dse_5", "NF_sale_dse_6", "NF_sale_dse_7", "NF_sale_dse_8", "NF_sale_dse_9", "NF_sale_dse_10", "NF_sale_dse_11",] },
    { type: "SRM", Headers: ["NF_sale_tl_1", "NF_sale_tl_2", "NF_sale_tl_3", "NF_sale_tl_4", "NF_sale_tl_5", "NF_sale_tl_6", "NF_sale_tl_7", "NF_sale_tl_8", "NF_sale_tl_9", "NF_sale_tl_10", "NF_sale_tl_11",] },
  ]);
  const [TVDSE, setTVDSE] = useState([
    { TV_Pen_dse_1: "", TV_MV_dse_1: "", TV_IncAmt_dse_1: "", Headers: ["TV_Pen_dse_1", "TV_MV_dse_1", "TV_IncAmt_dse_1"] },
    { TV_Pen_dse_2: "", TV_MV_dse_2: "", TV_IncAmt_dse_2: "", Headers: ["TV_Pen_dse_2", "TV_MV_dse_2", "TV_IncAmt_dse_2"] },
    { TV_Pen_dse_3: "", TV_MV_dse_3: "", TV_IncAmt_dse_3: "", Headers: ["TV_Pen_dse_3", "TV_MV_dse_3", "TV_IncAmt_dse_3"] },
    { TV_Pen_dse_4: "", TV_MV_dse_4: "", TV_IncAmt_dse_4: "", Headers: ["TV_Pen_dse_4", "TV_MV_dse_4", "TV_IncAmt_dse_4"] },
    { TV_Pen_dse_5: "", TV_MV_dse_5: "", TV_IncAmt_dse_5: "", Headers: ["TV_Pen_dse_5", "TV_MV_dse_5", "TV_IncAmt_dse_5"] },
  ]);
  const [NonTVDSE, setNonTVDSE] = useState([
    { NTV_Pen_dse_1: "", NTV_MV_dse_1: "", NTV_IncAmt_dse_1: "", Headers: ["NTV_Pen_dse_1", "NTV_MV_dse_1", "NTV_IncAmt_dse_1"] },
    { NTV_Pen_dse_2: "", NTV_MV_dse_2: "", NTV_IncAmt_dse_2: "", Headers: ["NTV_Pen_dse_2", "NTV_MV_dse_2", "NTV_IncAmt_dse_2"] },
    { NTV_Pen_dse_3: "", NTV_MV_dse_3: "", NTV_IncAmt_dse_3: "", Headers: ["NTV_Pen_dse_3", "NTV_MV_dse_3", "NTV_IncAmt_dse_3"] },
    { NTV_Pen_dse_4: "", NTV_MV_dse_4: "", NTV_IncAmt_dse_4: "", Headers: ["NTV_Pen_dse_4", "NTV_MV_dse_4", "NTV_IncAmt_dse_4"] },
    { NTV_Pen_dse_5: "", NTV_MV_dse_5: "", NTV_IncAmt_dse_5: "", Headers: ["NTV_Pen_dse_5", "NTV_MV_dse_5", "NTV_IncAmt_dse_5"] },
  ]);
  const [TVTL, setTVTL] = useState([
    { TV_Pen_TL_1: "", TV_MV_TL_1: "", TV_IncAmt_TL_1: "", Headers: ["TV_Pen_TL_1", "TV_MV_TL_1", "TV_IncAmt_TL_1"] },
    { TV_Pen_TL_2: "", TV_MV_TL_2: "", TV_IncAmt_TL_2: "", Headers: ["TV_Pen_TL_2", "TV_MV_TL_2", "TV_IncAmt_TL_2"] },
    { TV_Pen_TL_3: "", TV_MV_TL_3: "", TV_IncAmt_TL_3: "", Headers: ["TV_Pen_TL_3", "TV_MV_TL_3", "TV_IncAmt_TL_3"] },
    { TV_Pen_TL_4: "", TV_MV_TL_4: "", TV_IncAmt_TL_4: "", Headers: ["TV_Pen_TL_4", "TV_MV_TL_4", "TV_IncAmt_TL_4"] },
    { TV_Pen_TL_5: "", TV_MV_TL_5: "", TV_IncAmt_TL_5: "", Headers: ["TV_Pen_TL_5", "TV_MV_TL_5", "TV_IncAmt_TL_5"] },
  ]);
  const [NonTVTL, setNnTVTL] = useState([
    { NTV_Pen_TL_1: "", NTV_MV_TL_1: "", NTV_IncAmt_TL_1: "", Headers: ["NTV_Pen_TL_1", "NTV_MV_TL_1", "NTV_IncAmt_TL_1"] },
    { NTV_Pen_TL_2: "", NTV_MV_TL_2: "", NTV_IncAmt_TL_2: "", Headers: ["NTV_Pen_TL_2", "NTV_MV_TL_2", "NTV_IncAmt_TL_2"] },
    { NTV_Pen_TL_3: "", NTV_MV_TL_3: "", NTV_IncAmt_TL_3: "", Headers: ["NTV_Pen_TL_3", "NTV_MV_TL_3", "NTV_IncAmt_TL_3"] },
    { NTV_Pen_TL_4: "", NTV_MV_TL_4: "", NTV_IncAmt_TL_4: "", Headers: ["NTV_Pen_TL_4", "NTV_MV_TL_4", "NTV_IncAmt_TL_4"] },
    { NTV_Pen_TL_5: "", NTV_MV_TL_5: "", NTV_IncAmt_TL_5: "", Headers: ["NTV_Pen_TL_5", "NTV_MV_TL_5", "NTV_IncAmt_TL_5"] },
  ]);
  const [TvDsePenulty, setTvDsePenulty] = useState([
    { GP_DSE_1: "", LP_DSE_1: "", PENULTY_DSE_1: "", Headers: ["GP_DSE_1", "LP_DSE_1", "PENULTY_DSE_1"] },
    { GP_DSE_2: "", LP_DSE_2: "", PENULTY_DSE_2: "", Headers: ["GP_DSE_2", "LP_DSE_2", "PENULTY_DSE_2"] },
    { GP_DSE_3: "", LP_DSE_3: "", PENULTY_DSE_3: "", Headers: ["GP_DSE_3", "LP_DSE_3", "PENULTY_DSE_3"] },
    { GP_DSE_4: "", LP_DSE_4: "", PENULTY_DSE_4: "", Headers: ["GP_DSE_4", "LP_DSE_4", "PENULTY_DSE_4"] },
    { GP_DSE_5: "", LP_DSE_5: "", PENULTY_DSE_5: "", Headers: ["GP_DSE_5", "LP_DSE_5", "PENULTY_DSE_5"] },
  ]);
  const [TvTlPenulty, setTvTlPenulty] = useState([
    { GP_TL_1: "", LP_TL_1: "", PENULTY_TL_1: "", Headers: ["GP_TL_1", "LP_TL_1", "PENULTY_TL_1"] },
    { GP_TL_2: "", LP_TL_2: "", PENULTY_TL_2: "", Headers: ["GP_TL_2", "LP_TL_2", "PENULTY_TL_2"] },
    { GP_TL_3: "", LP_TL_3: "", PENULTY_TL_3: "", Headers: ["GP_TL_3", "LP_TL_3", "PENULTY_TL_3"] },
    { GP_TL_4: "", LP_TL_4: "", PENULTY_TL_4: "", Headers: ["GP_TL_4", "LP_TL_4", "PENULTY_TL_4"] },
    { GP_TL_5: "", LP_TL_5: "", PENULTY_TL_5: "", Headers: ["GP_TL_5", "LP_TL_5", "PENULTY_TL_5"] },
  ]);
  const [selectedBranches, setSelectedBranches] = useState([]);
  const handleCheckboxChange = (Code) => {
    const updatedSelection = selectedBranches.includes(Code)
      ? selectedBranches.filter((code) => code !== Code)
      : [...selectedBranches, Code];
    setSelectedBranches(updatedSelection);
  };
  const handleSelectAllChange = () => {
    const allGodwCodes = branches.map((branch) => branch.Code);
    setSelectedBranches(
      selectedBranches.length === allGodwCodes.length ? [] : allGodwCodes
    );
  };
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
  const [branches, setBranches] = useState([]);
  const user = useCurrentUser();

  useEffect(() => {
    fetchbranch();
  }, []); // Empty dependency array ensures this effect runs only once after the initial render

  const fetchbranch = async () => {
    if (branches.length > 0) return;
    try {
      setisloading(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/incentive/Models`,
        {
          mnth: dates.MONTH,
          yr: dates.YEAR,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setBranches(response.data.data.Model);
    } catch (err) {
      console.log(err);
    } finally {
      setisloading(false);
    }
  };
  const populateArraysFromObject = (dataObj, stateArrays) => {
    const updatedStates = {};

    // Iterate through each state array and populate data
    for (const [stateName, stateArray] of Object.entries(stateArrays)) {
      updatedStates[stateName] = stateArray.map((item) => {
        const { type, Headers } = item;
        const newItem = { type, Headers: Headers };

        // Populate the newItem based on Headers
        Headers?.forEach((header) => {
          newItem[header] = dataObj[header]?.toString(); // Default to an empty string if not found
        });

        return newItem;
      });
    }

    return updatedStates;
  };

  const Import = async () => {

    try {
      setisloading(true);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/incentive/Import`,
        {
          mnth: dates.MONTH,
          yr: dates?.YEAR,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      Inc_policy()
    } catch (err) {
      console.log(err);
    } finally {
      setisloading(false);
    }
  };
  const Inc_policy = async () => {

    try {
      setisloading(true);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/incentive/IncPolicy`,
        {
          mnth: dates.MONTH,
          yr: dates?.YEAR,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      const updatedStates = populateArraysFromObject(response.data.data ? response.data.data : {}, {
        retailData,
        rtoData,
        Mi,
        Mcp,
        Msr,
        Ew,
        Complaint,
        NfSale,
        TVDSE,
        NonTVDSE,
        TVTL,
        NonTVTL,
        TvDsePenulty,
        TvTlPenulty,
      });

      // Update the state using setState functions
      console.log(updatedStates);
      // return;
      setRetailData(updatedStates.retailData);
      setRtoData(updatedStates.rtoData);
      setMi(updatedStates.Mi);
      setMcp(updatedStates.Mcp);
      setMsr(updatedStates.Msr);
      setEw(updatedStates.Ew);
      setComplaint(updatedStates.Complaint);
      setNfSale(updatedStates.NfSale);
      setTVDSE(updatedStates.TVDSE);
      setNonTVDSE(updatedStates.NonTVDSE);
      setTVTL(updatedStates.TVTL);
      setNnTVTL(updatedStates.NonTVTL);
      setTvDsePenulty(updatedStates.TvDsePenulty);
      setTvTlPenulty(updatedStates.TvTlPenulty);
      const parsedSelectedPerv = response.data.data?.FOCUS_MODEL?.split(",").map(Number);
      setSelectedBranches(parsedSelectedPerv || []);
      setDataMOnth(response.data.data?.Mnth)
    } catch (err) {
      console.log(err);
    } finally {
      setisloading(false);
    }
  };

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
  const mergeObjects = (arrayOfObjects) => {
    return arrayOfObjects.reduce((merged, currentObj) => {
      return { ...merged, ...currentObj };
    }, {});
  };


  const saveData = async () => {

    const result = {
      ...mergeObjects(retailData),
      ...mergeObjects(rtoData),
      ...mergeObjects(Mi),
      ...mergeObjects(Mcp),
      ...mergeObjects(Msr),
      ...mergeObjects(Ew),
      ...mergeObjects(Complaint),
      ...mergeObjects(NfSale),
      ...mergeObjects(TVDSE),
      ...mergeObjects(NonTVDSE),
      ...mergeObjects(TVTL),
      ...mergeObjects(NonTVTL),
      ...mergeObjects(TvDsePenulty),
      ...mergeObjects(TvTlPenulty),
      FOCUS_MODEL: selectedBranches.join(","),
      Mnth: dates.MONTH,
      Yr: dates.YEAR,
      INC_TYPE: 1,
      MOD_DATE: new Date().toISOString().slice(0, 10),
      Mod_USER: user?.id
    }

    console.log("Retail Data:", result);
    try {
      setisloading(true);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/incentive/savepolicy`,
        result,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching data:", error);
      return null;
    } finally {
      setisloading(false);
    }
  };


  const [dates, setDates] = useState({
    MONTH: new Date().getMonth() + 1,
    YEAR: new Date().getFullYear().toString(),
    region: null,
    location: null,
    department: null,
  });
  const [DataMOnth, setDataMOnth] = useState(dates?.MONTH);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  useEffect(() => {
    Inc_policy()
  }, [dates])
  return (
    <div className="grid grid-cols-12 gap-2 w-full">
      <div className="col-span-12 gap-2 shadow-lg rounded-xl">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            {" "}
            <div className="flex">
              <FaBoxOpen size={34} className="mt-1" title="Payroll" />
              <MediumTitle text="Incentive Policy" />
            </div>
            <Button variant={"print"} onClick={()=>history.back()}>
            Back
          </Button>
          </div>
        </div>
        <div className="p-2 mb-2">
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
              <Button variant={dates?.MONTH == DataMOnth ? "save" : "print"} onClick={Inc_policy}>
                Show
              </Button>

              <div className="flex items-end">
                <Button variant={"save"} disabled={DataMOnth ? true : false} onClick={Import}>
                  Import
                </Button>
              </div>
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12 ">

            </div>
          </div>
        </div>
        <div className="p-8 space-y-2 bg-white dark:bg-dark rounded mt-2">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Incentive Policies {monthsArray.find((item) => { return item?.value == DataMOnth })?.label}{" - "} {yearoptions.find((item) => { return item?.value == dates?.YEAR })?.label}</h1>
            <Button
              onClick={saveData}
              variant={"save"}
              className=""
            >
              Save
            </Button>
          </div>
          <PolicyForm
            title="Incentive Policy - Retail"
            headersShow={["Min Nos", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11+"]}
            rows={retailData}
            onChange={setRetailData}
          />
          <PolicyForm
            title="Incentive Policy - Non Focus Retail"
            headersShow={["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11+"]}
            rows={NfSale}
            onChange={setNfSale}
          />
          <PolicyForm
            title="Incentive Policy - RTO"
            headersShow={["Min Nos", "Penetration", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11+"]}
            rows={rtoData}
            onChange={setRtoData}
          />
          <PolicyForm
            title="Incentive Policy - MI"
            headersShow={["Min Nos", "Penetration", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11+"]}
            rows={Mi}
            onChange={setMi}
          />
          <PolicyForm
            title="Incentive Policy - Mcp"
            headersShow={["Min Nos", "Penetration", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11+"]}
            rows={Mcp}
            onChange={setMcp}
          />
          <PolicyForm
            title="Incentive Policy - Msr"
            headersShow={["Min Nos", "Penetration", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11+"]}
            rows={Msr}
            onChange={setMsr}
          />
          <PolicyForm
            title="Incentive Policy - EW"
            headersShow={["Min Nos", "Penetration", "10%", "20%", "30%", "40%", "50%", "60%", "70%", "80%", "90%", "100%", "> 100%"]}
            rows={Ew}
            onChange={setEw}
          />
          <PolicyForm
            title="Incentive Policy - Customer Complaint"
            headersShow={["Min Nos", "Penetration", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "> 10"]}
            rows={Complaint}
            onChange={setComplaint}
          />
          <div className="grid grid-cols-12 gap-2">
            <div className="col-span-4">
              <div className=" bg-blueGray-50 lg:col-span-4 col-span-12 px-1 py-2">
                <BranchRightsSection
                  data={branches}
                  selected={selectedBranches}
                  handleCheckbox={handleCheckboxChange}
                  SelectAllChange={handleSelectAllChange}
                  Title={"Focus Models"}
                />
              </div>
            </div>
            <div className="lg:col-span-8 col-span-12">

              <div className="grid grid-cols-12 gap-2">
                <div className="lg:col-span-4 col-span-12">
                  <PolicyForm2
                    title="DSE - True Value Vehicle Exchange Incentive"
                    headersShow={["Penetration", "Min Veh.", "Incentive Amt (Per Car)"]}
                    rows={TVDSE}
                    onChange={setTVDSE}
                  />
                </div>
                <div className="lg:col-span-4 col-span-12">
                  <PolicyForm2
                    title="TL - True Value Vehicle Exchange Incentive"
                    headersShow={["Penetration", "Min Veh.", "Incentive Amt (Per Car)"]}
                    rows={TVTL}
                    onChange={setTVTL}
                  />

                </div>
                <div className="lg:col-span-4 col-span-12">
                  <PolicyForm2
                    title="Penetration % (Dse Exchange penulty)"
                    headersShow={["Penetration", "Min Veh.", "Incentive Amt (Per Car)"]}
                    rows={TvDsePenulty}
                    onChange={setTvDsePenulty}
                  />
                </div>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <div className="lg:col-span-4 col-span-12">
                  <PolicyForm2
                    title="DSE - Non TV Vehicle Exchange Incentive"
                    headersShow={["Penetration", "Min Veh.", "Incentive Amt (Per Car)"]}
                    rows={NonTVDSE}
                    onChange={setNonTVDSE}
                  />
                </div>
                <div className="lg:col-span-4 col-span-12">
                  <PolicyForm2
                    title="TL - Non TV Vehicle Exchange Incentive"
                    headersShow={["Penetration", "Min Veh.", "Incentive Amt (Per Car)"]}
                    rows={NonTVTL}
                    onChange={setNnTVTL}
                  />

                </div>
                <div className="lg:col-span-4 col-span-12">
                  <PolicyForm2
                    title="Penetration % (Dse Exchange penulty)"
                    headersShow={["Penetration", "Min Veh.", "Incentive Amt (Per Car)"]}
                    rows={TvTlPenulty}
                    onChange={setTvTlPenulty}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <HashloaderComponent isLoading={isloading} />
    </div>

  );
};

export default PolicyPage;
