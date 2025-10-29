
"use client";

import React, { useState, useEffect } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import SmallTitle from "@/components/atoms/smallTitle";
import DataTable from "@/components/Templates/reactTable";
import HashloaderComponent from "@/components/Templates/hashloader";
import { FaMoneyCheckAlt } from 'react-icons/fa'; //
import { FaFileInvoice } from 'react-icons/fa';
import { MdAccountCircle } from "react-icons/md";


const formatDate = (dateString: any) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
};

// Define your columns

const columns = [
    { Header: "Voucher No", accessor: "Acnt_No" },
    {
        Header: "Voucher Date",
        accessor: "acnt_date",
        Cell: ({ value }) => formatDate(value),
    },
    { Header: "Book Name", accessor: "Book_Name" },
    { Header: "Party Name", accessor: "ledg_ac2Name" },
    { Header: "Bank Name", accessor: "ledg_AcName" },
    {
        Header: "Amount",
        accessor: "post_amt",
        align: "right",
        Cell: ({ value }) => (value != null ? Number(value).toFixed(2) : "0.00"),
    },
    { Header: "Party Mob No", accessor: "Party_WA" },
    { Header: "Payment Type", accessor: "Pymt_Type_Name" },
    { Header: "Payment Sub-Type", accessor: "Sub_Pymt_Type_Name" },
    { Header: "Department", accessor: "Department_Name" },
    { Header: "Location Code", accessor: "Loc_Code" },

 

]; 







const PaymentVoucherPage = () => {
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const user = useCurrentUser();




    useEffect(() => {
        // Fetch your data from an API or use a static array
        // Replace this with your actual data fetching logic
        const showapi = async () => {
            setIsLoading(true);
            try {
                const result = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/Accounts/VoucherViewDtl`,
                    {
                        Loc_code: user?.branch,
                    },
                    {
                        headers: { compcode: user?.Comp_Code, name: user?.name },
                    }
                );
                console.log(result.data.Result, "result.data.Result");


                setData(result.data.Result);
            } catch (error) {
                console.error("Error", error);
            } finally {
                setIsLoading(false);
            }
        };

        showapi();
    }, []);

    const router = useRouter();

    const doubleclick = async (row) => {
        setIsLoading(true)
        router.push(`/autovyn/account/PaymentVoucher?ACNTID=${row?.Acnt_id}`);
    };


    return (
        <div className="grid grid-cols-12">
            <div className="col-span-12 gap-2 shadow-lg rounded-xl">
            <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
    <div className="flex items-center">
      <MdAccountCircle size={34} className="mt-1" title="Payment Voucher" />
      <MediumTitle text="Payment Request View" />
    </div>
    <Button variant="print" onClick={()=>history.back()}>
      Back
    </Button>
  </div>
</div>

            </div>
            <div className="col-span-12 mt-2 p-2 rounded bg-white items-center shadow dark:bg-primary dark:bg-opacity-10">
                <div>

                    {/* <PaginatedTable columns={columns} data={data} onRowDoubleClick={doubleclick} /> */}
                    <div className="md:col-span-12">
                        <DataTable
                            columns={columns}
                            data={data}
                            onRowDoubleClick={doubleclick}
                            filterPosition="FilterData"
                            numericFilterColumns={[]}
                            height={400}
                        />
                    </div>
                </div>
            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    );
};

export default PaymentVoucherPage;
