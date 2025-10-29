"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card1";
import axios from "axios";
import { useEffect, useState } from "react";
import { treeData } from "@/constant/modules";
import { OldtreeData } from "@/constant/Oldmodules";
import * as XLSX from "xlsx";
import { GrUserAdmin } from "react-icons/gr";

export default function App() {
  const user = useCurrentUser();
  const [table, setTable] = useState();
  const [employees, setEmployees] = useState([]);
  const getAllTitlesAndKeys = (data) => {
    let results = [];

    for (const node of data) {
      results.push({ title: node.title, key: node.key });

      if (node.children) {
        results = results.concat(getAllTitlesAndKeys(node.children));
      }
    }

    return results;
  };

  const fetchEmployees = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/users/getemployees`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response.data);

      // Set employees list (only extracting User_Name)
      if (Array.isArray(response.data)) {
        setEmployees(response.data.map((emp) => emp.User_Name));
      } else {
        setEmployees([]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Generate Excel Report
  // const handleReport = async () => {
  //   try {
  //     // Extract New and Old Rights
  //     const NewRights = getAllTitlesAndKeys(treeData);
  //     const OldRights = getAllTitlesAndKeys(OldtreeData);

  //     // Fetch employees and extract only User_Names
  //     const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/users/getemployees`, {}, {
  //       headers: { compcode: user?.Comp_Code, name: user?.name },
  //     });

  //     const userNames = result.data.map(emp => emp.User_Name); // Extract only User_Name

  //     // Define column headers (Title, Key, + Dynamic User Headers)
  //     const headers = ["Title", "Key", ...userNames];

  //     // Convert rights data to array format and keep Title & Key values as is
  //     const dataRows = NewRights.map(row => [row.title, row.key]);

  //     // Insert headers on top
  //     dataRows.unshift(headers);

  //     // Create Worksheet
  //     const ws = XLSX.utils.aoa_to_sheet(dataRows);

  //     // Create Workbook and Append Sheet
  //     const wb = XLSX.utils.book_new();
  //     XLSX.utils.book_append_sheet(wb, ws, "User Rights");

  //     // Generate and Download Excel File
  //     XLSX.writeFile(wb, "UserRightsReport.xlsx");

  //   } catch (error) {
  //     console.error("Error generating report:", error);
  //   }
  // };

  const handleReport = async () => {
    try {
      // Extract New and Old Rights
      const NewRights = getAllTitlesAndKeys(treeData);
      const OldRights = getAllTitlesAndKeys(OldtreeData);

      // Fetch employees and extract only User_Names
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/users/getemployees`,
        {},
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );

      const userNames = result.data.map((emp) => emp.User_Name); // Extract only User_Name

      // Fetch user rights data
      const userRightsResponse = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/users/getuserrights`,
        {},
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );

      const userRightsData = userRightsResponse.data.data;

      // Define column headers (Title, Key, + Dynamic User Headers)
      const headers = ["Title", "Key", ...userNames];

      // Convert rights data to array format and keep Title & Key values as is
      const dataRows = NewRights.map((row) => {
        const rowData = [row.title, row.key];

        // Check each employee's rights
        userNames.forEach((userName) => {
          // Find the user in the userRightsData
          const userRights = userRightsData.find(
            (user) => user.UserTbl.User_Name === userName
          );

          // Check if user has rights for this title/key combination
          if (userRights && userRights.userRights.rights.includes(row.key)) {
            rowData.push("yes");
          } else {
            rowData.push("");
          }
        });

        return rowData;
      });

      // Insert headers on top
      dataRows.unshift(headers);

      // Create Worksheet
      const ws = XLSX.utils.aoa_to_sheet(dataRows);

      // Create Workbook and Append Sheet
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "User Rights");

      // Generate and Download Excel File
      XLSX.writeFile(wb, "UserRightsReport.xlsx");
    } catch (error) {
      console.error("Error generating report:", error);
    }
  };
  return (
    <div className="grid grid-cols-12 p-2 rounded-md  gap-4">
      <div className="col-span-12 xl:col-span-4  dark:bg-opacity-10 dark:bg-primary shadow rounded-lg">
        <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GrUserAdmin
              size={28}
              className="text-gray-700 dark:text-white"
            />
            <MediumTitle text={"User Rights Reports"} />
          </div>
          <Button
            variant="print"
            className="flex items-center gap-2"
            onClick={() => window.history.back()}
          >Back
          </Button>
        </div>
        <Card>
          <CardContent>
            <div className="grid grid-cols-12 gap-2 my-2  p-2 items-center">
              <div className="col-span-12 flex justify-center">
                <Button
                  onClick={handleReport}
                  variant={"outline"}
                  className="w-full"
                >
                  Download
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
