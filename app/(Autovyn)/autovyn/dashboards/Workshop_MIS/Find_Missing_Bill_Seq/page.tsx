"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
import SelectSearch from "@/components/atoms/Select";
import { MdDashboard } from "react-icons/md";

const MispunchApproverMobile = () => {
  function showSideAlert(message: any, type: any) {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      customClass: {
        container: "side-alert-container",
        popup: `side-alert-{type}`,
        title: "side-alert-title",
        icon: "side-alert-icon",
      },
    });

    Toast.fire({
      icon: type,
      title: message,
    });
  }
  const [isLoading, setIsLoading] = useState(false);
  const [branches, setBranches] = useState([]);
  const [rowData, setRowData] = useState({});
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const user = useCurrentUser();
  const [remark, setRemark] = useState(null);
  const [check, setCheck] = useState(true);
  const [formData, setFormData] = useState({
    Emp_Code: null,
    OfficeDate: null,
    OfficeMonth: null,
    EmpLoc: null,
    selectedOption: "1",
    In_Add: null,
    Out_Add: null,
    Mispunch_Out_Image: null,
    Mispunch_In_Image: null,
  });

  const handleRemark = (name, value) => {
    setRemark(value);
  };
  const columns = [
    { Header: "Branch", accessor: "Godw_Name" },
    { Header: "Sequence", accessor: "BranchCode" },
    { Header: "Invoice Prefix", accessor: "InvoicePrefix" },
    { Header: "Missing Invoice", accessor: "MissingInvoice" },
    { Header: "Invoice No", accessor: "Invoice_no" },
    { Header: "Invoice Date", accessor: "Invoice_date" },
  ];

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev, // Spread the previous state
      [name]: value, // Dynamically update the property
    }));
  };
  const onRowDoubleClick = (row) => {};
  useEffect(() => {
    handleshow();
  }, []);
  const handleshow = async () => {
    setTabledata([]);
    setIsLoading(true);
    setCheck(true);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MIS_Dashboards/FindMissingBillSeq`,
        {
          Month: formData.selectedOption,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setCheck(false);
      setIsLoading(false);
      setTabledata(response.data);
    } catch (error) {
      setCheck(false);
      setIsLoading(false);
      console.log("Response Data:", error.response.data);
    }
  };

  const months = [
    { value: "01", label: "01" },
    { value: "02", label: "02" },
    { value: "03", label: "03" },
    { value: "04", label: "04" },
    { value: "05", label: "05" },
    { value: "06", label: "06" },
    { value: "07", label: "07" },
    { value: "08", label: "08" },
    { value: "09", label: "09" },
    { value: "10", label: "10" },
    { value: "11", label: "11" },
    { value: "12", label: "12" },
  ];
  return (
    <div className="w-full  ">
      <div className="grid grid-cols-12 dark:bg-primary dark:bg-opacity-10 shadow rounded w-full">
        <div className="col-span-12 ">
        <div className="rounded-t bg-white dark:bg-dark mb-0 px-3 py-1">
            <div className="md:flex sm:flex items-center justify-between">
              <div className="flex items-center gap-2 md:text-xl sm:text-base font-bold">
                <MdDashboard
                  size={24}
                  className="dark:text-white text-gray-700"
                />
                <span>Find Missing Bill Sequence</span>
              </div>
              <Button
                size="default"
                variant="print"
                onClick={() => history.back()}
                className="mr-3"
              >
                Back
              </Button>
            </div>
          </div>
        </div>
        <div className="col-span-12">
          <div className="grid grid-cols-12 gap-x-4">
            <div className="col-span-12 lg:col-span-2 ">
              <SelectSearch
                title=""
                handleInputChange={handleSelectChange}
                name="selectedOption"
                options={months}
                selectedValue={formData.selectedOption}
                className={" border-green mx-2"}
              />
            </div>
            <div className="col-span-12 lg:col-span-2">
              <Button
                size={"default"}
                variant={"outline"}
                onClick={handleshow}
                className="mt-2"
              >
                Show Data
              </Button>
            </div>
          </div>
        </div>

        <div className="col-span-12">
          <div className="p-1 -mt-0 md:-mt-10">
            <DataTable
              onRowDoubleClick={onRowDoubleClick}
              selectedRows={selectedrowdata}
              columns={columns}
              data={tabledata || []}
              handleRemark={handleRemark}
              height={"600px"}
              filterPosition="FilterData"
              numericFilterColumns={[]}
            />
          </div>
        </div>
      </div>

      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default MispunchApproverMobile;
