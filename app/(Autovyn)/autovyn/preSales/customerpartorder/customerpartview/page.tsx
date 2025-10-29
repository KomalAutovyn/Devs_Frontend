"use client"
import DataTable from "@/components/Templates/reactTable";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import { useFormData } from "../Context/FormDataContext";




export default function page() {
    const [tabledata, setTabledata] = useState([]);

    const PRIORITY = [
        { value: "1", label: "Low" },
        { value: "2", label: "Medium" },
        { value: "3", label: "High" },
    ];
    
    // Function to get the priority label from the value
    const getPriorityLabel = (value) => {
        const priority = PRIORITY.find(p => p.value === value);
        return priority ? priority.label : "Unknown";
    };
    
    // Define your columns configuration
    const columns = [
        { Header: "Sr.no", accessor: "TRAN_ID" },
        { Header: "Veh.Reg.No.", accessor: "VEHREGNO" },
        { Header: "Model varient", accessor: "variant_label" },
        { Header: "Customer Name", accessor: "CUST_NAME" },
        { Header: "Mobile No.", accessor: "MOBILE" },
        { Header: "email", accessor: "EMAIL" },
        { Header: "Quantity", accessor: "QTY" },
        { Header: "Order No.", accessor: "DMS_PART_NO" },
        { Header: "Status", accessor: "" },
        { Header: "Chassis No.", accessor: "CHASS_NO" },
        // { Header: "Model Group", accessor: "model_label"},
        { Header: "Description", accessor: "PART_DESC" },
        { Header: "Part No.", accessor: "PART_NO" },
        { Header: "cust.Adu.Pymt", accessor: "CUST_ADV_PYMT" },
        {
            Header: "priority",
            accessor: "PRIORITY",
            Cell: ({ value }) => getPriorityLabel(value)  
        },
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

    const {formData,setFormData}=useFormData()
    const [isLoading, setIsLoading] = useState(false);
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
                `${process.env.NEXT_PUBLIC_URL}/pot_cust/getsavedata`,
                {
                    loc_code: user?.branch,
                    dateFrom:dates?.DATE_FROM,
                    dateTo:dates?.DATE_TO
                },
                {
                    headers: { compcode: user?.Comp_Code,name:user?.name},
                }
            );
            console.log(result,"rrrrrrr");
            setTabledata(result.data.Result)
        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
          }
    };





    const router = useRouter()
    const handleBack = () => {
        router.replace("/autovyn/service/customerpartorder/customerpartorder");
      };


    const onRowDoubleClick =  (row: any) => {
        setIsLoading(true)
        setFormData({...row,flag:true})
        router.replace("/autovyn/service/customerpartorder/customerpartorder");
        setIsLoading(false)
    };


    return (
        <div>
            <div>
                <div className="md:col-span-12 gap-2">
                    <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                                <div className="ml-2">Customer Order View</div>
                            </div>
                            <div className="mt-2 sm:mt-0">
                                <Button variant="print"  onClick={handleBack} >back</Button>
                                {/* <Button variant="print"  onClick={()=>{console.log(formData,"formfagh")}} >check</Button> */}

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
                    <div className="col-span-12">
                        <DataTable
                            columns={columns}
                            data={tabledata}
                            onRowDoubleClick={onRowDoubleClick}
                        />
                    </div>
                </div>
            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    )
}
 
