"use clicent";
import Einput from "@/components/atoms/Einput";
import Eselect from "@/components/atoms/Eselect";
import SmallTitle from "@/components/atoms/smallTitle";
import axios from "axios";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import SelectSearch from "@/components/atoms/Select";
import { useFormData } from "./Context/FormDataContext";
import { EButton } from "@/components/atoms/Ebutton";
import Financeform from "../payout/_finance";

export default function Exchange({DropDownData, UTD}) {
  console.log(DropDownData,'DropDownData')
  const user = useCurrentUser();
  const [ShowFinPayout, setShowFinPayout] = useState(false);
  const [rowdata, setRowdata] = useState({});
  const [Financiar, setFinanciar] = useState([]);
  const [branch, setBranch] = useState([]);
  const [FinType, setFinType] = useState([]);
  const { formData, setFormData } = useFormData();
  // const [formData, setFormData] = useState({
  //   Customer_Name: "",
  //   Finc_HYP: "",
  //   Branch: "",
  //   Fin_Do_Amt: "",
  //   Fin_PF_Chang: "",
  //   Veh_Code: "",
  //   Color: "",
  //   VIN: "",
  //   Chass_No: "",
  //   Engine_No: "",
  //   DSE: "",
  //   ERF_DSE: "",
  //   DSE_TL: "",
  //   ERP_TL: "",
  //   Payout_Age: "",
  //   Fin_Payout: "",
  //   Gst_Amt: "",
  //   Total_fin_pay: "",
  //   Lon_Disb_Stat: "",
  //   Bank_Name: "",
  //   Account_No: "",
  //   Received_Amt: "",
  //   Credit_Ref: "",
  //   Remark: "",
  // });

  const handleinput = (name: any, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const AddBranch = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/Masters`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
      setBranch(result.data.branch);
      setFinanciar(DropDownData?.SALE_FINANCIER)
      setFinType(DropDownData?.SALE_FIN_TYPE)
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    AddBranch();
  }, []);

  const DisburshmentStatus = [
    { value: "0", label: "Yes" },
    { value: "1", label: "No" },
  ];

  const FinPayoutData = async () => {
    setShowFinPayout(true);
  };


  const RowData = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/searchfinanceapprove`,
        {
          Tran_Id: UTD,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
      const mergedData = { ...result.data.icm_mst[0], ...result.data.icm_ext[0], ...result.data.newcar[0] };
      console.log(mergedData, "mergedData")
      setFinanciar(mergedData.Fin_Code)
      setBranch(mergedData.Loc_Code)
      setFinType(mergedData.Pymt_Mode)
      setRowdata(mergedData);

    } catch (err) {
      console.log(err)

    }

  };

  useEffect(()=>{
    RowData()
  },[UTD])


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
          {
            multi_loc: user?.branch,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
            },
          }
        );
        setFormData((prevData) => ({
          ...prevData,
          Financer: response.data.financer,
          Branch: response.data.branch1,
          fintype: response.data.fintype,
        }));
      } catch (err) {
        console.log(err)
      }
    };
      fetchData();
  }, [UTD]);


  return (
    <div>
      {/* <div className="grid grid-cols-12 gap-2">
        <div className="col-span-12 lg:col-span-6 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Customer Name"
            name="Ledg_Name"
            value={formData.IcmMst?.Ledg_Name}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6 ">
          <Einput
            type="text"
            title="Financer/HYP/HP"
            name="DMS_FINANCIER"
            value={formData.IcmMst?.DMS_FINANCIER}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6 ">
                <Einput
            type="text"
            title="Branch"
            name="Br_Code"
            value={formData.IcmMst?.Br_Code}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-2 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Fin. Do Amt"
            name="Fin_Do_Amt"
            value={formData?.Fin_Do_Amt}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-1 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Pf Charges"
            name="Fin_Do_Amt"
            value={formData?.Fin_Do_Amt}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-2 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Type of Loan"
            name="Fin_Do_Amt"
            value={formData?.Fin_Do_Amt}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-1 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Fin. DO Amt."
            name="Fin_Do_Amt"
            value={formData?.Fin_Do_Amt}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Veh. Group/Code"
            name="Veh_Code"
            value={formData?.Veh_Code}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
           <Einput
            type="text"
            title="Color"
            name="Color"
            value={formData?.Color}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
           <Einput
            type="text"
            title="VIN"
            name="Color"
            value={formData?.Color}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Chassis No"
            name="Chass_No"
            value={formData?.Chass_No}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Engine No."
            name="Engine_No"
            value={formData?.Engine_No}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
           <Einput
            type="text"
            title="DMS DSE"
            name="DSE"
            value={formData?.DSE}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="ERF DSE"
            name="ERF_DSE"
            value={formData?.ERF_DSE}
            handleInputChange={handleinput}
          />
          
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
           <Einput
            type="text"
            title="DSE TL"
            name="DSE_TL"
            value={formData?.DSE_TL}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="ERP TL"
            name="ERP_TL"
            value={formData?.ERP_TL}
            handleInputChange={handleinput}
          />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-2 p-1">
        <div className="col-span-12 ">
          <SmallTitle text={"Fill By Finance Team"} />
          <hr></hr>
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Payout % Age"
            name="Payout_Age"
            value={formData?.Payout_Age}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Fin Payout"
            name="Fin_Payout"
            value={formData?.Fin_Payout}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Gst Amt"
            name="Gst_Amt"
            value={formData?.Gst_Amt}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Total Fin. Payout"
            name="Total_fin_pay"
            value={formData?.Total_fin_pay}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Eselect
            title="Loan Disbursement Status"
            option={DisburshmentStatus}
            name="Lon_Disb_Stat"
            initialValue={formData?.Lon_Disb_Stat}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Bank Name"
            name="Bank_Name"
            value={formData?.Bank_Name}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Account No"
            name="Account_No"
            value={formData?.Account_No}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Received Amount"
            name="Received_Amt"
            value={formData?.Received_Amt}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Credit Ref"
            name="Credit_Ref"
            value={formData?.Credit_Ref}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-9 md:col-span-12 sm:col-span-12">
          <Einput
            type="text"
            title="Remark"
            name="Remark"
            value={formData?.Remark}
            handleInputChange={handleinput}
          />
        </div>
      </div> */}

      <EButton className="mr-1 mb-1" variant={"save"} onClick={FinPayoutData}>
        Show Finance Data
      </EButton>

      {ShowFinPayout && (
        <div>
          <Financeform
            header="PAYOUT PENDING DATA"
            rowdata={rowdata}
            financer={Financiar}  // Ensure valid props
            branch={branch}
            FinType={FinType}
            setShowStates={() => {}}  // Ensure it's a function
            dataapi={{}}
          />
        </div>
      )}
    </div>
  );
}
