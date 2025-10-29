"use client"
import { useRef, useState, useEffect } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Fselect from "@/components/atoms/Fselectuser";
import Ainput from "@/components/atoms/Input";
import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import axios from "axios";
// import { useState, useEffect } from "react";
const AccountStatementFetcher = ({ accounts, Auth, selectedAcc }) => {
    const [loading, setLoading] = useState(false);
    const [fetchingAccount, setFetchingAccount] = useState(accounts?.map((item) => ({ value: item.ACCOUNTNO?.toString(), label: item.ACCOUNTNO?.toString() })));
    const user = useCurrentUser();
    const [Message, setMessage] = useState("Click on Show to fetch live statement");
    const [tabledataStatement, setTabledataStatement] = useState([]);
    const hasFetchedInitially = useRef(false); // To prevent double fetch

    const [dates, setDates] = useState({
        DATEFROM: new Date().toISOString().slice(0, 10),
        DATETO: new Date().toISOString().slice(0, 10),
        ACCOUNTNO: selectedAcc?.toString(),
        BALANCE: 0,
        TimeStamp: '',
    });
    const columns2 = [
        { Header: "Date", accessor: "TXN_DATE", },
        { Header: "Transaction", accessor: "TXN_NO" },
        { Header: "Debit", accessor: "Debit" },
        { Header: "Credit", accessor: "Credit" },
        { Header: "Balance", accessor: "BALANCE" },
        { Header: "Remarks", accessor: "REMARKS" },
    ];
    const checkLiveStatement = async () => {
        setTabledataStatement([]);
        try {
            setLoading(true);

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL_BANK}/vendorpayprocess/GetStatement`,
                {
                    Account_No: dates.ACCOUNTNO,
                    DATE_FROM: dates.DATEFROM,
                    DATE_TO: dates.DATETO,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        authorization111: Auth.ABCD,
                    },
                }
            );

            if (result.status === 200) {
                setTabledataStatement(result.data.data ? result.data.data : []);
            }
        } catch (error) {
            setTabledataStatement([]);
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
            setMessage("");
        }
    };

    const handleDateChange = (name: any, value: any) => {
        setDates((prevData) => ({
            ...prevData,
            [name]: value?.toString(),
        }));
    };

    useEffect(() => {
        if (!hasFetchedInitially.current) {
            hasFetchedInitially.current = true;
            checkLiveStatement();
        }
        setMessage("Click on Show to fetch live statement");
        setTabledataStatement([]);

    }, [dates.ACCOUNTNO]); // Runs only once when the component mounts

    return (
        <div className="grid grid-cols-12 gap-2 pb-4 rounded-lg p-2" id="pdfContent">
            <div className="md:col-span-2 sm:col-span-6 flex items-end col-span-6">
                <Ainput title="DATE FROM" type="date" name="DATEFROM" value={dates.DATEFROM} handleInputChange={handleDateChange} />
            </div>
            <div className="md:col-span-2 sm:col-span-6 flex items-end col-span-6">
                <Ainput title="DATE TO" type="date" name="DATETO" value={dates.DATETO} handleInputChange={handleDateChange} />
            </div>
            <div className="md:col-span-3 sm:col-span-6 flex items-end col-span-8">
                <Fselect title="Account No" option={fetchingAccount} handleInputChange={handleDateChange} initialValue={dates.ACCOUNTNO?.toString()} name={"ACCOUNTNO"} />
            </div>
            <div className="md:col-span-2 sm:col-span-6 flex items-end col-span-4">
                <Button variant={"save"} onClick={checkLiveStatement} className="w-[100px]" loading={loading} disabled={loading}>
                    Show
                </Button>
            </div>
            <div className="col-span-12">
                <DataTable columns={columns2} data={tabledataStatement} key={JSON.stringify(tabledataStatement)} onRowDoubleClick={() => { }} title={undefined} />
            </div>
            <div className="col-span-12">
                <strong className="text-exit">{Message}</strong>
            </div>
        </div>
    );
};

export default AccountStatementFetcher;
