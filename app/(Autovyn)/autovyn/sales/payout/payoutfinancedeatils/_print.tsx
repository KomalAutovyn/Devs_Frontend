import { useCurrentUser } from '@/app/hooks/use-current-user';
import axios from 'axios';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';

const Print = ({ financedetails }) => {

    const [dateTime, setDateTime] = useState(new Date().toLocaleString('en-US', { day: '2-digit', month: 'short', year: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true }));

    useEffect(() => {
        const interval = setInterval(() => {
            setDateTime(new Date().toLocaleString('en-US', { day: '2-digit', month: 'short', year: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true }));
        }, 1000);

        return () => clearInterval(interval);
    }, []);
    const formatDate = (dateString) => {
        const dateObj = new Date(dateString);
        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        return `${day} ${month} ${year}`;
    };
    return (
        <div className="p-4  text-xs bg-white">
            {dateTime}
            <div className="min-w-full border-collapse border  border-body-color  justify-between flex items-center gap-x-4">
                <div className="items-center justify-center">

                    <Image src={"/logo.png"} alt='logo' height={50} width={50} />
                </div>
                <div className="capitalize text-xs items-center justify-center text-center">VIPUL MOTORS PVT.LTD. <br />
                    GR. NOI-AARZA-SAL<br />

                    AARZA SQUARE -1, SHOP NO. 1,2,3,4,5,6,7,8,9 &10, GREATER NOIDA(W)<br />

                    UTTAR PRADESH<br />

                    201009 <br /></div>
                <div className="">

                    <Image src={"/maruti.png"} alt='logo' height={50} width={150} />
                </div>
            </div>
            <table className="min-w-full border-collapse border border-body-color bg-white">
                <thead className='hidden'>
                    <tr>
                        <th ></th>
                        <th ></th>
                    </tr>
                </thead>
                <tbody >
                    <tr style={{ width: '40%' }}>
                        <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Customer Name:</td>
                        <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.customer_name}</td>
                    </tr>
                    <tr>
                        <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Customer ID:</td>
                        <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.customer_id}</td>
                    </tr>
                    <tr>
                        <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Invoice Number:</td>
                        <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.inv_no}</td>
                    </tr>
                    <tr>
                        <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">VIN:</td>
                        <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.vin}</td>
                    </tr>
                    <tr>
                        <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Branch:</td>
                        <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.BranchName}</td>
                    </tr>
                    <tr>
                        <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Financier/HYP:</td>
                        <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.financer}</td>
                    </tr>

                    <tr>
                        <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Finance Type:</td>
                        <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.Loan_typeName}</td>
                    </tr>
                    <tr>
                        <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Finance Do Number:</td>
                        <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.fin_dono}</td>
                    </tr>
                    <tr>
                        <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Finance Do Date:</td>
                        <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">
                            {financedetails.fin_do_date ? formatDate(financedetails.fin_do_date) : ''}

                        </td>
                    </tr>
                    <tr>
                        <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Finance Do Amount:</td>
                        <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.fin_doamt}</td>
                    </tr>
                    <tr>
                        <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Finance Payment Received:</td>
                        <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.fin_paymt_recd}</td>
                    </tr>

                    <tr>
                        <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Finance Payment Received Date:</td>

                        <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.finpaymtrec_date ? formatDate(financedetails.finpaymtrec_date) : ''}</td>
                    </tr>
                    <tr>
                        <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Loan Account Number:</td>
                        <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.loan_account_number}</td>
                    </tr>
                    <tr>
                        <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Loan Amount:</td>
                        <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.loan_amount}</td>
                    </tr>
                    <tr>
                        <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">MSSF ID:</td>
                        <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.mssf_id}</td>
                    </tr>
                    <tr>
                        <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Los:</td>
                        <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.losNo}</td>
                    </tr>

                    <tr>
                        <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">ROI:</td>
                        <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.roi}</td>
                    </tr>
                    <tr>
                        <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Tenure Month:</td>
                        <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.tendermonth}</td>
                    </tr>
                    <tr>
                        <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Payout % Tentative</td>
                        <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.payoutpertentative}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default Print;
