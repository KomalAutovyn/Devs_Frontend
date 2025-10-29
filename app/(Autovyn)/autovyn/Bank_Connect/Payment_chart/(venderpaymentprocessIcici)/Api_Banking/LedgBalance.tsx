"use client"
import { useRef, useState, useEffect } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import axios from "axios";
import DataTable from "../vendortable";
// import DataTable from "../../../expense/(ExpenseManagement)/viewExpense/_approverTable";

const LedgBalance = ({ rowData, Auth, dates1 }) => {
    const [loading, setLoading] = useState(false);
    const [fetchingAccount, setFetchingAccount] = useState(rowData);
    const user = useCurrentUser();
    const [Message, setMessage] = useState({});
    const [tabledataStatement, setTabledataStatement] = useState([]);
    const hasFetchedInitially = useRef(false); // To prevent double fetch

    const [dates, setDates] = useState(dates1);
    const columns2 = [
        {
            Header: "Acnt_id",
            accessor: "Acnt_id",
            Hidden: true,
            HeaderAlign: "center",
        },
        {
            Header: "Date",
            accessor: "Acnt_Date",
            Cell: ({ value }) =>
                value ? new Date(value).toISOString().split("T")[0] : " ",
            HeaderAlign: "center",
        },
        {
            Header: "Vch type",
            accessor: "Book_name",
            Cell: ({ value }) => (value == null ? " " : value),
            HeaderAlign: "center",
        },
        {
            Header: "Vch No",
            accessor: "Acnt_No",
            Cell: ({ value }) => (value == null ? " " : value),
            HeaderAlign: "center",
        },
        {
            Header: "Vch Ref",
            accessor: "Bill_Ref",
            Cell: ({ value }) => (value == null ? " " : value),
            HeaderAlign: "center",
        },
        {
            Header: "Branch Name",
            accessor: "branch_Name",
            Cell: ({ value }) => (value == null ? " " : value),
            HeaderAlign: "center",
        },
        {
            Header: "Ledger Name",
            accessor: "Ledg_name",
            Cell: ({ value }) => (
              <div className="w-[160px] truncate">{value == null ? " " : value}</div>
            ),
            headerClassName: "w-[160px]",
            HeaderAlign: "center",
          },
        {
            Header: "Debit",
            accessor: "Debit",
            Cell: ({ value }) => (value == null ? " " : parseFloat(value).toFixed(2)),
            className: "right-align",
            HeaderAlign: "center",
        },
        {
            Header: "Credit",
            accessor: "Credit",
            Cell: ({ value }) => (value == null ? " " : parseFloat(value).toFixed(2)),
            className: "right-align",
            HeaderAlign: "center",
        },
        {
            Header: "Ledger Narration",
            accessor: "Ledg_Narr",
            Cell: ({ value }) => (
                <div className="w-[190px] truncate">{value == null ? " " : value}</div>
              ),
              headerClassName: "w-[190px]",
              HeaderAlign: "center",
        },
        {
            Header: "Created by",
            accessor: "User_Name",
            Cell: ({ value }) => (value == null ? " " : value),
            HeaderAlign: "center",
        },
    ];
    const checkLiveStatement = async () => {
        setTabledataStatement([]);
        try {
            setLoading(true);

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL_BANK}/vendorpayprocess/Daybookpost`,
                {
                    loc_code: user?.branch,
                    dateFrom: dates.DATE_FROM,
                    dateTo: dates.DATE_TO,
                    LEDGCODE: fetchingAccount.Ledg_Ac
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
                setMessage(result.data.Op_cl);
            }
        } catch (error) {
            setTabledataStatement([]);
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (hasFetchedInitially.current == false) {
            hasFetchedInitially.current = true;
            checkLiveStatement();
        }
    }, [])
    const handleDateChange = (name: any, value: any) => {
        setDates((prevData) => ({
            ...prevData,
            [name]: value?.toString(),
        }));
    };

    return (
        <div className="grid grid-cols-12 gap-2 pb-4 rounded-lg p-2" id="pdfContent">
            <div className="md:col-span-2 sm:col-span-6 flex items-end col-span-6">
                <Ainput title="DATE FROM" type="date" name="DATE_FROM" value={dates.DATE_FROM} handleInputChange={handleDateChange} redlabel={""} />
            </div>
            <div className="md:col-span-2 sm:col-span-6 flex items-end col-span-6">
                <Ainput title="DATE TO" type="date" name="DATE_TO"
                    value={dates.DATE_TO}
                    handleInputChange={handleDateChange}
                    redlabel={""}
                />
            </div>
            <div className="md:col-span-2 sm:col-span-6 flex items-end col-span-4">
                <Button variant={"save"} onClick={checkLiveStatement} className="w-[100px]" loading={loading} disabled={loading}>
                    Show
                </Button>
            </div>
            <div className="col-span-12">
                <DataTable
                    columns={columns2}
                    data={tabledataStatement}
                    key={JSON.stringify(tabledataStatement)}
                    onRowDoubleClick={() => { }}
                    height={"400px"}
                    check={undefined}
                    setsellectedrowdata={undefined}
                    handleapprove={undefined}
                    handlereject={undefined}
                    selectValue={undefined}
                    texta={undefined}
                    status={undefined}
                    filterPosition="FilterData"
                    numericFilterColumns={["Debit", "Credit"]} 
                />

            </div>
            <div className="col-span-12 grid md:grid-cols-4 gap-2 grid-cols-1 mt-3">
                {/* <strong className="text-exit">{JSON.stringify(Message)}</strong> */}
                <div className="text-center shadow shadow-dark font-semibold bg-[#ffffff] dark:bg-primary/10">Opening: {Message?.Opening ? Message?.Opening : 0}</div>
                <div className="text-center shadow shadow-dark font-semibold bg-[#ffffff] dark:bg-primary/10">Debit: {Message?.Debit ? Message?.Debit : 0}</div>
                <div className="text-center shadow shadow-dark font-semibold bg-[#ffffff] dark:bg-primary/10">Credit: {Message?.Credit ? Message?.Credit : 0}</div>
                <div className="text-center shadow shadow-dark font-semibold bg-[#ffffff] dark:bg-primary/10">Closing: {Message?.Closing ? Message?.Closing : 0}</div>
            </div>
        </div>
    );
};

export default LedgBalance;
