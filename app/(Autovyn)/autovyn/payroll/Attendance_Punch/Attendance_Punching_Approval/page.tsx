"use client"
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import AButton from "@/components/atoms/Buttton";
import HashloaderComponent from "@/components/Templates/hashloader";
import { FaImage, FaUsers } from 'react-icons/fa';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog2";
import ATextArea from "@/components/atoms/textArea";
import Swal from "sweetalert2";
import FileViewer from "@/components/atoms/Fileviewer";
// import DataTable from "@/components/Templates/interviewtable";
import DataTable from "@/components/Templates/reactTable2";
import AinputDate from "@/components/atoms/dateInput";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";



export default function page() {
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
    const user = useCurrentUser();


    const getDotColor = (index, stat, isLastDotRed) => {

        if (stat == 4) {
            return isLastDotRed == 'Y' ? 'bg-exit' : 'bg-green'; // Last dot logic
        }
        if (index < stat - 1) {
            return 'bg-green'; // Green for all values below the current value
        }
        return 'bg-yellow'; // Yellow by default
    };

    const formatDate = (value) => {
        if (!value) return "";
      
        let dateObj;
      
        // Case 1: already in dd/MM/yyyy or d/M/yyyy
        if (/^\d{1,2}[/-]\d{1,2}[/-]\d{4}$/.test(value)) {
          const [day, month, year] = value.split(/[/-]/);
          dateObj = new Date(+year, +month - 1, +day); // force dd/MM/yyyy
        } else {
          // Fallback: let Date parse ISO/other formats
          dateObj = new Date(value);
        }
      
        if (isNaN(dateObj)) return value;
      
        return dateObj
          .toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
          .toUpperCase();
      };
      

    const columns = [
        {
            Header: "Status",
            accessor: "stat",
            Cell: ({ row }) => (
                <div className="flex space-x-2">
                    {[1, 2, 3].map((dot, index) => (
                        <span
                            key={index}
                            className={`w-4 h-4 rounded-full ${getDotColor(index, row.original.stat, row.original.Man_Rej)}`}
                        />
                    ))}
                </div>
            ),
            width: 10,
        },
        { Header: "SrNo", accessor: "Utd" },
        { Header: "EMP. CODE", accessor: "EmpCode" },
        { Header: "EMP. NAME", accessor: "EmpName" },
        { Header: "DESIGNATION", accessor: "EmployeeDesignation" },
        { Header: "In Time", accessor: "In1" },
        { Header: "Out Time", accessor: "Out1" },
        { Header: "Date", accessor: "Date",Cell: ({ value }) => formatDate(value) },
        { Header: "Reason", accessor: "Mipunch_Reason" },
        { Header: "Remark", accessor: "MI_Remark" },
 { Header: "Special Remark", accessor: "Spl_Remark" },
        { Header: "Head Name", accessor: "head_remark_by" },
        { Header: "Head Remark", accessor: "head_remark" },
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


    const [isLoading, setIsLoading] = useState(false);
    const [tabledata, setTabledata] = useState([]);
    const [model, setModel] = useState({
        Utd: "",
        EmpCode: "",
        EmpName: "",
        EmployeeDesignation: "",
        In1: "",
        Out1: "",
        Mipunch_Reason: "",
        MI_Remark: "",
        head_remark_by: "",
        head_remark: "",
        fileIn: "",
        fileOut: "",
        AtnStatus: "",
        stat: "",
        status_khud_ka: ""
    });



    const [selectedrowdata, setsellectedrowdata] = useState([]);
    const [ShowTextArea, setShowTextArea] = useState(true)
    const [isModalVisible, setIsModalVisible] = useState(false);
    const todayOneMonthBackDate = getCurrentDate(1);
    const [currentDate, setCurrentDate] = useState(getCurrentDate());
    const [dates, setDates] = useState({
        DATE_FROM: todayOneMonthBackDate,
        DATE_TO: currentDate,
        head_remark: "",
    });

    const handleDateChange = (name: any, value: any) => {
        setDates((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };


    useEffect(() => {
        showData()
    }, [])

    const showData = async () => {
        setIsLoading(true);
        try {
            const response = await axios.get(
                `${process.env.NEXT_PUBLIC_URL}/mobile/getPendingAppList`,
                {
                    params: {
                        // Comp_Code: user?.Comp_Code,
                        // EMPCODE: user?.EMPCODE,
                        Appr_Code: user?.EMPCODE,
                        StartDate: dates.DATE_FROM,
                        EndDate: dates.DATE_TO,
                    },
                    headers: {
                        compcode: user?.Comp_Code,
                    },
                }
            );
            console.log(response, 'getPendingAppList');
            setTabledata(response.data.Result)
        } catch (error) {
            console.error("Error fetching travel expenses:", error);
        } finally {
            setIsLoading(false);
        }
    };
    const handleAction = async (ApproveOrRej: "1" | "0") => {
        if (!dates.head_remark || dates.head_remark.trim() === "") {
            showSideAlert("Please enter Remark", "warning");
            return;
        }
        setIsLoading(true);
        try {
            const response = await axios.get(
                `${process.env.NEXT_PUBLIC_URL}/mobile/ApproveAttendance_New`,
                {
                    params: {
                        EMPCODE: model?.EmpCode,
                        Appr_Code: user?.EMPCODE,
                        Utd: model.Utd,
                        Remark: dates.head_remark,
                        ApproveOrRej,
                    },
                    headers: {
                        compcode: user?.Comp_Code,
                    },
                }
            );

            console.log(response, "ApproveAttendance_New");
            Swal.fire({
                icon: `${response.data.Status === true ? 'success' : 'info'}`,
                title: `${response.data.Status === true ? 'Success!' : 'Info'}`,
                text: response.data.Message,
            });
            setDates({
                DATE_FROM: "",
                DATE_TO: "",
                head_remark: ""
            })
            setIsModalVisible(false);
            showData();
        } catch (error) {
            console.error("Error approving/rejecting:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const getStatusColorClass = (status: string) => {
        if (status?.trim() === "P") {
            return "w-2/3 text-left";
        } else if (status?.trim() === "A") {
            return "w-2/3 text-left";
        } else {
            return "";
        }
    };


    const onRowDoubleClick = (rowData: any) => {
        setModel(rowData)
        setIsModalVisible(true);
    }
    const handleModalOk = () => {
        setIsModalVisible(false);
        setShowTextArea(false)
    };

    const [Data, setData] = useState({
        Utd: "",
        fileIn: "",
        fileOut: "",
    });


    const handleRowClick = (rowId: any, row: any) => {
        console.log("Row Data before setting state:", row);
        setData(prevData => ({
            ...prevData,
            ...row
        }));
    };

    useEffect(() => {
        console.log("Updated Data state:", Data);
    }, [Data]);

    const Approve = () => {
        if (!Data.Utd) {
            showSideAlert("Please Select an one Item Approve..", "warning");
            return;
        }
        handleAction("1")
    }
    const Reject = () => {
        if (!Data.Utd) {
            showSideAlert("Please Select an one Item Reject..", "warning");
            return;
        }
        handleAction("0")
    }

    return (
        <div>
            <div>
                <div className="md:col-span-12 gap-2">
                <div className="rounded-t bg-white dark:bg-dark px-6 py-1">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">

                                <div className="flex items-center justify-between py-1 uppercase">
                                    <FaUsers size={34} title="Payroll" />
                                    <MediumTitle text={"Attendance Approval"} />
                                </div>
                            </div>
                            <div className="mt-2 sm:mt-0">
                                <Button
                                    variant={"print"}
                                    onClick={() => {
                                        history.back()
                                    }}
                                >
                                    Back
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">
                    <div className="lg:col-span-2 col-span-12 md:col-span-5">
                        <Ainput
                            title="DATE FROM"
                            type="date"
                            name="DATE_FROM"
                            value={dates.DATE_FROM}
                            handleInputChange={handleDateChange}
                        />
                    </div>
                    <div className="lg:col-span-2 col-span-12 md:col-span-5">
                        <Ainput
                            title="DATE TO"
                            type="date"
                            name="DATE_TO"
                            value={dates.DATE_TO}
                            handleInputChange={handleDateChange}
                        />
                    </div>

                    <div className="lg:col-span-1 col-span-3 md:col-span-2 lg:mt-6 md:mt-6 mt-3">
                    <Button variant={"update"} onClick={showData} >Show</Button>
                    </div>
                    <div className="col-span-12">
                        <DataTable

                            columns={columns}
                            data={tabledata || []}
                            onRowDoubleClick={onRowDoubleClick}
                            filterPosition="FilterData"
                            numericFilterColumns={[]}
                        />
                    </div>
                </div>
            </div>
            <HashloaderComponent isLoading={isLoading} />
            <Dialog open={isModalVisible} onOpenChange={handleModalOk}>
                <DialogContent className="w-full max-w-screen-xl  lg:h-[600px] md:h-[600px]  -mt-9 ">
                    <DialogHeader>
                        <div>
                            <div className="flex space-x-2 p-1">
                                {[1, 2, 3].map((dot, index) => (
                                    <span
                                        key={index}
                                        className={`w-4 h-4 rounded-full ${getDotColor(index, model.stat, model.Man_Rej)}`}
                                    />
                                ))}
                            </div>
                        </div>
                        <DialogTitle className="mt-2 ml-3 flex "> <div>Employee Punch Details</div></DialogTitle>
                        <hr className="bg-body-color mx-2" />
                        <DialogDescription>
                            <div className="p-2" style={{ maxHeight: "600px", overflowY: "scroll" }}>
                                <div className="grid grid-cols-12 gap-1 ">

                                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                                        <span className="w-1/3 text-left">Employee Code</span>
                                        <span className="w-1/12 text-center">:</span>
                                        <span className="w-2/3 text-left">{model?.EmpCode || 'N/A'}</span>
                                    </div>

                                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                                        <span className="w-1/3 text-left">Employee Name</span>
                                        <span className="w-1/12 text-center">:</span>
                                        <span className="w-2/3 text-left">{model?.EmpName || 'N/A'}</span>
                                    </div>



                                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                                        <span className="w-1/3 text-left">In Time</span>
                                        <span className="w-1/12 text-center">:</span>
                                        <span className="w-2/3 text-left">{model?.In1 || 'N/A'}</span>
                                    </div>
                                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                                        <span className="w-1/3 text-left">Out Time</span>
                                        <span className="w-1/12 text-center">:</span>
                                        <span className="w-2/3 text-left">{model?.Out1 || 'N/A'}</span>
                                    </div>
                                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                                        <span className="w-1/3 text-left">Designation</span>
                                        <span className="w-1/12 text-center">:</span>
                                        <span className="w-2/3 text-left">{model?.EmployeeDesignation || 'N/A'}</span>
                                    </div>
                                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                                        <span className="w-1/3 text-left">Reason</span>
                                        <span className="w-1/12 text-center">:</span>
                                        <span className="w-2/3 text-left">{model?.Mipunch_Reason || 'N/A'}</span>
                                    </div>
                                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                                        <span className="w-1/3 text-left">Remark</span>
                                        <span className="w-1/12 text-center">:</span>
                                        <span className="w-2/3 text-left">{model?.MI_Remark || 'N/A'}</span>
                                    </div>
                                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                                        <span className="w-1/3 text-left">Head Name</span>
                                        <span className="w-1/12 text-center">:</span>
                                        <span className="w-2/3 text-left">{model?.head_remark_by || 'N/A'}</span>
                                    </div>

                                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                                        <span className="w-1/3 text-left">Status</span>
                                        <span className="w-1/12 text-center">:</span>
                                        <span className={getStatusColorClass(model?.AtnStatus || '')}>{model?.AtnStatus || 'N/A'}</span>
                                    </div>

                                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                                        <span className="w-1/3 text-left">Head remark</span>
                                        <span className="w-1/12 text-center">:</span>
                                        <span className="w-2/3 text-left">{model?.head_remark || 'N/A'}</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-12 gap-2 mt-2"></div>
                                <div className="grid grid-cols-12 gap-2 mt-2"></div>
                                <div className="grid grid-cols-12 gap-2 mt-2"></div>

                                <div className="grid grid-cols-12 gap-4 mt-3">
                                    <div className="col-span-12 sm:col-span-6 flex justify-center">
                                        <div className='grid grid-cols-12'>
                                            <div className='col-span-12'>
                                                <div className='text-sm   capitalize justify-center flex text-save'>Punch In Image</div>
                                            </div>
                                            <div className='col-span-12 flex justify-center items-center'>
                                                {model?.fileIn ? (
                                                    <img
                                                        src={model?.fileIn}
                                                        alt="fileIn"
                                                        className="h-[200px] w-full sm:w-[350px] mt-3 rounded shadow-darkshadow border-gray-300 object-contain"

                                                    />
                                                ) : (
                                                    <FaImage className="h-[200px] w-[200px] mt-3 text-gray-400" />
                                                )}
                                            </div>
                                            <div className="col-span-12 flex mt-1  justify-center font-serif">
                                                <FileViewer fileLink={model?.fileIn} />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-span-12 sm:col-span-6 flex justify-center">
                                        <div className='grid grid-cols-12'>
                                            <div className='col-span-12'>
                                                <div className='text-sm   capitalize justify-center flex text-exit'>Punch Out Image</div>
                                            </div>
                                            <div className='col-span-12 flex justify-center items-center'>
                                                {model?.fileOut ? (
                                                    <img
                                                        src={model?.fileOut}
                                                        alt="fileOut"
                                                        className="h-[200px] w-full sm:w-[350px] mt-3 rounded shadow-darkshadow border-gray-300 object-contain"

                                                    />
                                                ) : (
                                                    <FaImage className="h-[200px] w-[200px] mt-3 text-gray-400" />
                                                )}
                                            </div>
                                            <div className="col-span-12 mt-1 flex justify-center font-serif">
                                                <FileViewer fileLink={model?.fileOut} />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                  {(model?.status_khud_ka == null || "")  && (
                                    <div className="grid grid-cols-1 md:grid-cols-12 gap-2 mt-4">
                                        <div className="col-span-12 md:col-span-6">
                                            <ATextArea
                                                rows={1}
                                                className="w-full dark:bg-primary dark:bg-opacity-10"
                                                title="Reason"
                                                name="head_remark"
                                                value={dates.head_remark}
                                                handleInputChange={handleDateChange}
                                            />
                                        </div>

                                        <div className="col-span-12 md:col-span-6 mt-4">
                                            <div className="grid grid-cols-2 gap-2">
                                                <div className="col-span-1 flex justify-center">
                                                    <AButton text="Approve" color="save" onClick={() => handleAction("1")} />
                                                </div>
                                                <div className="col-span-1 flex justify-center">
                                                    <AButton text="Reject" color="exit" onClick={() => handleAction("0")} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </DialogDescription>
                    </DialogHeader>
                </DialogContent>
            </Dialog>
        </div>
    )
}