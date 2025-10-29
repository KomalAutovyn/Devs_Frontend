"use client"
import DataTable from "@/components/Templates/reactTable";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";



export default function page() {


    const user = useCurrentUser();
    const [tabledata, setTabledata] = useState([]);


    const columns = [
        { Header: "Enquiry No.", accessor: "Enq_No" },
        { Header: "Enquiry Date", accessor: "Inv_date", },
        { Header: "Customer Name", accessor: "Ledg_name" },
        { Header: "Model Group", accessor: "model_label" },
        { Header: "Email", accessor: "Email_Id" },
        { Header: "Whatsapp No.", accessor: "ph1" },
        { Header: "followup By (DSE)", accessor: "DSE_FullName" },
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
    const [tableCount, setTableCount] = useState(0);
    const todayOneMonthBackDate = getCurrentDate(1);
    const [currentDate, setCurrentDate] = useState(getCurrentDate());
    const [dates, setDates] = useState({
        DATE_FROM: todayOneMonthBackDate,
        DATE_TO: currentDate,
        status: "",
        dse: "",
        Enq_Src: "",
    });



    useEffect(() => {
        show()
    }, [])



    const show = async () => {
        setIsLoading(true);
        try {

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/getApprViewData`,
                {
                    loc_code: user?.branch,
                    ApprCode: user?.EMPCODE

                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );

            console.log(result, "getApprViewData")
            setTabledata(result?.data?.Result);
        } catch (error) {
            console.error("Error", error);
        } finally {
            setIsLoading(false);
        }
    };

    const router = useRouter()


    const onRowDoubleClick = (row: any) => {
        if (row?.Appr_page_link) {
            window.open(row.Appr_page_link, "_blank");
        } else {
            console.warn("Approval link not found in row");
        }
    };



    return (
        <div>
            <div>
                <div className="md:col-span-12 gap-2">
                    <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                                <div className="ml-2">Approver View</div>
                            </div>
                            <div className="mt-2 sm:mt-0">
                                <Button variant={"print"} onClick={() => { history.back() }}>Back</Button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">
                    <div className="col-span-12 lg:col-span-2 md:col-span-6 sm:col-span-6 font-bold px-4 mt-7">
            Total Rows :- {tableCount}
          </div>
                    <div className="col-span-12 -mt-10">
                        <DataTable
                            columns={columns}
                            data={tabledata}
                            onRowDoubleClick={onRowDoubleClick}
                            filterPosition="FilterData"
                            numericFilterColumns={[]}
                            onRowCountChange={setTableCount}
                        />
                    </div>
                </div>
            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    )
}