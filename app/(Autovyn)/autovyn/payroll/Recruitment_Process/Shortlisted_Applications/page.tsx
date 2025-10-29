"use client";
import React, { MouseEventHandler, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useFormData } from "../Context/FormDataContext";
import HashloaderComponent from "@/components/Templates/hashloader";
import DataTable from "@/components/Templates/interviewtable2";
import SelectSearch from "@/components/atoms/Select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Link from "next/link";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";
import FileViewer from "@/components/atoms/FileviewerBank";

export default function shortlistapplication() {
  const handleTabClick: MouseEventHandler<HTMLButtonElement> = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    const tabNumber = parseInt(event.currentTarget.dataset.tabNumber || "1");
    setActiveTab(tabNumber);
  };
  const router = useRouter();

  const formatDate = (dateString: any) => {
    if (!dateString) return "";
  
    const date = new Date(dateString);
  
    const day = String(date.getDate()).padStart(2, "0");
    const month = date.toLocaleString("en-US", { month: "short" }); // 👉 Sep, Oct, etc.
    const year = date.getFullYear();
  
    return `${day} ${month} ${year}`;
  };

  const religionMapping = {
    "1": "Hindu",
    "2": "Muslim",
    "3": "Sikh",
    "4": "Christian",
    "5": "Jain",
    "6": "Buddhist",
    "7": "Persians",
  };
  const FilterData = [
    { value: "99", label: "Rejected From Resume Bank" },
    { value: "2", label: "All Shortlisted Entries" },
    { value: "3", label: "Interview in Processing" },
    { value: "100", label: "All Interview Done" },
    { value: "101", label: "Finally Selected By Hr" },
    { value: "102", label: "Finally Rejected By Hr" },
    { value: "103", label: "Created Employee master" },
    { value: "104", label: "Employee Removed from  employee Master" },
  ];

  const columns = [
    { Header: "SR", accessor: "TRAN_ID", align: "center" },
    {
      Header: "Status",
      accessor: "INT_STATUS",
      Cell: ({ row }) => (
        <div
          className={`border-2 p-1 ${
            row.original.INT_STATUS == "2"
              ? " border-yellow"
              : row.original.INT_STATUS == "3"
              ? "border-yellow"
              : row.original.INT_STATUS == "100"
              ? "border-yellow"
              : row.original.INT_STATUS == "101"
              ? "border-green"
              : row.original.INT_STATUS == "102"
              ? "border-exit"
              : row.original.INT_STATUS == "104"
              ? "border-4  border-exit"
              : row.original.INT_STATUS == "103"
              ? "border-4 border-green"
              : "border-exit"
          }`}
        >
          {row.original.INT_STATUS == "2"
            ? "Shortlisted"
            : row.original.INT_STATUS == "3"
            ? "Interview in Processing"
            : row.original.INT_STATUS == "100"
            ? "All Interview Done"
            : row.original.INT_STATUS == "101"
            ? "Finally Selected By Hr"
            : row.original.INT_STATUS == "102"
            ? "Finally Rejected By Hr"
            : row.original.INT_STATUS == "103"
            ? " Employee master Created"
            : row.original.INT_STATUS == "104"
            ? "Removed From employee Master"
            : "Rejected From Resume Bank"}
        </div>
      ),
    },
    {
      Header: "zoom",
      accessor: "zoom",
      align: "center",
      Cell: ({ row }) => (
        <Link
          href={{
            pathname:
              "/autovyn/payroll/Recruitment_Process/Shortlisted_Candidate",
            query: { flag: true }, // Pass the `false` value in the query parameter
          }}
        >
          <Button
            variant={"outline"}
            onClick={() => gotoezoom(row.original)}
            className="h-6  w-16"
          >
            zoom
          </Button>
        </Link>
      ),
    },
    {
      Header: "ApplicationDate",
      accessor: "APPLICATION_DATE1",
      align: "center",
      Cell: ({ value }) => (value ? formatDate(value) : ""),
    },
    { Header: "Name", accessor: "NAME" },
    { Header: "Email", accessor: "EMAIL" },
    { Header: "MobileNo", accessor: "MOB_NO" },
    { Header: "Address", accessor: "ADDRESS" },
    { Header: "Designation", accessor: "DESIGNATION" },
    { Header: "Location", accessor: "LOC_CODE1" },
    {
      Header: "Resume",
      accessor: "IMAGES",
      align: "left",
      Cell: ({ row }) => {
        const images = row.original.IMAGES;
        if (!images || images.length === 0) {
          return "No resume";
        }

        // Pick the NCR document with SRNO = 2
        const resumeFile = images.find(img => img.SRNO == 2 && img.Doc_Type == "NCR") || null;

        if (!resumeFile?.path) {
          return "No resume";
        }

        const resumeUrl = `${process.env.NEXT_PUBLIC_imagepath}${resumeFile.path}`;

        return (
          <div onClick={(e) => e.stopPropagation()}>
            <FileViewer fileLink={resumeUrl} />
          </div>
        );
      },
    },
    { Header: "interviewer 1st", accessor: "employeename1" },
    { Header: "Remark 1", accessor: "INTR1REMARK" },
    { Header: "interviewer 2nd", accessor: "employeename2" },
    { Header: "Remark 2", accessor: "INTR2REMARK" },
    { Header: "interviewer 3rd", accessor: "employeename3" },
    { Header: "Remark 3", accessor: "INTR3REMARK" },
    { Header: "interviewer 4th", accessor: "employeename4" },
    { Header: "Remark 4", accessor: "INTR4REMARK" },
  ];
  // const columns = [
  //     { Header: "SR", accessor: "TRAN_ID", align: "center" },
  //     {
  //         Header: "zoom",
  //         accessor: "zoom",
  //         align: "center",
  //         Cell: ({ row }) => (
  //             <Button variant={"outline"} onClick={() => gotoezoom(row.original)} className="h-7  w-12">zoom</Button>
  //         )
  //     },
  //     { Header: "ApplicationDate", accessor: "APPLICATION_DATE1" },
  //     { Header: "Name", accessor: "NAME" },
  //     { Header: "Gender", accessor: "GENDER" },
  //     { Header: "Dob", accessor: "DOB1" },
  //     { Header: "Email", accessor: "EMAIL" },
  //     { Header: "MobileNo", accessor: "MOB_NO" },
  //     { Header: "WhatsAppNo", accessor: "WHATSAPP_NO" },
  //     { Header: "Address", accessor: "ADDRESS" },
  //     // { Header: "Pincode", accessor: "PINCODE"},
  //     { Header: "State", accessor: "STATE1" },
  //     { Header: "City", accessor: "CITY1" },
  //     { Header: "Designation", accessor: "DESIGNATION" },
  //     { Header: "Location", accessor: "LOC_CODE1" },
  //     { Header: "HighestQualification", accessor: "HIGH_QUAL", align: "center", },
  //     { Header: "PassingPercentage", accessor: "PASSING_PER" },
  //     { Header: "YearsofExperience", accessor: "EXP_IN_YEAR" },
  //     { Header: "AadharNumber", accessor: "AADHAR_NO" },
  //     {
  //         Header: "CurrentCTC",
  //         accessor: "CURRENT_CTC",
  //         align: "right",
  //         Cell: ({ value }) => value ? value.toFixed(2) : '',
  //     },
  //     { Header: "FatherName", accessor: "FATHERS_NAME" },
  //     { Header: "MotherName", accessor: "MOTHERS_NAME" },
  //     { Header: "DateofMarriage", accessor: "DOM1" },
  //     {
  //         Header: "Religion",
  //         accessor: "RELIGION",
  //         align: "center",
  //         Cell: ({ value }) => {
  //           if (value) {
  //             return religionMapping[value.trim()] || "Unknown";
  //           }
  //           return "Unknown";
  //         },
  //       },
  //     // { Header: "Status", accessor: "INT_STATUS" },
  // ];
  const [isLoading, setIsLoading] = useState(false);
  const user = useCurrentUser();
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const [activeTab, setActiveTab] = useState<number>(1);
  const { formData1, setFormData1 } = useFormData();
  const [filterdrop, setFilterdrop] = useState("2");
  const [Filtertable, setFiltertable] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [rowData, setRowData] = useState({});

  const gotoezoom = (rowData: any) => {
    console.log(rowData, "rowdata");
    setFormData1(rowData);
    // router.push("/autovyn/payroll/interview/zoom");
  };

  useEffect(() => {
    setFormData1({});
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/shortlistedcandi`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response.data, "response shortlistedcandi");
      let data = response.data.data;
      setTabledata(data);

      //    const  filteredData = data.filter(item => item.INT_STATUS == filterdrop);
      //    const a = filteredData.sort((a, b) =>(b.TRAN_ID) -(a.TRAN_ID));
      //    setFiltertable(a)
      if (filterdrop == "2") {
        // If filterdrop is 2, show all entries without filtering
        const allData = data; // Create a copy of the original data
        const sortedData = allData.sort((a, b) => b.TRAN_ID - a.TRAN_ID);
        setFiltertable(sortedData);
      } else {
        const filteredData = data.filter(
          (item) => item.INT_STATUS === filterdrop
        );
        const sortedData = filteredData.sort((a, b) => b.TRAN_ID - a.TRAN_ID);
        setFiltertable(sortedData);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const handleInputChange = (name: any, value: any) => {
    setFilterdrop(value);
  };

  const Filtertabledatafun = () => {
    // Check if filterdrop is 2
    if (filterdrop == "2") {
      const allData = [...tabledata]; // Create a copy of the original data
      const sortedData = allData.sort((a, b) => b.TRAN_ID - a.TRAN_ID);
      setFiltertable(sortedData);
    } else {
      const filteredData = tabledata.filter(
        (item) => item.INT_STATUS == filterdrop
      );
      const sortedData = filteredData.sort((a, b) => b.TRAN_ID - a.TRAN_ID);
      setFiltertable(sortedData);
    }
  };
  useEffect(() => {
    Filtertabledatafun();
  }, [filterdrop]);

  const handleRowClick = (rowId, rowData: any) => {
    setFormData1(rowData);
  };

  const onRowDoubleClick = (rowId, rowData: any) => {
    // console.log(rowData,"rowdata")
    setFormData1(rowData);
    setRowData(rowData);
    if (
      rowData.INT_STATUS == "99" ||
      rowData.INT_STATUS == "102" ||
      rowData.INT_STATUS == "104"
    ) {
      setIsDialogOpen(true);
    } else {
      // console.log("route")
      router.push("/autovyn/payroll/Recruitment_Process/Interview_Scheduling");
    }
  };

  return (
    <div className="w-full ">
      <div className="grid grid-cols-12 dark:bg-primary dark:bg-opacity-10 shadow">
        <div className="col-span-12 ">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="md:flex sm:flex  items-center justify-between">
              <div className="md:text-xl sm:text-base md:flex text font-bold">
                <div className="flex">
                  <FaUsers size={34} className="mt-1" title="Payroll" />
                  <MediumTitle text="SHORTLISTED CANDIDATES" />
                </div>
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
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <SelectSearch
            options={FilterData}
            title={"filterData"}
            selectedValue={filterdrop}
            name={filterdrop}
            handleInputChange={handleInputChange}
          />
        </div>
        <div className="col-span-12 ">
          <div className="p-1">
            <DataTable
              height={"500px"}
              selectValue="TRAN_ID"
              onRowClick={handleRowClick}
              columns={columns}
              data={Filtertable}
              setSelectedRows={setsellectedrowdata}
              selectedRows={selectedrowdata}
              onlyOnecheck={true}
              onRowDoubleClick={onRowDoubleClick}
            />
          </div>
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-full dark:bg-primaryop bg-off  max-w-screen-md xs:h-auto  overflow-y-scroll">
          <DialogHeader>
            <DialogTitle className="mt-2 ml-3 flex ">
              {" "}
              <DialogTitle>{rowData?.NAME}'s Details</DialogTitle>
            </DialogTitle>
            <hr className="bg-body-color mx-2" />
            <DialogDescription>
              <div
                style={{ maxHeight: "500px", overflowY: "scroll" }}
                className="grid grid-cols-12  gap-2 p-4"
              >
                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold">SR. NO.</div>
                  <div className="">: {rowData.TRAN_ID || ""}</div>
                </div>
                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold">Name</div>
                  <div className="">: {rowData.NAME || ""}</div>
                </div>
                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold">Gender </div>
                  <div className="">: {rowData.GENDER || ""}</div>
                </div>
                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold">Dob</div>
                  <div className="">: {rowData.DOB || ""}</div>
                </div>
                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold">Email</div>
                  <div className="">: {rowData.EMAIL || ""}</div>
                </div>
                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold">MobileNo</div>
                  <div className="">: {rowData.MOB_NO || ""}</div>
                </div>
                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold">WhatsAppNo</div>
                  <div className="">: {rowData.WHATSAPP_NO || ""}</div>
                </div>
                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold">Address</div>
                  <div className="">: {rowData.ADDRESS || ""}</div>
                </div>

                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold">State</div>
                  <div className="">: {rowData.STATE1 || ""}</div>
                </div>
                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold">City</div>
                  <div className="">: {rowData.CITY1 || ""}</div>
                </div>
                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold">Designation</div>
                  <div className="">: {rowData.DESIGNATION || ""}</div>
                </div>
                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold">Location</div>
                  <div className="">: {rowData.LOC_CODE1 || ""}</div>
                </div>
                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold">Qualification</div>
                  <div className="">: {rowData.HIGH_QUAL || ""}</div>
                </div>
                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold"> Percentage</div>
                  <div className="">: {rowData.PASSING_PER || ""}</div>
                </div>
                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold"> Experience(yr) </div>
                  <div className="">: {rowData.EXP_IN_YEAR || ""}</div>
                </div>
                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold">Aadhar Number</div>
                  <div className="">: {rowData.AADHAR_NO || ""}</div>
                </div>
                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold">Current CTC</div>
                  <div className="">: {rowData.CURRENT_CTC || ""}</div>
                </div>
                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold">Father Name</div>
                  <div className="">: {rowData.FATHERS_NAME || ""}</div>
                </div>
                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold">Mother Name</div>
                  <div className="">: {rowData.MOTHERS_NAME || ""}</div>
                </div>

                <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
                  <div className="font-semibold">Religion</div>
                  <div className="">
                    : {religionMapping[rowData.RELIGION?.trim()] || "Unknown"}
                  </div>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}
