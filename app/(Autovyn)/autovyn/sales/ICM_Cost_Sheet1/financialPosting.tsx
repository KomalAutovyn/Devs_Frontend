import Simpaletable from "@/components/Templates/simpaltable";
import Einput from "@/components/atoms/Einput";
import { useFormData } from "./Context/FormDataContext";
import axios from "axios";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Acheckbox from "@/components/atoms/Checkbox";
import { EButton } from "@/components/atoms/Ebutton";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import Eselect from "@/components/atoms/Eselect";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import ImageAntd from "@/components/atoms/imageAntd";
import Image from "next/image";
import SmallTitle from "@/components/atoms/smallTitle";
import IcmFixTable from "./icmFixTable";
import FpTable from "./fpTable";
import XsTitle from "@/components/atoms/xsTitle";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import { useTheme } from "next-themes";
import { CSSTransition, SwitchTransition } from "react-transition-group";
import DynamicTable from "@/components/atoms/DynamicTable";
const columns = [
  { Header: "Receipt No", accessor: "rcp_no" },
  {
    Header: "Receipt Date",
    accessor: (row) => {
      const date = new Date(row.Acnt_Date);
      return date.toISOString().split("T")[0];
    },
  },
  {
    Header: "Amount",
    accessor: "Post_Amt",
    Cell: ({ value }) => parseFloat(value).toFixed(2),
    align: "right",
  },
  { Header: "Instrument No.", accessor: "Chq_No" },
  {
    Header: "Inst. Date",
    accessor: (row) => {
      if (row.Chq_Date) {
        const date = new Date(row.Chq_Date);
        return date.toISOString().split("T")[0];
      }
      return "";
    },
  },
  {
    Header: "Clearing Date",
    accessor: (row) => {
      if (row.Bank_Date) {
        const date = new Date(row.Bank_Date);
        return date.toISOString().split("T")[0];
      }
      return "";
    },
  },
];

