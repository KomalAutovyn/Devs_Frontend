"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import HashloaderComponent from "@/components/Templates/hashloader";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import SmallTitle from "@/components/atoms/smallTitle";
import DataTable from "@/components/Templates/reactTable";
import { FaUsers } from "react-icons/fa";
const XLSX = require("xlsx");

export default function InputTableForm() {
  const [isLoadingonpage, setisLoadingonpage] = useState(false);
  const [getcount, setGetcount] = useState(0);
  const fileRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [totalRowCount, setTotalRowCount] = useState(0);
  const [insertedRow, setInsertedRow] = useState(0);
  const [skippedRow, setSkippedRow] = useState(0);

  const [fileType, setFileType] = useState<"pdf" | "excel" | null>(null);
  const [erroredData, setErroredData] = useState([]);
  const [successDataExcel, setSuccessDataExcel] = useState([]);
  const [excelRowinserted, setExcelRowInserted] = useState(0);
  const [excelRowSkipped, setExcelRowSkipped] = useState(0);

  const [correctData, setCorrectData] = useState(0);
  const [wrongData, setWrongData] = useState(0);

  const [failedData, setFailedData] = useState([]);
  const [successData, setSuccessData] = useState([]);
  const [activeTable, setActiveTable] = useState<
    "errored" | "failed" | "success"
  >("errored");
  const [isLoading, setIsLoading] = useState(false);
  const [rowWise, setRowWise] = useState(true);

  const getRowCount = (file, callback) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const data = new Uint8Array(event.target.result);
      const workbook = XLSX.read(data, { type: "array" });

      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(sheet, { header: 1 });

      const rowCount = json.length > 4 ? json.length - 4 : 0;
      callback(rowCount);
    };

    reader.readAsArrayBuffer(file);
  };

  const user = useCurrentUser();
  const [rows, setRows] = useState([
    {
      name: "",
      mob_no: "",
      high_qualification: "",
      percentage: "",
      gender: "",
      experence: "",
      current_ctc: "",
      designation: "",
      email: "",
      dob: "",
      skills: "",
      resume: null,
    },
  ]);

  function showSideAlert(message: any, type: any) {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      customClass: {
        container: "side-alert-container",
      },
    });

    Toast.fire({
      icon: type,
      title: message,
    });
  }

  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const newRows = [...rows];

    if (name === "mob_no") {
      // Allow only digits
      const numericValue = value.replace(/\D/g, "").slice(0, 10);
      newRows[index][name] = numericValue;
    } else if (name === "percentage") {
      const numericValue = value.replace(/\D/g, "").slice(0, 3);
      newRows[index][name] = numericValue;
    } else {
      newRows[index][name] = value;
    }

    setRows(newRows);
  };

  const handleFileChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const updatedRows = [...rows];
      updatedRows[index].resume = file; // Attach file to the specific row
      setRows(updatedRows);
    }
  };

  const addRow = () => {
    setRows([
      ...rows,
      {
        name: "",
        mob_no: "",
        high_qualification: "",
        percentage: "",
        gender: "",
        experence: "",
        current_ctc: "",
        designation: "",
        email: "",
        dob: "",
        skills: "",
        resume: null,
      },
    ]);
  };

  const deleteRow = (index) => {
    setRows(rows.filter((_, i) => i !== index));
  };
  const isValidIndianMobile = (mobile: string): boolean => {
    return /^[6-9]\d{9}$/.test(mobile);
  };

  const isValidEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const isAtLeast18YearsOld = (dob: string): boolean => {
    if (!dob) return true; // Allow empty DOB
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    return age >= 18;
  };

  const handleSubmit = async () => {
    let errorMessages: string[] = [];

    rows.forEach((row, index) => {
      const missingFields: string[] = [];

      if (!row.name?.trim()) missingFields.push("name");

      if (!row.mob_no?.trim()) {
        missingFields.push("mob_no");
      } else if (!isValidIndianMobile(row.mob_no)) {
        errorMessages.push(
          `Row ${
            index + 1
          }: Enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.`
        );
      }

      if (!row.high_qualification?.trim())
        missingFields.push("high_qualification");
      if (!row.gender?.trim()) missingFields.push("gender");
      if (!row.experence?.trim()) missingFields.push("experence");
      if (!row.designation?.trim()) missingFields.push("designation");

      if (!row.email?.trim()) {
        missingFields.push("email");
      } else if (!isValidEmail(row.email)) {
        errorMessages.push(`Row ${index + 1}: Invalid email format`);
      }

      if (!row.dob?.trim()) {
        missingFields.push("dob");
      } else if (!isAtLeast18YearsOld(row.dob)) {
        errorMessages.push(
          `Row ${index + 1}: Candidate must be at least 18 years old`
        );
      }

      if (!row.skills?.trim()) missingFields.push("skills");
      if (!row.resume) missingFields.push("resume");

      if (missingFields.length > 0) {
        errorMessages.push(
          `Row ${index + 1}: Missing fields - ${missingFields.join(", ")}`
        );
      }
    });

    if (errorMessages.length > 0) {
      showSideAlert(
        `Please fill all mandatory fields:\n${errorMessages.join("\n")}`,
        "warning"
      );
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    try {
      setTotalRowCount(rows.length);
      const formData = new FormData();

      rows.forEach((row, index) => {
        formData.append(`rows[${index}][name]`, row.name);
        formData.append(`rows[${index}][mob_no]`, row.mob_no);
        formData.append(
          `rows[${index}][high_qualification]`,
          row.high_qualification
        );
        formData.append(`rows[${index}][percentage]`, row.percentage || "");
        formData.append(`rows[${index}][gender]`, row.gender);
        formData.append(`rows[${index}][experence]`, row.experence);
        formData.append(`rows[${index}][current_ctc]`, row.current_ctc || "");
        formData.append(`rows[${index}][designation]`, row.designation);
        formData.append(`rows[${index}][email]`, row.email);
        formData.append(`rows[${index}][dob]`, row.dob || "");
        formData.append(`rows[${index}][skills]`, row.skills);

        if (row.resume) {
          formData.append(`resume[${index}]`, row.resume);
        }
      });

      formData.append("Loc_Code", user?.branch);
      formData.append("user", user?.name);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/excelimportSep`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      setIsLoading(false);
      setInsertedRow(response.data.Inserted);
      setSkippedRow(response.data.Skipped);

      showSideAlert(
        `${response.data.Inserted} ${response.data.Message}`,
        "success"
      );
      setRows([
        {
          name: "",
          mob_no: "",
          high_qualification: "",
          percentage: "",
          gender: "",
          experence: "",
          current_ctc: "",
          designation: "",
          email: "",
          dob: "",
          skills: "",
          resume: null,
        },
      ]);

      // Reset file inputs
      fileRefs.current.forEach((input) => {
        if (input) input.value = "";
      });
    } catch (err) {
      setIsLoading(false);
      console.error(err);
      showSideAlert("Something went wrong. Please try again.", "error");
    }
  };

  const handleButtonClick = async () => {
    setRowWise(false);
    try {
      if (!excelfile || (Array.isArray(excelfile) && excelfile.length === 0)) {
        showSideAlert("Please upload a file", "warning");
        return;
      }

      setisLoadingonpage(true);

      const formData = new FormData();
      let value = 0;

      // If array -> assume PDFs only
      if (Array.isArray(excelfile)) {
        const allArePDFs = excelfile.every((file) => {
          const ext = file.name.toLowerCase().split(".").pop();
          return ext === "pdf";
        });

        if (!allArePDFs) {
          showSideAlert(
            "Only PDF files are allowed in multi-upload mode",
            "error"
          );
          return;
        }

        excelfile.forEach((file) => {
          formData.append("file", file, file.name);
        });

        value = 2; // PDF
      } else {
        // Single file (Excel or PDF)
        const fileName = excelfile.name.toLowerCase();
        const extension = fileName.split(".").pop();

        if (extension === "xlsx" || extension === "xls") {
          value = 1; // Excel
        } else if (extension === "pdf") {
          value = 2; // Single PDF
        } else {
          showSideAlert("Unsupported file type", "error");
          return;
        }

        formData.append("file", excelfile, excelfile.name);
      }

      formData.append("user", user?.name);
      formData.append("branch", user?.branch);
      formData.append("value", value);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/excelimportSep`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      if (response.status === 200) {
        // In handleButtonClick function:
        if (response.status === 200) {
          // For Excel files
          if (fileType === "excel") {
            setErroredData(response.data.ErroredData || []);
            setSuccessDataExcel(response?.data.SuccessData || []);
            console.log("succesdataexcel:",response.data.SuccessData)
            setExcelRowInserted(response.data.Inserted || 0);
            setExcelRowSkipped(response.data.Skipped || 0);
            setActiveTable("errored");
          }
          // For PDF files
          else if (fileType === "pdf") {
            setFailedData(response.data.Failed || []);
            setSuccessData(response.data.Success || []);
            setCorrectData(response.data.Success?.length || 0);
            setWrongData(response.data.Failed?.length || 0);
            setActiveTable(response.data.Failed?.length ? "failed" : "success");
          }
        }
        showSideAlert(response?.data?.Message, "success");
        setisLoadingonpage(false);
        fileInputRef.current.value = "";
      } else {
        showSideAlert(response.data.Message, "Something went wrong", "error");
      }
    } catch (error) {
      showSideAlert(
        error?.response?.data?.Message || "Error! Invalid Format",
        "error"
      );
      console.error("Error uploading file:", error);
    }
  };

  const columnsErrored = [
    {
      Header: "rejectionReasons",
      accessor: "rejectionReasons",
      Cell: ({ value }) => {
        return <span className="text-exit">{value}</span>;
      },
    },

    { Header: "name", accessor: "name" },
    { Header: "mob no", accessor: "mob no" },
    { Header: "email", accessor: "email" },
    { Header: "gender", accessor: "gender" },
    { Header: "experience in year", accessor: "experience in year" },
    { Header: "current ctc", accessor: "current ctc" },
    { Header: "designation", accessor: "designation" },
    { Header: "dob", accessor: "dob" },
    { Header: "skill", accessor: "skill" },
  ];



  const columnsSuccessExcel = [
    { Header: "name", accessor: "NAME" },
    { Header: "mob no", accessor: "MOB_NO" },
    { Header: "email", accessor: "EMAIL" },
    { Header: "gender", accessor: "GENDER" },
    { Header: "experience in year", accessor: "EXP_IN_YEAR" },
    { Header: "current ctc", accessor: "CURRENT_CTC" },
    { Header: "designation", accessor: "DESIGNATION" },
    { Header: "dob", accessor: "DOB" },
    { Header: "skill", accessor: "SKILLS" },
  ];

  const columnsFailed = [
    {
      Header: "File Name",
      accessor: "file",
    },
    {
      Header: "Rejection Reason",
      accessor: "rejectionReasons",
      Cell: ({ value, row }) => {
        const reason = value?.[0] || row.original.error || "N/A";
        return <span className="text-exit">{reason}</span>;
      },
    },
  ];

  const columnsSuccess = [
    { Header: "File Name", accessor: "file" },
    { Header: "Status", accessor: "status" },
    // ... add other relevant columns for successful PDFs
  ];

  const [excelfile, setFile] = useState();
  let fileInputRef = useRef(null);
  const handleChangeExileFile = (event: any) => {
    setRowWise(false);
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const pdfFiles: File[] = [];
    let excelFile: File | null = null;
    const invalidFiles: File[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const extension = file.name.split(".").pop().toLowerCase();

      if (["xlsx", "xls"].includes(extension)) {
        if (!excelFile) {
          excelFile = file;
          getRowCount(file, setGetcount); // Only for Excel
        } else {
          invalidFiles.push(file); // Only one Excel file allowed
        }
      } else if (extension === "pdf") {
        pdfFiles.push(file);
      } else {
        invalidFiles.push(file);
      }
    }

    if (invalidFiles.length > 0) {
      alert("Some files were ignored because they are not Excel or PDF files.");
    }

    if (excelFile) {
      setFile(excelFile);
      setFileType("excel");
      // getRowCount already called earlier
    } else if (pdfFiles.length > 0) {
      setFile(pdfFiles);
      setFileType("pdf");
      setGetcount(pdfFiles.length); // 👈 Add this line
    } else {
      setFile(null);
      setFileType(null);
      fileInputRef.current.value = "";
      alert("Please select at least one valid Excel or PDF file.");
    }
  };

  const showdata = async () => {
    try {
      console.log("frontend start..");
      window.location.href = `${process.env.NEXT_PUBLIC_URL}/interview/importformatnewjoining?compcode=${user?.Comp_Code}`;
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  return (
    <div>
      <div className="grid grid-cols-12 max-w-full h-auto rounded-md shadow-md dark:bg-primary dark:bg-opacity-10">
      <div className="col-span-12 flex flex-row justify-between bg-white mt-3 p-2 rounded-md dark:bg-primary/10 ">
          <div className="px-1 font-semibold text-base lg:text-xl flex gap-2 ">
            <FaUsers size={34} title="Payroll" />
            BULK RESUME UPLOAD
          </div>
          <div className="flex gap-2">
            <Button variant={"save"} onClick={handleSubmit}>
              Save
            </Button>
            <Button
              variant={"print"}
              onClick={() => history.back()}
            // disabled={SaveDisable}
            >
              Back
            </Button>
          </div>
        </div>
        <div className="col-span-12 shadow-md dark:bg-primary/10 rounded-b-md  py-2 ">
          <div className="overflow-x-scroll w-full p-1 mt-3">
            <table className="w-full border-collapse border border-body-color">
              <thead>
                <tr className="bg-gray-200">
                  {Object.keys(rows[0]).map((key) => (
                    <th
                      key={key}
                      className={`border border-body-color text-xs ${
                        [
                          "name",
                          "mob_no",
                          "high_qual",
                          "designation",
                          "email",
                          "skills",
                        ].includes(key)
                          ? "min-w-64"
                          : "min-w-40"
                      }`}
                    >
                      {key.replace(/_/g, " ").toUpperCase()}
                    </th>
                  ))}
                  <th className="border border-body-color p-2 text-xs">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={index}>
                    {Object.keys(row).map((key) => (
                      <td key={key} className="border border-body-color p-2">
                        {key === "gender" ? (
                          <select
                            name={key}
                            value={row[key]}
                            onChange={(e) => handleChange(index, e)}
                            className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          >
                            <option value="">Select</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        ) : key === "resume" ? (
                          <Input
                            type="file"
                            name={key}
                            ref={(el) => (fileRefs.current[index] = el)}
                            onChange={(e) => handleFileChange(index, e)}
                          />
                        ) : (
                          <Input
                            type={key === "dob" ? "date" : "text"}
                            name={key}
                            value={row[key]}
                            onChange={(e) => handleChange(index, e)}
                          />
                        )}
                      </td>
                    ))}
                    <td className="border p-2">
                      {/* <Button variant={"print"} size={"sm"} tabIndex={-1} onClick={() => deleteRow(index)} className=" text-white">Delete</Button> */}
                      <Button
                        variant={"print"}
                        size={"sm"}
                        tabIndex={-1}
                        onClick={() => deleteRow(index)}
                        className="text-white"
                        disabled={rows.length === 1}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Button variant={"update"} onClick={addRow} className="mt-4 ml-2">
            Add Row
          </Button>
        </div>
        {rowWise && (
          <div className="flex flex-wrap md:flex-nowrap items-center gap-4 px-4 font-bold mt-2">
            <div className="text-nowrap">Total Rows: {totalRowCount}</div>
  
            <div className="text-save text-nowrap">
              Inserted Rows: {insertedRow}
            </div>
  
            <div className="text-exit text-nowrap">
              Skipped Rows: {skippedRow}
            </div>
          </div>
        )}
  
        <div className="col-span-12 mt-5 shadow-md dark:bg-primary/10 rounded-b-md">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4">
            <div className="md:col-span-4 space-y-2">
              <SmallTitle text="Upload Excel Or Pdf File" />
              <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
                <input
                  type="file"
                  accept=".xlsx,.xls,.pdf"
                  onChange={handleChangeExileFile}
                  ref={fileInputRef}
                  multiple // Allow multiple file selection
                  className="flex w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                />
                <Button
                  variant="save"
                  onClick={handleButtonClick}
                  className="w-full md:w-auto"
                >
                  {fileType === "pdf" ? "Upload Pdf" : "Import Excel"}
                </Button>
              </div>
            </div>
  
            {/* Sample Button */}
            <div className="md:col-span-2 flex  mt-0 md:mt-9">
              <Button
                variant="update"
                onClick={showdata}
                className="w-full md:w-auto"
              >
                Sample
              </Button>
            </div>
  
            {/* Notice Box */}
            <div className="md:col-span-6">
              <div className="bg-blue-100 border border-blue-500 text-blue-700 dark:bg-primary dark:bg-opacity-10 shadow-xl px-4 py-3 rounded relative">
                <strong className="font-bold">Notice:</strong>
                <span className="block sm:inline ml-2">
                  When saving a candidate's CV, please name the PDF using their
                  mobile number.
                </span>
                <span className="block sm:inline ml-2">
                  For example, if the candidate's mobile number is{" "}
                  <strong>9887318545</strong>,
                </span>
                <span className="block sm:inline ml-2">
                  then the PDF should be named <strong>9887318545.pdf</strong>.
                </span>
              </div>
            </div>
          </div>
        </div>
  
        {!rowWise && (
          <div className="flex flex-wrap md:flex-nowrap items-center gap-4 px-4 font-bold mt-2">
            {fileType === "pdf" ? (
              <>
                <div className="text-nowrap">Total Files: {getcount}</div>
                <div className="text-save text-nowrap">
                  <Button
                    variant={activeTable === "success" ? "save" : "outline"}
                    onClick={() => setActiveTable("success")}
                  >
                    Uploaded Files: {correctData}
                  </Button>
                </div>
                <div className="text-exit text-nowrap">
                  <Button
                    variant={activeTable === "failed" ? "exit" : "outline"}
                    onClick={() => setActiveTable("failed")}
                  >
                    Rejected Files: {wrongData}
                  </Button>
                </div>
              </>
            ) : fileType === "excel" ? (
              <>
                <div className="text-nowrap">Total Rows: {getcount}</div>
                <div className="text-save text-nowrap">
                  <Button
                    variant={activeTable === "success" ? "save" : "outline"}
                    onClick={() => setActiveTable("success")}
                  >
                    Imported Rows: {excelRowinserted}
                  </Button>
                </div>
                <div className="text-exit text-nowrap">
                  <Button
                    variant={activeTable === "errored" ? "exit" : "outline"}
                    onClick={() => setActiveTable("errored")}
                  >
                    Non-Imported Rows: {excelRowSkipped}
                  </Button>
                </div>
              </>
            ) : null}
          </div>
        )}
  
        <div className="col-span-12 mt-2 items-center shadow dark:bg-primary dark:bg-opacity-10">
          <div className="">
            {fileType === "excel" && activeTable === "errored" && (
              <DataTable
                columns={columnsErrored}
                data={erroredData}
                height="350px"
              />
            )}
            {fileType === "excel" && activeTable === "success" && (
              <DataTable
                columns={columnsSuccessExcel}
                data={successDataExcel}
                height="350px"
              />
            )}
  
            {fileType === "pdf" && activeTable === "failed" && (
              <DataTable
                columns={columnsFailed}
                data={failedData}
                height="350px"
              />
            )}
  
            {fileType === "pdf" && activeTable === "success" && (
              <DataTable
                columns={columnsSuccess}
                data={successData}
                height="350px"
              />
            )}
          </div>
          <HashloaderComponent isLoading={isLoadingonpage} />
        </div>
      </div>
    </div>
  );
}

