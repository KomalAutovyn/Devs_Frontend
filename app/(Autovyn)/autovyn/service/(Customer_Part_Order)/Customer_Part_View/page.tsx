"use client"
import DataTable from "@/components/Templates/reactTable";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
 
import { useFormData } from "../Context/FormDataContext";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
 

import { Button } from "@/components/ui/button";
import { FaTools } from "react-icons/fa";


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
        // {
        //     Header: "Order status",
        //     Cell: ({ row }) => (
        //         <Button variant={"outline"} onClick={() => handleButtonClick(row.original)} className="h-6  w-20">view</Button>
        //     )
        // },
           { Header: "Advisor Name", accessor: "adv_name" },
        { Header: "Veh.Reg.No.", accessor: "VEHREGNO" },
        { Header: "Model varient", accessor: "variant_label" },
        { Header: "Customer Name", accessor: "CUST_NAME" },
        { Header: "Mobile No.", accessor: "MOBILE" },
        { Header: "email", accessor: "EMAIL" },
        // { Header: "Quantity", accessor: "QTY" },
        // { Header: "Order No.", accessor: "DMS_PART_NO" },
        // { Header: "Status", accessor: "" },
        { Header: "Chassis No.", accessor: "CHASS_NO" },
        // { Header: "Model Group", accessor: "model_label"},
        // { Header: "Description", accessor: "PART_DESC" },
        // { Header: "Part No.", accessor: "PART_NO" },
        // {
        //     Header: "cust.Adu.Pymt",
        //     accessor: "CUST_ADV_PYMT",
        //     align: "right",
        //     Cell: ({ value }) => value != null ? parseFloat(value).toFixed(2) : 'N/A'
        // },
    //  { Header: "Description", accessor: "PART_DESC" },
    //   { Header: "Part No.", accessor: "PART_NO" },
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
    const [isDialogOpen, setIsDialogOpen] = useState(false);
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
                    dateTo:dates?.DATE_TO,
                    user: user?.role1?.includes('6.1.2') ? 99999999 : user?.id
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
        router.replace("/autovyn/service/Customer_Part_Order");
      };
      const onRowDoubleClick = async (row: any) => {
        setIsLoading(true);
    
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/pot_cust/getPOT_CUST_DTL`,
                {
                    TRAN_ID: row.TRAN_ID,
                    user: user?.role1?.includes('6.1.2') ? 99999999 : user?.id
                },
                {
                    headers: { compcode: user?.Comp_Code,name:user?.name},
                }
            );
    
            const originalDataspm = result.data.Result1;
            const originalDataadv = result.data.Result2;
            const totalissue = result.data.totalissue;


            originalDataadv.forEach(item2 => {
                // Find the matching item in the first array by Adv_Part_Req
                const match = totalissue.find(item1 => item1.Adv_Part_Req === item2.Adv_Part_Req);
                
                // If a match is found and total_issue_qty is not null, update Qty_Issue
                if (match && match.total_issue_qty !== null) {
                    item2.Qty_Issue = match.total_issue_qty;
                }
            });

            console.log(result, " Original DataOriginal DataOriginal DataOriginal DataOriginal Data");
    
            setFormData({
                ...row,
                flag: true,
                POT_CUST_DTL: originalDataadv,
                COPYDTL: originalDataspm,
            });
        } catch (error) {
            console.error("Error", error);
        } finally {
            setIsLoading(false);
            router.replace("/autovyn/service/Customer_Part_Order");
        }
    };
    
    
    
    
    


    const handleButtonClick =async (rowData) => {
        // console.log(rowData,"rowadat");
         try {
                const result = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/pot_cust/getPOT_CUST_DTL`,
                    {
                       TRAN_ID:rowData.TRAN_ID
                    },
                    {
                        headers: { compcode: user?.Comp_Code,name:user?.name},
                    }
                );
                const data=result.data.Result
                console.log(data,"data")
                setFormData({...rowData  ,POT_CUST_DTL:data})
            } catch (error) {
                console.error("Error", error);
            }
           
        setIsDialogOpen(true)
        console.log("formdata", formData);
    };
 
    return (
        <div>
            <div>
                <div className="md:col-span-12 gap-2">
                <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                {" "}
                <FaTools size={34} className="" />
                <div className="ml-4">Customer Order View</div>
              </div>
              <div className="flex">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  back
                </Button>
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
                            filterPosition="FilterData"
                            numericFilterColumns={[]}
                        />
                    </div>
                </div>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="w-full dark:bg-primaryop bg-off  max-w-screen-md xs:h-auto  overflow-y-scroll">
                    <DialogHeader>
                        <DialogTitle className="mt-2 ml-3 flex "> <DialogTitle>Order Status</DialogTitle></DialogTitle>
                        <hr className="bg-body-color mx-2" />
                        <DialogDescription>
                        <div style={{ maxHeight: "500px", overflowY: "scroll" }} className="grid grid-cols-12  gap-2 p-4">
        <div className="font-semibold uppercase  col-span-12">
        <table className="w-full border-collapse border border-gray-300">
  <thead className="dark:bg-primary bg-white dark:bg-opacity-10 shadow">
    <tr>
      <th className="border border-gray-300  text-ellipsis whitespace-nowrap  w-20 text-xs p-2">Sr No.</th>
      <th className="border border-gray-300  text-ellipsis whitespace-nowrap  w-full text-xs p-2">Part No.</th>
      <th className="border border-gray-300  text-ellipsis whitespace-nowrap  w-full text-xs p-2"> Part Order No</th>
      <th className="border border-gray-300  text-ellipsis whitespace-nowrap  w-full text-xs p-2"> Part Order Date</th>
      <th className="border border-gray-300  text-ellipsis whitespace-nowrap  w-full text-xs p-2"> Order Status</th>
      <th className="border border-gray-300  text-ellipsis whitespace-nowrap  w-full text-xs p-2">Order Status Update Date</th>
      </tr>
  </thead>
  <tbody>
    {formData?.POT_CUST_DTL && formData?.POT_CUST_DTL.map((item, index) => (
      <tr key={index}>
        <td className="border border-gray-300  w-20 text-[14px] px-1">{item.SNo}</td>
        <td className="border border-gray-300  w-full text-[14px] px-1">{item.PART_NO}</td>
        <td className="border border-gray-300  w-full text-[14px] px-1">{item.ORDER_NO}</td>
        <td className="border border-gray-300  w-full text-[14px] px-1">{item.ORDER_DATE}</td>
        <td className="border border-gray-300  w-full text-[14px] px-1">{item.DMS_ORDER_STATUS}</td>
        <td className="border border-gray-300  w-full text-[14px] px-1">{item.STATUS_DATE}</td>
        
      </tr>
    ))}
  </tbody>
               </table>

      </div>
      </div>
                        </DialogDescription>
                    </DialogHeader>
                </DialogContent>
            </Dialog>
            <HashloaderComponent isLoading={isLoading} />
            
        </div>
    )
}
 