const FinancialPosting = (DropDownData) => {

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
  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();
  const [isLoading, setIsLoading] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [tableData1, setTableData1] = useState([]);

  const handleinput = (name, value) => {
    if (name === "SALE_REMARKS" || name == "SALE_DATE" || name == "DMS_DOC") {
      setFormData((prevData) => ({
        ...prevData,
        Created_by: user?.name,
        TvIcmMst: {
          ...prevData.TvIcmMst,
          [name]: value,
        },
        TvIcmDtl: {
          ...prevData.TvIcmDtl,
          GSTINC: true,
          [name]: value,
        },
      }));
    }
    const numericValue = Number(value);
    if (numericValue <= 5000000000) {
      setFormData((prevData) => ({
        ...prevData,
        Created_by: user?.name,
        TvIcmMst: {
          ...prevData.TvIcmMst,
          [name]: value,
        },
        TvIcmDtl: {
          ...prevData.TvIcmDtl,
          GSTINC: true,
          [name]: value,
        },
      }));
    }
    localStorage.setItem("formData", JSON.stringify(formData));
  };












  const router = useRouter();



  const refresh = () => {
    localStorage.removeItem("formData");
    setFormData({
      Comp_Code: null,
      Created_by: null,
      valueforsave: false,
      valueforupdate: true,
      printvalue: true,
      printvaluepur: true,
      gstinc: true,
      TYPE: 1,
      IsPurchase: false,
      clickedonthenondelivered: false,
      clickedonpendingpurchase: true,
      disableallpurchase: false,
      Salebutton: true,
      TvIcmMst: {
        SALE_REMARKS: null,
        UTD: null,
        LOC_CODE: null,
        TV_PUR_INV: null,
        TV_SALE_INV: null,
        CUST_ID: null,
        FILE_NO: null,
        ICM_SAVE_DATE: null,
        VEHREGNO: null,
        CHAS_NO: null,
        ENGINE_NO: null,
        SELLER_NAME: null,
        MODEL_VARIANT: null,
        MODEL_VAR: null,
        REG_YEAR: null,
        VEH_TYPE: null,
        PURCHASE_COST: null,
        PUR_EVAL_NAME: null,
        SALE_CUST_TYPE: null,
        SALE_CUST_CODE: null,
        SALE_CUST_MOB: null,
        SALE_CUST_ADD: null,
        SALE_CUST_PINCD: null,
        SALE_CUST_PAN: null,
        SALE_CUST_CITY: null,
        SALE_CUST_STATE: null,
        SALE_CUST_GST: null,
        SALE_FINANCIER: null,
        SALE_FIN_TYPE: null,
        SALE_FIN_DONO: null,
        SALE_EXEC_DESG: null,
        SALE_EXEC_NAME: null,
        DELV_STAT: null,
        DELV_DATE: null,
        REMARKS: null,
        SALE_DATE: null,
        SALE_BOOK: null,
        PUR_BOOK: null,
        PUR_DATE: null,
        PUR_CUST_STATE: null,
        totalTableAmount: null,
        pendingamtafterfinace: null,
        short: null,
        totalexpenses: null,
        DRD_ID_SALE: null,
      },
      TvIcmDtl: {
        GSTINC: null,
        SRNO: null,
        PURCHASE_COST: null,
        RF_BODYSHOP: null,
        RF_WORKSHOP: null,
        RF_TEFLON: null,
        RF: null,
        PUR_MGA_EXP: null,
        PUR_INS_EXP: null,
        PUR_WARR_EXP: null,
        PUR_MNGMT_EXP: null,
        PUR_EXCH_EXP: null,
        PUR_FUEL_EXP: null,
        PUR_INTEREST_EXP: null,
        PUR_OTHER_EXP: null,
        PUR_TOPUP_EXP: null,
        PUR_CARLOAN_EXP: null,
        EXPECT_SALEPERCT: null,
        EXPECT_SALEVAL: null,
        FIN_DO_AMT: null,
        FIN_PF_CHRG: null,
        NET_FIN_AMT: null,
        SALE_INV_AMT: null,
        GST_PERCT: null,
        GST_AMT: null,
        TOTAL_MARGIN: null,
        TOTAL_VALUE: null,
        SALE_RTO: null,
        SALE_INS: null,
        SALE_EW: null,
        SALE_OC: null,
        SALE_PUC: null,
        SALE_DISC: null,
        TTL_CTC: null,
        NET_PNL: null,
        MO1: null,
        MO2: null,
        MO3: null,
      },
    });
  };

  const trimTimeFromIsoDate = (isoDate) => {
    if (!isoDate) return "";
    const datePart = isoDate.split("T")[0];
    return datePart;
  };



  const constraints = {
    _01: { type: "text" },
    _02: { type: "number" },
    _03: { type: "text" },
    _04: { type: "DATE" },
  };
  const columnsShow = ["Header", "ICM Amount", "Post Amt", "Post Date"];
  const columns = ["_01", "_02", "_03", "_04"];
  const constraints1 = {
    _01: { type: "number" },
    _02: { type: "text" },
  };
  const columnsShow1 = ["Posting Ledger Account", "Posting Narration"];
  const columns1 = ["_01", "_02"];

  return (
    <>
      <div className="grid grid-cols-12 gap-x-2  max-h-[400px] overflow-y-auto">
        <div className="lg:col-span-12 md:col-span-12 col-span-12 shadow-md">
          <div className="grid grid-cols-12 gap-x-2 mt-2 ">
            <div className="lg:col-span-7 md:col-span-6 col-span-12">
              <FpTable
                columns={columns}
                columnsShow={columnsShow}
                tableData={tableData}
                setTableData={setTableData}
                constraints={constraints}
                rows={16}
                showSr={false}
              />
            </div>
            <div className="lg:col-span-5 md:col-span-6 col-span-12 w-full">
              <IcmFixTable
                columns={columns1}
                columnsShow={columnsShow1}
                tableData={tableData1}
                setTableData={setTableData1}
                constraints={constraints1}
                rows={16}
                showSr={false}
              />
            </div>
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </>
  );
};
export default FinancialPosting;

{
  /* <div className="lg:col-span-1 md:col-span-6 col-span-12 w-full">
              <EButton
                className="flex flex-col justify-center items-center w-10 h-28 gap-0 text-xs"
                variant={"save"}
              >
                <span>S</span>
                <span>U</span>
                <span>B</span>
                <span>M</span>
                <span>I</span>
                <span>T</span>
              </EButton>
            </div> */
}
