"use client";

import { useFormData } from "./Context/FormDataContext";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import DataTable from "./_reactTable";
import { useState } from "react";

export default function AssetIssue() {
  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();
  const [filter, setFilter] = useState(formData?.Issue || []);
  const columns = [
    {
      Header: "Request Date", accessor: "Req_Date",
      Cell: ({ value }) => {
        if (!value) return ""; // Check for null or undefined value and return empty string

        const dateObj = new Date(value);

        if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;
        return formattedDate;
      },
    },
    { Header: "Issue To", accessor: "Employee" },
    {
      Header: "Issue Date", accessor: "issuedDate",
      Cell: ({ value }) => {
        if (!value) return ""; // Check for null or undefined value and return empty string

        const dateObj = new Date(value);

        if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;
        return formattedDate;
      },
    },
{ Header: "Issue Qty", accessor: "Asset_Issue_Qty", align: 'right' },
    { Header: "Location", accessor: "Branch" },
    { Header: "Reason", accessor: "Reason" },
    {
      Header: "Revoke Date",
      accessor: "RevokeDate",
      Cell: ({ value }) => {
        if (!value) return ""; // Check for null or undefined value and return empty string

        const dateObj = new Date(value);

        if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;
        return formattedDate;
      },
    },
    { Header: "Revoke Reason", accessor: "Revoke_Reason" },
  ];
  return (
    <div className="dark:bg-primary dark:bg-opacity-10 shadow mt-1">
      <DataTable
        columns={columns}
        data={filter}
        height="300px"
      />
    </div>

  );
}
