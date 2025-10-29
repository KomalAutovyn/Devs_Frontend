"use client"
import React, { useEffect, useState } from 'react'
import AccountBalanceFetcher from './Account';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import { useCurrentUser } from '@/app/hooks/use-current-user';

const page = () => {
    const accountNumbers = ["123456", "789012", "345678"]; // Replace with real account numbers

    const Router = useRouter();
    const baseUrl = process.env.NEXT_PUBLIC_URL_BANK;
    const [Auth, setAuth] = useState({})
    const user = useCurrentUser();
    const [TransferFrom, setTransferFrom] = useState([]);

    const userapi = async () => {
        try {
            const result = await axios.post(`${baseUrl}/vendorpayprocess/FindUser`,
                {
                    EMPCODE: user?.EMPCODE,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                    },
                }
            );

            if (result.data.status) {
                setAuth((prev) => ({
                    ...prev,
                    ...result.data.data
                }));

            } else {
                Swal.fire({
                    icon: "error",
                    title: `You are Not Verified Please try again later`,
                    text: " ...",
                }).then(() => {
                    // Router.push('/');
                });
            }
        }
        catch (error) {
            Swal.fire({
                icon: "error",
                title: `You are Not Verified Please try again later`,
                text: " ...",
            }).then(() => {
                // Router.push('/');
            });
            console.error("Error fetching data:", error);
        }
    }
    const FindAll = async () => {
        try {
            const result = await axios.post(
                `${baseUrl}/vendorpayprocess/FindAllDataForselfTransfer`,
                {
                    loc_code: user?.branch,
                    Type: "SELF_BANK"
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        authorization111: Auth.ABCD
                    },
                }
            );

            console.log(result.data, "result.data");
            setTransferFrom(result.data?.data?.TransferfromData[0]);
        } catch (error) {
            console.error("Error occurred while making the get request:", error);
        }
    };
    useEffect(() => {
        userapi();
    }, []);
    useEffect(() => {
        if (Auth?.ABCD) {
            FindAll();
        }
    }, [Auth, user?.branch]);
    return (
        <div className="p-4">
            <AccountBalanceFetcher accounts={TransferFrom} Auth={Auth} />
        </div>
    );

}

export default page
