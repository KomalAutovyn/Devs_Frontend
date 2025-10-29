"use client"
import DataTable from "./_Datatable";
import { useEffect, useState } from "react";
import { useFormData } from "../Context/FormDataContext";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import Swal from "sweetalert2";





export default function page() {
      
    const user = useCurrentUser();
    const [tabledata, setTabledata] = useState([]);
    const { formData, setFormData } = useFormData();
    const [selectedrowdata, setsellectedrowdata] = useState([]);


    const columns = [
        { Header: "SRNO", accessor: "UTD", headerAlign: "center", align: "center", },
        { Header: "Enquiry No.", accessor: "enq_id" },
        { Header: "Customer name", accessor: "Ledg_name" },
        { Header: "Mobile No", accessor: "ph1" },
        { Header: "DSE_Name", accessor: "DSE_FullName" },
        { Header: "Chassis No", accessor: "chassis_no", headerAlign: "center", align: "center", },
        { Header: "model group", accessor: "model_label" },
        { Header: "Model Variant", accessor: "model_name", headerAlign: "center", align: "center", },
        { Header: "Model Color", accessor: "color", headerAlign: "center", align: "center", },
        { Header: "Branch", accessor: "Branch", headerAlign: "center", align: "center", },
        { Header: "Ageing", accessor: "AgeingInDays", headerAlign: "center", align: "center", },
        { Header: "Purchase Date", accessor: "PInv_Date", },
        { Header: "Total Payment Received", accessor: "Booking_Amount" },
        { Header: "Total Due Amount", accessor: "total_due_Amount" },

    ]


    function getCurrentDate(monthsBack = 0) {
        const today = new Date();
        today.setMonth(today.getMonth() - monthsBack);
        const year = today.getFullYear();
        let month = today.getMonth() + 1;
        let day = today.getDate();
        if (month < 10) {
            month = "0" + month;
        }
        if (day < 10) {
            day = "0" + day;
        }
        return `${year}-${month}-${day}`;
    }

    function showSideAlert(message: any, type: any) {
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


    const [isLoading, setIsLoading] = useState(false);
    const [check, setCheck] = useState(true);
    const [compCode, setCompCode] = useState("");
    const [apprCode, setApprCode] = useState("");
     const [LocCode, setLocCode] = useState("");

    const [dates, setDates] = useState({
        DATE_FROM: getCurrentDate(3),
        DATE_TO: getCurrentDate(),

    });

    const handleDateChange = (name: any, value: any) => {
        setDates((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    // const Dropdown = async () => {
    //     setIsLoading(true);
    //     try {
    //         const result = await axios.post(
    //             `${process.env.NEXT_PUBLIC_URL}/quotation/getAllotedChassisForAppr`,
    //             {
    //                 loc_code: user?.branch
    //             },
    //             {
    //                 headers: { compcode: user?.Comp_Code, name: user?.name },
    //             }
    //         );

    //         setCreatedOpstion(result.data.data.dse)
    //         setEnqsourceoptions(result.data.data.source)

    //     } catch (error) {
    //         console.error("Error", error);
    //     }
    //     finally {
    //         setIsLoading(false);
    //     }
    // };

    // useEffect(() => {
    //     Dropdown()
    // }, [])


    const getAllotedChassisForAppr = async (compcode1, ApprCode1,LocCode1) => {
        console.log(compcode1, ApprCode1,'compcode1, ApprCode1')
        console.log(dates, "date");

        if(dates?.DATE_TO < dates?.DATE_FROM){
            showSideAlert("Date To Cannot Be Less Then Date From", "info");
            return
        }
        setIsLoading(true);
        try {
            const result = await axios.get(
                `${process.env.NEXT_PUBLIC_URL}/quotation/getAllotedChassisForAppr`,
                {
                    params: {

                        dateFrom: dates?.DATE_FROM,
                        dateTo: dates?.DATE_TO,
                        ApprCode: ApprCode1,
                        Loc_code: LocCode1,

                    },
                    headers: {
                        compcode: compcode1,
                    },
                }
            );

            console.log(result, "result?.data?.Result");
            setTabledata(result?.data?.Result);
            setFormData(result?.data?.Result)
        } catch (error) {
            console.error("Error", error);
        } finally {
            setIsLoading(false);
        }
    };





    const getQueryParams = () => {
        if (typeof window === "undefined") return {};
        const params = new URLSearchParams(window.location.search);
        return {
            compcode: params.get("compcode") || "",
            ApprCode: params.get("ApprCode") || "",
            LocCode: params.get("LocCode") || "",

        };
    };

    useEffect(() => {
        const { compcode, ApprCode,LocCode } = getQueryParams();
        const compcode1 = atob(compcode);
        const ApprCode1 = atob(ApprCode);
        const LocCode1 = atob(LocCode);
    
        setCompCode(compcode1);
        setApprCode(ApprCode1);
         setLocCode(LocCode1);
    
        console.log(compcode1, "compcode1", ApprCode1, "ApprCode1");
    
        getAllotedChassisForAppr(compcode1, ApprCode1,LocCode1);
    }, []);


    const DeAllot = async (row: any) => {

        console.log(selectedrowdata, "selectedrowdata")
        const onlyRowData = selectedrowdata.map(item => item.rowData);
        const confirmed = await Swal.fire({
            icon: "warning",
            title: "Are you sure?",
            text: "Do you really want to proceed with de-allotment?",
            confirmButtonText: "Yes",
            cancelButtonText: "No",
            showCancelButton: true,
            allowOutsideClick: false,
            allowEscapeKey: true,
            backdrop: true,
          });
      
          if (!confirmed.isConfirmed) {
            return; // Exit if user clicks "No"
          }

        setIsLoading(true)
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/deAllotChasNoByAppr`, {
                formData: onlyRowData,
                Loc_code: user?.branch
            },
                {

                    headers: {
                        compcode: compCode,
                    },
                }
            );
            showSideAlert("data De-Allot successfully.", "success");
            getAllotedChassisForAppr(compCode, apprCode,LocCode);
            setCheck(null)
        } catch (error) {
            console.error("Error", error);
        } finally {
            setIsLoading(false);
            setCheck(false)
        }
    }



    const Extend = async (row: any) => {
        const confirmed = await Swal.fire({
            icon: "warning",
            title: "Are you sure?",
            text: "Do you really want to Extend?",
            confirmButtonText: "Yes",
            cancelButtonText: "No",
            showCancelButton: true,
            allowOutsideClick: false,
            allowEscapeKey: true,
            backdrop: true,
          });
      
          if (!confirmed.isConfirmed) {
            return; // Exit if user clicks "No"
          }
        try {
            
            console.log(selectedrowdata, "selectedrowdata")
            const onlyRowData = selectedrowdata.map(item => item.rowData);
            setIsLoading(true)
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/extendAllotedEnquiry`, {
                formData: onlyRowData,
                Loc_code : user?.branch
            },
                {

                    headers: {
                        compcode: compCode,
                    },
                }
            );

             showSideAlert("data Extend successfully.", "success");
             getAllotedChassisForAppr(compCode, apprCode,LocCode);
             setCheck(null)
        } catch (error) {
            console.error("Error", error);
        } finally {
            setIsLoading(false);
            setCheck(false)
        }
    }



    const router = useRouter()
    const onRowDoubleClick = async (row: any) => {

        setIsLoading(true)
        setFormData((prevData) => ({
            ...prevData,
            enq_id: row.enq_id,
            flag: true,
            enq_status: "4"
        }));
        router.replace("/autovyn/preSales/quotation/newlead");
        setIsLoading(false)
    };



    useEffect(() => {
        setFormData((prevData) => ({
            ...prevData,
            enq_id: "",
        }));
    }, [])

    return (
        <div>
            <div>
                <div className="md:col-span-12 gap-2">
                    <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                                <div className="ml-2">Approver De-Allotment View</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">
                    <div className="lg:col-span-2 md:col-span-6 col-span-12 ">
                        <Ainput
                            title="DATE FROM"
                            type="date"
                            name="DATE_FROM"
                            value={dates.DATE_FROM}
                            handleInputChange={handleDateChange}
                        />
                    </div>
                    <div className="lg:col-span-2 md:col-span-6 col-span-12">
                        <Ainput
                            title="DATE TO"
                            type="date"
                            name="DATE_TO"
                            value={dates.DATE_TO}
                            handleInputChange={handleDateChange}
                        />
                    </div>

                    <div className="md:col-span-2 lg:mt-5 mt-2 md:mt-5">
                        <Button variant={"save"} className="mt-1" color="primary" onClick={() => getAllotedChassisForAppr(compCode, apprCode,LocCode)} >show</Button>
                    </div>
                    <div className="col-span-12">
                        <DataTable
                            columns={columns}
                            data={tabledata}
                            onRowDoubleClick={onRowDoubleClick}
                            texta="De-Allot"
                            check={check}
                            selectValue="UTD"
                            handleapprove={DeAllot}
                            textr="Extend"
                            handlereject={Extend}
                            height="450px"
                            setSelectedRows={setsellectedrowdata}
                            selectedRows={selectedrowdata}
                            onlyOnecheck={false}
                            ischeckbox={true}
                            showRejectButton={true}
                            filterPosition="FilterData"
                            numericFilterColumns={[]}
                        />
                    </div>
                </div>
            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    )
}



