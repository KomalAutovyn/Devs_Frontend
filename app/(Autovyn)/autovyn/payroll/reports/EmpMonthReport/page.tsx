
"use client";

import Acheckbox from "@/components/atoms/Checkbox";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import { RxCross1 } from "react-icons/rx";
import { useEffect, useState } from "react";
import { BsCurrencyRupee } from "react-icons/bs";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import { Checkbox } from "antd";
import Swal from "sweetalert2";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import HashloaderComponent from "@/components/Templates/hashloader";
import Eselect from "@/components/atoms/Eselect";
import DataTable from "@/components/Templates/reactTable";
import { FaTools, FaUsers } from "react-icons/fa";
 


const months = [
    { Header: "Department", accessor: "Department" },
    { Header: "January", accessor: "January" },
    { Header: "February", accessor: "February" },
    { Header: "March", accessor: "March" },
    { Header: "April", accessor: "April" },
    { Header: "May", accessor: "May" },
    { Header: "June", accessor: "June" },
    { Header: "July", accessor: "July" },
    { Header: "August", accessor: "August" },
    { Header: "September", accessor: "September" },
    { Header: "October", accessor: "October" },
    { Header: "November", accessor: "November" },
    { Header: "December", accessor: "December" },
];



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

const Page = () => {
    const user=useCurrentUser()
  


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
    const [currentDate, setCurrentDate] = useState(getCurrentDate());
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [branchdata, setBranchdata] = useState([]);
    const [TableData, setTableData] = useState([]);
    const [formData, setFormData] = useState({
        Date:currentDate,Order_No:"",Br_Code:String(user?.branch)
             });
 
    const handleInputChange = (name,value) => {
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
        };
  
        useEffect(()=>{
            getdata() 
    },[])


    const getdata = async () => {
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Emp_Exit/finddepart`,
                {
         
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            console.log(response, "Data fatch successfully.");
            setTableData(response.data.data.DIVISION)
        } catch (error) {
            console.log("Error saving data:", error.response?.data || error.message);
        }
    };

 

  

 


const onDoubleClicked = (row) => {
     console.log(row,"hhhhh")
  }
    return (
        <>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
        <div className="flex flex-col sm:flex-row items-center justify-between py-1">
          <h1 className="flex items-center gap-2 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
            <FaUsers  size={34}  className="text-gray-700 dark:text-white" />
             EMPLOYEE MONTHWISE REPORT 
          </h1>
          <div className="flex flex-wrap gap-x-2">
            <Button variant={"print"} onClick={() => window.history.back()}>
              Back
            </Button>
     
            {/*
            <Button variant={"save"}>Apply Purchase Request</Button>
            <Button variant={"update"} onClick={Printdata}>
              Print
            </Button>
            */}
          </div>
        </div>
      </div>
    {/* <div className="grid grid-cols-12  p-2  gap-2 dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-xl">
 
    <div className="lg:col-span-3 md:col-span-3 col-span-12">
        <Ainput 
        title="Date" 
        type="date" 
         name="Date" 
         value={formData.Date}
         handleInputChange={handleInputChange}></Ainput>
    </div> 
    <div className="lg:col-span-3 md:col-span-3 col-span-12">
        <Eselect h={'9'}
         title="Branch"
          option={filteredBranchData} 
           name="Br_Code"
            initialValue={formData.Br_Code}
            handleInputChange={handleInputChange}></Eselect>
    </div>
    <div className="lg:col-span-3 md:col-span-3 col-span-12 lg:mt-6 md:mt-6 mt-2">
       <Button variant={'save'} onClick={getdata}>Show Report</Button>
    </div>
 

  
    
       </div> */}
       <div className="grid grid-cols-12 p-2 mt-1 gap-2 dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-xl">
       <div className="col-span-12">
        <DataTable data={TableData} onRowDoubleClick={onDoubleClicked} columns={months}             filterPosition="FilterData"
                            numericFilterColumns={[]}> </DataTable> 
    </div>
       </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="w-full dark:bg-primaryop bg-off  max-w-screen-md xs:h-auto  overflow-y-scroll">
                    <DialogHeader>
                        <DialogTitle className="mt-2 ml-3 flex "> <DialogTitle>Please Fill the OTP</DialogTitle></DialogTitle>
                        <hr className="bg-body-color mx-2" />
                        <DialogDescription>
                    
                        </DialogDescription>
                    </DialogHeader>
                </DialogContent>
            </Dialog>
            <HashloaderComponent isLoading={isLoading} />
        </>
    );
};

export default Page;
