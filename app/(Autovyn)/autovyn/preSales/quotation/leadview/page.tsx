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
import Eselect from "@/components/atoms/Eselect";




export default function page() {

    const status = [
        { value: "0", label: "Open Enquiry" },
        { value: "6", label: "Booked Enquiry" },
        { value: "4", label: "Allotted Enquiry" },
        { value: "1", label: "Delivered Enquiry" },
        { value: "2", label: "Lost Enquiry" },
        { value: "5", label: "Cancelled Enquiry" },
        { value: "7", label: "Invoiced Enquiry" },
    ];
    const user = useCurrentUser();
    const [tabledata, setTabledata] = useState([]);
    const [tabledata1, setTabledata1] = useState([]);

    const { formData, setFormData } = useFormData();

    const formatDate = (dateString: any) => {
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    };

    const columns = [
        { Header: "Enquiry No.", accessor: "Enq_No" },
        { Header: "Enquiry Date", accessor: "Inv_Newdate", Cell: ({ value }) => formatDate(value), },
        { Header: "Customer Name", accessor: "Ledg_Name" },
        { Header: "Model Group", accessor: "model_label" },
        { Header: "Source Of Enquiry", accessor: "source_of_enquiry" },
        { Header: "Whatsapp No.", accessor: "Ph1" },
         {Header: "Status", accessor: "enq_stat_label"},
        { Header: "followup By (DSE)", accessor: "create_label" },
        { Header: "Location", accessor: "LocationName" },
    ]

    const columns1 = [
        // { Header: "ENQUIRY NO.", accessor: "Enq_No" },
        { Header: "Enquiry Date", accessor: "enquiry_date", Cell: ({ value }) => formatDate(value), },
        { Header: "Customer Name", accessor: "Ledg_Name" },
        // { Header: "model group", accessor: "model_label" },
        { Header: "Email", accessor: "Email_Id" },
        { Header: "Whatsapp No.", accessor: "Ph1" },
        { Header: "Status", accessor: "status" },
        { Header: "followup By (DSE)", accessor: "create_label" },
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
    const [show, setShow] = useState("1")
    const todayOneMonthBackDate = getCurrentDate(1);
    const [CreatedOpstion, setCreatedOpstion] = useState([])
    const [Enqsourceoptions, setEnqsourceoptions] = useState([])
    const [currentDate, setCurrentDate] = useState(getCurrentDate());
    const [dates, setDates] = useState({
        DATE_FROM: todayOneMonthBackDate,
        DATE_TO: currentDate,
        status: "",
        dse: "",
        Enq_Src: "",
    });

    const handleDateChange = (name: any, value: any) => {
        setDates((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    useEffect(() => {
        enquiryviewApi()
    }, [])


    const Dropdown = async () => {
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/dropdown`,
                {
                    loc_code: user?.branch,
                    Login_Empcode: user?.EMPCODE,
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );

            setCreatedOpstion(result.data.data.dse)
            setEnqsourceoptions(result.data.data.source)

        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        Dropdown()
    }, [])


    const enquiryviewApi = async () => {
        setIsLoading(true);
        setShow("1")
        console.log(dates, "date")
        try {

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/enquiryreport`,
                {
                    loc_code: user?.branch,
                    dateFrom: dates?.DATE_FROM,
                    dateTo: dates?.DATE_TO,
                    dse: dates?.dse,
                    status: dates?.status,
                    Enq_Src: dates?.Enq_Src,
                    Login_Empcode: user?.EMPCODE,
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );

            console.log(result?.data?.Result, "result?.data?.Result")
            setTabledata(result?.data?.Result);
        } catch (error) {
            console.error("Error", error);
        } finally {
            setIsLoading(false);
        }
    };


    const enquiryviewApi11 = async () => {
        setIsLoading(true);
        setShow("2")
        console.log(dates, "date")
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/enquiryreport1`,
                {
                    loc_code: user?.branch,
                    dateFrom: dates?.DATE_FROM,
                    dateTo: dates?.DATE_TO,
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );
            console.log(result?.data?.Result, "result?.data?.Result")
            setTabledata1(result?.data?.Result);
        } catch (error) {
            console.error("Error", error);
        } finally {
            setIsLoading(false);
        }
    };




    const router = useRouter()
    const onRowDoubleClick = async (row: any) => {
        setIsLoading(true)

        console.log(formData, "formDataformData")
        setFormData((prevData) => ({
            ...prevData,
            enq_id: row.Enq_id,
            flag: true,
            excel: false,
            enq_status: row.Enq_Stat
        }));
        router.push("/autovyn/preSales/quotation/newlead");
        // router.replace("/autovyn/incentive/quotation/newenquiry");
        setIsLoading(false)
    };


    const onRowDoubleClick1 = async (row: any) => {
        setIsLoading(true)
        console.log(row.Enq_id, "")
        setFormData((prevData) => ({
            ...prevData,
            enq_id: row.Enq_id,
            excel: true,
            enq_status: row.Enq_Stat
        }));

        router.push("/autovyn/preSales/quotation/newlead");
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
                                <div className="ml-2">Lead Management View</div>
                            </div>
                            <div className="mt-2 sm:mt-0">
                                <Button variant={"save"} className="mr-2" onClick={enquiryviewApi11}>Excel import Data</Button>
                                <Button variant={"print"} onClick={() => { history.back() }}>Back</Button>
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
                    <div className="lg:col-span-2 md:col-span-6 col-span-12">
                        <Eselect
                            h={"9"}
                            title="Status"
                            name="status"
                            initialValue={dates.status}
                            option={status}
                            handleInputChange={handleDateChange}
                        />
                    </div>
                    <div className="lg:col-span-2 md:col-span-6 col-span-12">
                        <Eselect
                            h={"9"}
                            title="Created by"
                            name="dse"
                            initialValue={dates.dse}
                            option={CreatedOpstion}
                            handleInputChange={handleDateChange}
                        />
                    </div>
                    <div className="lg:col-span-2 md:col-span-6 col-span-12">
                        <Eselect
                            h={"9"}
                            title={"Source of enquiry"}
                            name={"Enq_Src"}
                            initialValue={dates.Enq_Src?.toString()}
                            option={Enqsourceoptions}
                            handleInputChange={handleDateChange}
                        />
                    </div>

                    <div className="md:col-span-2 lg:mt-5 mt-2 md:mt-5">
                        <Button variant={"save"} className="mt-1" color="primary" onClick={enquiryviewApi}>show</Button>
                    </div> <div className="col-span-12 lg:col-span-2 md:col-span-6 sm:col-span-6 font-bold px-4 mt-7">
            Total Rows :- {tableCount}
          </div>
                    <div className="col-span-12 -mt-10">
                        {show == "1" ? <DataTable
                            columns={columns}
                            data={tabledata}
                            onRowDoubleClick={onRowDoubleClick}
                            filterPosition="FilterData"
                            numericFilterColumns={[]}
                            onRowCountChange={setTableCount}
                        /> :
                            <DataTable
                                columns={columns1}
                                data={tabledata1}
                                onRowDoubleClick={onRowDoubleClick1}
                                filterPosition="FilterData"
                                numericFilterColumns={[]}
                                onRowCountChange={setTableCount}
                            />
                        }
                    </div>
                </div>
            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    )
}