"use client"
import DataTable from "@/components/Templates/reactTable";
import { useEffect, useState } from "react";
import { useFormData } from "../Context/FormDataContext";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import AButton from "@/components/atoms/Buttton";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";




export default function page() {
    const [tabledata, setTabledata] = useState([]);
    const { formData, setFormData } = useFormData();


    const formatDate = (dateString: any) => {
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    };


    const columns = [
        { Header: "Quotation No.", accessor: "Enq_id" },
        { Header: "Quotation Date", accessor: "quotation_date", Cell: ({ value }) => formatDate(value), },
        { Header: "Party Name", accessor: "party_name" },
        { Header: "Address", accessor: "address" },
        { Header: "WhatsApp No.", accessor: "whatsApp_no" },
        { Header: "Email", accessor: "email" },
        { Header: "Model Name", accessor: "Model_Name" },
        { Header: "Variant Name", accessor: "variant_name" },
        { Header: "Total Price", accessor: "total_price", align: "right", Cell: ({ value }) => value ? value.toFixed(2) : "0.00" },
    ];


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
    });

    const handleDateChange = (name: any, value: any) => {
        setDates((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    useEffect(() => {
        showapi()
    }, [])
    const user = useCurrentUser();


    const showapi = async () => {
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/getInsertedData`,
                {
                    loc_code: user?.branch,
                    dateFrom: dates?.DATE_FROM,
                    dateTo: dates?.DATE_TO,
                    Login_Empcode: user?.EMPCODE
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );

            console.log(result, "getInsertedData")

            setTabledata(result.data.Result[0])
        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
        }
    };


    const router = useRouter()
    const handleBack = () => {
        history.back();
    };


    const onRowDoubleClick = async (row: any) => {
        setIsLoading(true)
        console.log(row, "row")
        setFormData(row)
        router.replace("/autovyn/preSales/quotation/quotationform");
        console.log(row);
        setFormData((prevData) => ({
            ...prevData,
            flag1: true,
            mailwhatsup: true,
            Enq_id: row?.Enq_id || formData?.Enq_id,
        }));
        setIsLoading(false)
    };

    useEffect(() => {
        setFormData((prevData) => ({
            ...prevData,
            Enq_id: formData?.Enq_id,
        }));
    }, [])

    return (
        <div>
            <div>
                <div className="md:col-span-12 gap-2">
                    <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                                <div className="ml-2">Quotation View</div>
                            </div>
                            <div className="mt-2 sm:mt-0">
                                <Button variant="print" onClick={handleBack} >back</Button>

                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">
                    <div className="md:col-span-4 lg:col-span-2 col-span-12">
                        <Ainput
                            title="DATE FROM"
                            type="date"
                            name="DATE_FROM"
                            value={dates.DATE_FROM}
                            handleInputChange={handleDateChange}
                        />
                    </div>
                    <div className="md:col-span-4 lg:col-span-2 col-span-12">
                        <Ainput
                            title="DATE TO"
                            type="date"
                            name="DATE_TO"
                            value={dates.DATE_TO}
                            handleInputChange={handleDateChange}
                        />
                    </div>

                    <div className="md:col-span-2 lg:col-span-2 col-span-2 lg:mt-5 md:mt-5 mt-2">
                        <Button variant={"save"} className="mt-1" color="primary" onClick={showapi} >show</Button>
                    </div>
                    <div className="col-span-12 lg:col-span-6 md:col-span-6 sm:col-span-6 font-bold px-4"></div>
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

