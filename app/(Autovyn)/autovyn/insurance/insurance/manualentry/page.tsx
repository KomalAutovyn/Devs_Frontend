"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import DataTable from "../../reactTable";
import Swal from "sweetalert2";
import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import Ainput from "../../Input";
import MediumTitle from "@/components/atoms/MediumTitle"
import SelectSearch from "../../Select";


function showSideAlert(message, type) {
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
const option = [
    { value: 'FIRST_YEAR', label: 'FIRST_YEAR' },
    { value: 'SECOND_YEAR_ONWARDS', label: 'SECOND_YEAR_ONWARDS' },
]
const policyoption = [
    { value: 'Comprehensive', label: 'Comprehensive' },
    { value: 'LTB', label: 'LTB' },
    { value: 'SAOD', label: 'SAOD' },
    { value: 'TP only', label: 'TP only' },
]



interface Insurancedetails {
    SRNo: string | null;
    Policy_No: string | null;
    CRE_NAME: string | null;
    Customer_Name: string | null;
    Policy_Due: string | null;
    Registration_No: string | null;
    Engine_No: string | null;
    Chassis_No: string | null;
    Year_Manufacture: string | null;
    Sub_Model: string | null;
    Address1: string | null;
    Address2: string | null;
    Address3: string | null;
    Cust_City: string | null;
    PinCode: string | null;
    Phone_No: string | null;
    MobileNo: string | null;
    Policy_Ren_Type: string | null;
    Policy_Sub_Type: string | null;
    Dealer_Code: string | null;
    TeleCaller: string | null;
    Field_Executive: string | null;
    FollowUpDate: string | null;
    FollowUpTime: string | null;
    Status: string | null;
    Lost_Remark: string | null;
    Premium: string | null;
    Discount: string | null;
    With_Policy: string | null;
    Claim_Coupon: string | null;
    Washing_Coupon: string | null;
    Policy_Issued_Date: string | null;
    Policy_Dispatch_Date: string | null;
    Direct_policy_issued: string | null;
    Format_No: string | null;
    Cheque_No: string | null;
    Cheque_Date: string | null;
    Bank_Name: string | null;
    Mode_Of_Payment: string | null;
    Favour_Of: string | null;
    Coupon_No: string | null;
    Last_Expiry_date: string | null;
    Proposal_No: string | null;
    Delivery_Executive: string | null;
    Delivery_Date: string | null;
    Delivered: string | null;
    Conveyance_Applicable: string | null;
    Cre_Code: string | null;
    Created_By: string | null;
    Due_Date: string | null;
}
const PayoutPending = () => {
    const user = useCurrentUser();
    const initialfinancedetails: Insurancedetails = {
        SRNo: null,
        Policy_No: null,
        CRE_NAME: null,
        Customer_Name: null,
        Policy_Due: null,
        Registration_No: null,
        Engine_No: null,
        Chassis_No: null,
        Year_Manufacture: null,
        Sub_Model: null,
        Address1: null,
        Address2: null,
        Address3: null,
        Cust_City: null,
        PinCode: null,
        Phone_No: null,
        MobileNo: null,
        Policy_Ren_Type: null,
        Policy_Sub_Type: null,
        Dealer_Code: null,
        TeleCaller: null,
        Field_Executive: null,
        FollowUpDate: null,
        FollowUpTime: null,
        Status: null,
        Lost_Remark: null,
        Premium: null,
        Discount: null,
        With_Policy: null,
        Claim_Coupon: null,
        Washing_Coupon: null,
        Policy_Issued_Date: null,
        Policy_Dispatch_Date: null,
        Direct_policy_issued: null,
        Format_No: null,
        Cheque_No: null,
        Cheque_Date: null,
        Bank_Name: null,
        Mode_Of_Payment: null,
        Favour_Of: null,
        Coupon_No: null,
        Last_Expiry_date: null,
        Proposal_No: null,
        Delivery_Executive: null,
        Delivery_Date: null,
        Delivered: null,
        Conveyance_Applicable: null,
        Cre_Code: null,
        Created_By: user?.name || null,
        Due_Date: null
    };
    const [financedetails, setFinancedetails] = useState<Insurancedetails>(initialfinancedetails);
    const handleInputChange = (name, value) => {
        setFinancedetails((prevData) => ({ ...prevData, [name]: value }));
    };

    const validateMobile = (value) => {
        const regex = /^[0-9]{10}$/;
        return regex.test(value);
    };
    const handlesave = async () => {
        console.log(financedetails.MobileNo, "sjssj")
        const isMob = validateMobile(financedetails.MobileNo)
        if (!isMob) {
            showSideAlert("Enter correct Mobile no", "info");
            return;
        }
        try {
            await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/insurance/LeadEntry`,
                financedetails,
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            showSideAlert("DATA Saved SUCCESSFULLY", "success");
            setFinancedetails(initialfinancedetails);
        } catch (err) {
            console.log(err)
            showSideAlert("Error In Saving", "error");

        }
    };
    return (
        <div className="grid grid-cols-12  gap-2">
            <div className=" col-span-12 lg:col-span-10  shadow-signUp rounded-2xl bg-gray-100 dark:bg-primary dark:bg-opacity-10 p-2">
                <div className="rounded-t bg-white dark:bg-dark mb-2 px-6 py-2 sm:flex sm:items-center sm:justify-between sm:gap-4">
                    <MediumTitle text={"Insurance Manual Entry"} />
                    <div className="flex justify-end mt-2 sm:mt-0 gap-x-2">
                        <Button variant={"save"} onClick={handlesave}>
                            Save
                        </Button>
                    </div>
                </div>
                <div className="grid grid-cols-12 gap-4 mt-4">
                    <div className="col-span-12 md:col-span-6 lg:col-span-4 ">
                        <Ainput
                            handleInputChange={handleInputChange}
                            value={financedetails.Policy_No}
                            type={"text"}
                            title="Policy No"
                            name={"Policy_No"}
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-4">
                        <Ainput
                            handleInputChange={handleInputChange}
                            value={financedetails.CRE_NAME}
                            type={"text"}
                            title="CRE NAME"
                            name={"CRE_NAME"}
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-4">
                        <Ainput
                            handleInputChange={handleInputChange}
                            value={financedetails.Customer_Name}
                            type={"text"}
                            title="Customer Name"
                            name={"Customer_Name"}
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-4">
                        <Ainput
                            handleInputChange={handleInputChange}
                            value={financedetails.Policy_Due}
                            type={"date"}
                            title="Policy Due for Renewal"
                            name={"Policy_Due"}
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-4">
                        <Ainput
                            handleInputChange={handleInputChange}
                            value={financedetails.Registration_No}
                            type={"text"}
                            title="Registration No"
                            name={"Registration_No"}
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-4">
                        <Ainput
                            handleInputChange={handleInputChange}
                            value={financedetails.Engine_No}
                            type={"number"}
                            title="Engine No"
                            name={"Engine_No"}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-4">
                        <Ainput
                            handleInputChange={handleInputChange}
                            value={financedetails.Chassis_No}
                            type={"number"}
                            title="Chassis No"
                            name={"Chassis_No"}
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-4">
                        <Ainput
                            handleInputChange={handleInputChange}
                            value={financedetails.Year_Manufacture}
                            type={"number"}
                            title="Year of Manufacture"
                            name={"Year_Manufacture"}
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-4">

                        <Ainput
                            handleInputChange={handleInputChange}
                            value={financedetails.Sub_Model}
                            type={"text"}
                            title="Sub Model"
                            name={"Sub_Model"}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-4">
                        <Ainput
                            handleInputChange={handleInputChange}
                            value={financedetails.Address1}
                            type={"text"}
                            title="Address 1"
                            name={"Address1"}
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-4">
                        <Ainput
                            handleInputChange={handleInputChange}
                            value={financedetails.Address2}
                            type={"text"}
                            title="Address 2"
                            name={"Address2"}
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-4">
                        <Ainput
                            handleInputChange={handleInputChange}
                            value={financedetails.Address3}
                            type={"text"}
                            title="Address 3"
                            name={"Address3"}
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-4">
                        <Ainput
                            handleInputChange={handleInputChange}
                            value={financedetails.Cust_City}
                            type={"text"}
                            title="Customer City"
                            name={"Cust_City"}
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-4">
                        <Ainput
                            handleInputChange={handleInputChange}
                            value={financedetails.PinCode}
                            type={"text"}
                            title="PinCode"
                            name={"PinCode"}
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-4">
                        <Ainput
                            handleInputChange={handleInputChange}
                            value={financedetails.Phone_No}
                            type={"text"}
                            title="Phone No"
                            name={"Phone_No"}
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-4">
                        <Ainput
                            handleInputChange={handleInputChange}
                            value={financedetails.MobileNo}
                            type={"text"}
                            title="Mobile No"
                            name={"MobileNo"}
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-4">
                        <SelectSearch
                            options={option}
                            title="Policy Renewal Type"
                            name={"Policy_Ren_Type"}
                            selectedValue={financedetails.Policy_Ren_Type}
                            handleInputChange={handleInputChange}
                        />

                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-4">
                        <SelectSearch
                            options={policyoption}
                            title="Policy Sub Type"
                            name={"Policy_Sub_Type"}
                            selectedValue={financedetails.Policy_Sub_Type}
                            handleInputChange={handleInputChange}
                        />
                    </div>
                </div>


            </div>
        </div>

    );
};

export default PayoutPending;
