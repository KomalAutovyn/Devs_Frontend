"use client";
import Iinput from "@/components/atoms/Iinput";
import { useFormData } from "./Context/FormDataContext";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import Iselect from "@/components/atoms/Iselect";
import { useRouter } from "next/navigation";
import { EButton } from "@/components/atoms/Ebutton";
import Swal from "sweetalert2";
import IUppercasIinput from "@/components/atoms/IUppercaseinput";
import HashloaderComponent from "@/components/Templates/hashloader";
import Acheckbox from "@/components/atoms/Checkbox";
import IXsTitle from "@/components/atoms/IxsTitle";

const GeneralInfo = ({ DropDownData }) => {
  const user = useCurrentUser();
  const [isLoading, setIsLoading] = useState(false);
  const { formData, setFormData } = useFormData();
  console.log(DropDownData, "DropDownData");
  const router = useRouter();
  const Title = [
    { value: "Mr.", label: "Mr." },
    { value: "Mrs.", label: "Mrs." },
    { value: "Miss", label: "Miss" },
    { value: "Smt.", label: "Smt." },
    { value: "Dr.", label: "Dr." },
    { value: "Prof.", label: "Prof." },
  ];
  const Relation = [
    { value: "So", label: "S/O" },
    { value: "Do", label: "D/O" },
    { value: "Wo", label: "W/O" },
  ];
  const CustomerType = [
    { value: "0", label: "Individual Customer" },
    { value: "1", label: "CSD Customer" },
    { value: "2", label: "Handicap Customer" },
    { value: "3", label: "Ambulance" },
    { value: "4", label: "Taxi" },
  ];

  function showSideAlert(message: any, type: any) {
    const Toast = Swal.mixin({
      toast: true,
      position: "bottom-end",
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

  const handlIinput = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      Created_by: user?.name,
      User_Id: user?.id,
      Loc_Code: user?.branch,
      IcmMst: {
        ...prevData.IcmMst,
        [name]: value,
      },
      IcmDtl: {
        ...prevData.IcmDtl,
        [name]: value,
      },
      BhatiaInv: {
        ...prevData.IcmDtl,
        [name]: value,
      },
      ExchVeh: {
        ...prevData.IcmDtl,
        [name]: value,
      },
    }));
  };

  return (
    <div className="grid grid-cols-12  gap-x-2 max-h-[450px] overflow-y-auto  ">
      {/* <button onClick={()=>{console.log(formData.IcmMst)}}>gggg</button> */}
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IXsTitle text={"Customer Name : "} />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <Iselect
          name="drpTitle"
          handleInputChange={handlIinput}
          option={Title}
          initialValue={formData.IcmMst?.drpTitle?.toString()}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <IUppercasIinput
          type="text"
          name="Ledg_Name"
          value={formData.IcmMst?.Ledg_Name}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <Iselect
          name="drpTitl"
          handleInputChange={handlIinput}
          option={Relation}
          initialValue={formData.IcmMst?.drpTitl?.toString()}
        />
      </div>
      
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <IUppercasIinput
          type="text"
          name="Ledg_Add1"
          value={formData.IcmMst?.Ledg_Add1}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IXsTitle text={"Address : "} />
      </div>
      <div className="lg:col-span-10 md:col-span-12 col-span-12">
        <IUppercasIinput
          type="text"
          name="Ledg_Add2"
          value={formData.IcmMst?.Ledg_Add2}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IXsTitle text={"Village : "} />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <IUppercasIinput
          type="text"
          name="Village"
          value={formData.IcmMst?.Village}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IXsTitle text={"District : "} />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Iselect
          name="Dist_Code"
          initialValue={formData.IcmMst?.Dist_Code}
          handleInputChange={handlIinput}
          option={DropDownData?.SALE_CUST_DISTRICT}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IXsTitle text={"Tehsil : "} />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Iselect
          name="Teh_Code"
          initialValue={formData.IcmMst?.Teh_Code}
          handleInputChange={handlIinput}
          option={DropDownData?.SALE_CUST_TEHSIL}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IXsTitle text={"State : "} />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Iselect
          name="Stat_Code"
          initialValue={formData.IcmMst?.Stat_Code}
          handleInputChange={handlIinput}
          option={DropDownData?.SALE_CUST_STATE}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IXsTitle text={"Mobile No. : "} />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <IUppercasIinput
          type="text"
          name="Ph1"
          value={formData.IcmMst?.Ph1}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IXsTitle text={"E-Mail : "} />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <IUppercasIinput
          type="text"
          name="Email_Id"
          value={formData.IcmMst?.Email_Id}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"Cust Type : "} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Iselect
          name="drpCustType"
          initialValue={formData.IcmMst?.drpCustType}
          handleInputChange={handlIinput}
          option={CustomerType}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"MSSF-ID : "} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IUppercasIinput
          type="text"
          name="MSSF_Id"
          value={formData.IcmMst?.MSSF_Id}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"Pin-Code : "} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IUppercasIinput
          type="text"
          name="Pin_Code"
          value={formData.IcmMst?.Pin_Code}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"Aadhar : "} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IUppercasIinput
          type="text"
          name="Aadhar_No"
          value={formData.IcmMst?.Aadhar_No}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"Pan No : "} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IUppercasIinput
          type="text"
          name="Pan_No"
          value={formData.IcmMst?.Pan_No}
          handleInputChange={handlIinput}
        />
      </div>
      {/* <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"Pan No : "} />
      </div> */}
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Acheckbox
          name={"GSTINC"}
          label={"Form-16"}
          value={formData.TvIcmDtl?.GSTINC}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"GST No : "} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IUppercasIinput
          type="text"
          name="GST_No"
          value={formData.IcmMst?.GST_No}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"Loan Type: "} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Iselect
          name="TV_PUR_INV"
          initialValue={formData.IcmMst?.TV_PUR_INV}
          handleInputChange={handlIinput}
          option={DropDownData?.LOAN_TYPE}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IXsTitle text={"Financier (in DMS): "} />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <IUppercasIinput
          type="text"
          name="DMS_FINANCIER"
          value={formData.IcmMst?.DMS_FINANCIER}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"Financier: "} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Iselect
          name="Fin_Code"
          initialValue={formData.IcmMst?.Fin_Code}
          handleInputChange={handlIinput}
          option={DropDownData?.SALE_FINANCIER}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"Br.: "} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Iselect
          name="Br_Code"
          initialValue={formData.IcmMst?.Br_Code}
          handleInputChange={handlIinput}
          option={DropDownData?.SALE_CUST_DISTRICT}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IXsTitle text={"Fin DO Amt.: "} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Iinput
          type="text"
          name="DO_AMT"
          value={formData.IcmMst?.DO_AMT}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-1">
        <Acheckbox
          name={"GSTINC"}
          label={"pymt recd"}
          value={formData.TvIcmDtl?.GSTINC}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IXsTitle text={"PF Charges: "} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Iinput
          type="number"
          name="PF_Charges"
          value={formData.IcmMst?.PF_Charges}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Acheckbox
          name={"GSTINC"}
          label={"pymt recd"}
          value={formData.TvIcmDtl?.GSTINC}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IXsTitle text={"Fin. Pymt. Recd:"} />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Iinput
          type="number"
          name="TV_PUR_INV"
          value={formData.IcmMst?.TV_PUR_INV}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IXsTitle text={"Fin. DO No.:"} />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Iinput
          type="text"
          name="Fin_Dono"
          value={formData.IcmMst?.Fin_Dono}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"PO No.:"} />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Iinput
          type="text"
          name="PO_No"
          value={formData.IcmMst?.PO_No}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Acheckbox
          name={"GSTINC"}
          label={"pymt recd"}
          value={formData.TvIcmDtl?.GSTINC}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"PO Amount:"} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Iinput
          type="text"
          name="PO_Amt"
          value={formData.IcmMst?.PO_Amt}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"PO Date:"} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Iinput
          type="date"
          name="PO_Date"
          value={formData.IcmMst?.PO_Date}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"VIN no.:"} />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Iinput
          type="text"
          name="VIN"
          value={formData.IcmMst?.VIN}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12 ">
        <Acheckbox
          name={"GSTINC"}
          label={"Dual Tone"}
          value={formData.TvIcmDtl?.GSTINC}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"Chassis no.:"} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Iinput
          type="text"
          name="Chas_No"
          value={formData.IcmMst?.Chas_No}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"Engine no.:"} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Iinput
          type="text"
          name="Engn_No"
          value={formData.IcmMst?.Engn_No}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"Veh. Group:"} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Iinput
          type="text"
          name="Modl_Grp"
          value={formData.IcmMst?.Modl_Grp}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"Veh. Code:"} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Iinput
          type="text"
          name="Modl_Code"
          value={formData.IcmMst?.Modl_Code}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"Veh. Color:"} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Iinput
          type="text"
          name="Veh_Clr"
          value={formData.IcmMst?.Veh_Clr}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <IXsTitle text={"Key no.:"} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Iinput
          type="text"
          name="Key_No"
          value={formData.IcmMst?.Key_No}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IXsTitle text={"Model Desc.:"} />
      </div>
      <div className="lg:col-span-10 md:col-span-6 col-span-12">
        <Iinput
          type="text"
          name="Veh_Desc"
          value={formData.IcmMst?.Veh_Desc}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IXsTitle text={"DMS DSE:"} />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Iinput
          type="text"
          name="DMS_DSE"
          value={formData.IcmMst?.DMS_DSE}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IXsTitle text={"ERP DSE:"} />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Iselect
          name="ERP_DSE"
          initialValue={formData.IcmMst?.ERP_DSE}
          handleInputChange={handlIinput}
          option={DropDownData?.DSE}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IXsTitle text={"DMS TL:"} />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Iinput
          type="text"
          name="DMS_TL"
          value={formData.IcmMst?.DMS_TL}
          handleInputChange={handlIinput}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <IXsTitle text={"ERP TL:"} />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Iselect
          name="ERP_TL"
          initialValue={formData.IcmMst?.ERP_TL}
          handleInputChange={handlIinput}
          option={DropDownData?.TL}
        />
      </div>
      
      
      
      
      

      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default GeneralInfo;
