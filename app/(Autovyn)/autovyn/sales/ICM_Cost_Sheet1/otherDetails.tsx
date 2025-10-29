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

const OtherDetails = ({DropDownData}) => {
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<number>(0);
  

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };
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
  const [tableData2, setTableData2] = useState([]);

  const handleinput = (name, value) => {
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







  const router = useRouter();





  const trimTimeFromIsoDate = (isoDate) => {
    if (!isoDate) return "";
    const datePart = isoDate.split("T")[0];
    return datePart;
  };



  const constraints = {
    _01: { type: "text" },
    _02: { type: "number" },
    _03: { type: "text" },
  };
  const columnsShow = ["Customer Ledger A/C", "Trf Amount", "Remark (If Any)"];
  const columns = ["_01", "_02", "_03"];
  
  const constraints1 = {
    Item_No: { type: "Select" },
    Item_Name: { type: "text" },
    Item_Rate: { type: "number" },
    Qty: { type: "number" },
    Amount: { type: "number" },
  };
  const columnsShow1 = ["Item Number", "Item Desc.", "Item Rate", "Qty", "Amount"];
  const columns1 = ["Item_No", "Item_Name", "Item_Rate", "Qty", "Amount"];
  const a = {};
  a["Item_No"] = DropDownData?.NonMgaItemList[0];

  const constraints2 = {
    _01: { type: "Select" },
    _02: { type: "text" },
    _03: { type: "Select" },
    _04: { type: "number" },
    _05: { type: "Select" },
  };
  const columnsShow2 = ["Employee Name", "Designation", "Scheme", "Incentive", "Dr/Cr"];
  const columns2 = ["_01", "_02", "_03", "_04", "_05"];
  const b = {};

  b["_01"] = [
    { value: "0", label: "New Vehicle" },
    { value: "1", label: "Exchange" },
    { value: "2", label: "MGA" },
    { value: "3", label: "Coating" },
    { value: "4", label: "Extended Warranty" },
  ];
  b["_03"] = [
    { value: "0", label: "New Vehicle" },
    { value: "1", label: "Exchange" },
    { value: "2", label: "MGA" },
    { value: "3", label: "Coating" },
    { value: "4", label: "Extended Warranty" },
  ];
  b["_05"] = [
    { value: "0", label: "Dr" },
    { value: "1", label: "Cr" },
  ];
  return (
    <>
      <div className="grid grid-cols-12 gap-x-2  max-h-[400px] overflow-y-auto">
        <div className="lg:col-span-4 md:col-span-6 col-span-12 p-2">
          <div className="grid grid-cols-12 gap-x-2  ">
            <div className="lg:col-span-6 md:col-span-6 col-span-12">
              <Einput
                type="date"
                title="Created Date"
                name="ENTR_DATE"
                value={trimTimeFromIsoDate(formData.IcmMst?.ENTR_DATE)}
                handleInputChange={handleinput}
              />
            </div>
            <div className="lg:col-span-6 md:col-span-6 col-span-12">
              <Einput
                type="Number"
                className="text-right"
                title="ICM Seq No."
                name="INV_No"
                value={formData.IcmMst?.INV_No}
                handleInputChange={handleinput}
              />
            </div>
            <div className="lg:col-span-12 md:col-span-6 col-span-12">
              <Einput
                type="number"
                title="ICM GatePass Seq. No."
                name="GP_Seq"
                value={formData.IcmMst?.GP_Seq}
                handleInputChange={handleinput}
              />
            </div>
          </div>
        </div>
        <div className="lg:col-span-8 md:col-span-6 col-span-12 p-2 ">
          <hr />
          <div className="grid grid-cols-12 gap-x-2">
            <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <Einput
                type="number"
                title="Finance Payout"
                name="Fin_Payout"
                value={trimTimeFromIsoDate(formData.IcmMst?.Fin_Payout)}
                handleInputChange={handleinput}
              />
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <Einput
                type="Number"
                title="DSE Payout"
                name="DSE_Payout"
                value={formData.IcmMst?.DSE_Payout}
                handleInputChange={handleinput}
              />
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <Einput
                type="number"
                title="EW Policy No."
                name="EW_PolicyNo"
                value={formData.TvIcmDtl?.EW_PolicyNo}
                handleInputChange={handleinput}
              />
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <Einput
                type="number"
                title="MI Policy No."
                name="MI_PolicyNo"
                value={formData.TvIcmDtl?.MI_PolicyNo}
                handleInputChange={handleinput}
              />
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <Einput
                type="number"
                title="CCP Policy No."
                name="GST_PERCT"
                value={formData.TvIcmDtl?.GST_PERCT}
                handleInputChange={handleinput}
              />
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <Einput
                type="number"
                title="EW Contract No."
                name="GST_PERCT"
                value={formData.TvIcmDtl?.GST_PERCT}
                handleInputChange={handleinput}
              />
            </div>
          </div>
        </div>
        <div className="lg:col-span-12 md:col-span-12 col-span-12">
          <SmallTitle text={"Change Delivery Branch"} />
          <hr />
          <div className="grid grid-cols-12 gap-x-2  ">
            <div className="lg:col-span-5 md:col-span-6 col-span-12">
              <Einput
                type="number"
                title="Delivery Customer ID"
                name="Del_CustId"
                value={trimTimeFromIsoDate(formData.IcmMst?.Del_CustId)}
                handleInputChange={handleinput}
              />
            </div>
            <div className="lg:col-span-1 md:col-span-6 col-span-12">
              <EButton
                className="lg:mt-5 md:mt-5 mt-1 ml-1 mr-1 hover:cursor-pointer"
                variant={"save"}
              >
                +
              </EButton>
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <Einput
                type="Number"
                className="text-right"
                title="Delivery Branch"
                name="SALE_INV_AMT"
                value={formData.TvIcmDtl?.SALE_INV_AMT}
                handleInputChange={handleinput}
              />
            </div>
            <div className="lg:col-span-2 md:col-span-6 col-span-12">
              <EButton
                className="lg:mt-5 md:mt-5 mt-1 ml-1 mr-1 hover:cursor-pointer"
                variant={"save"}
              >
                Submit
              </EButton>
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12 w-full">
              <EButton
                className="lg:mt-5 md:mt-5 mt-1 ml-1 mr-1 hover:cursor-pointer w-full"
                variant={"save"}
              >
                Show Ledger Balance
              </EButton>
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12 w-full">
              <EButton
                className="lg:mt-5 md:mt-5 mt-1 ml-1 mr-1 hover:cursor-pointer w-full"
                variant={"save"}
              >
                Zoom Ledger Account
              </EButton>
            </div>
          </div>
        </div>
        <div className="lg:col-span-12 md:col-span-12 col-span-12 max-h-36 overflow-y-auto shadow-md border-[1px] px-2 mt-2">
          <SmallTitle text={"Receipt from Other Ledger"} />
          <hr />
          <div className="grid grid-cols-12 gap-x-2 mt-2 ">
            <div className="lg:col-span-10 md:col-span-6 col-span-12">
              <IcmFixTable
                columns={columns}
                columnsShow={columnsShow}
                tableData={tableData}
                setTableData={setTableData}
                constraints={constraints}
                rows={3}
                showSr={false}
              />
            </div>
            <div className="lg:col-span-2 md:col-span-6 col-span-12 w-full">
              <EButton
                className=" hover:cursor-pointer w-full"
                variant={"save"}
              >
                SUBMIT
              </EButton>
              <XsTitle text={"Financial Posting in Unpost mode"} />
            </div>
          </div>
          <div className="grid grid-cols-12 gap-x-2 mt-2 ">
            <div className="lg:col-span-10 md:col-span-6 col-span-12">
              <IcmFixTable
                columns={columns}
                columnsShow={columnsShow}
                tableData={tableData}
                setTableData={setTableData}
                constraints={constraints}
                rows={3}
                showSr={false}
              />
            </div>
            <div className="lg:col-span-2 md:col-span-6 col-span-12 w-full">
              <XsTitle text={"No Financial Posting will be Done"} />
            </div>
          </div>
        </div>
        <div className="col-span-12 mb-2 bg-white dark:bg-input mt-2">
          <Box
            sx={{
              maxWidth: { xs: 320, sm: 480, lg: 1000 },
            }}
          >
            <Tabs
              value={activeTab}
              onChange={handleChange}
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                minHeight: 36,
              }}
            >
              <Tab
                label={
                  <span
                    style={{
                      color:
                        activeTab === 0
                          ? theme === "dark"
                            ? "#0000FF"
                            : "#0000FF"
                          : theme === "dark"
                          ? "white"
                          : "black",
                    }}
                  >
                    Non-MGA Item List
                  </span>
                }
                sx={{
                  minHeight: 36,
                  padding: "6px 12px",
                }}
              />
              <Tab
                // label="Cost & Offers"
                label={
                  <span
                    style={{
                      color:
                        activeTab === 1
                          ? theme === "dark"
                            ? "#0000FF"
                            : "#0000FF"
                          : theme === "dark"
                          ? "white"
                          : "black",
                    }}
                  >
                    Spot Incentive
                  </span>
                }
                sx={{ minHeight: 36, padding: "6px 12px" }}
              />
            </Tabs>
          </Box>
        </div>
        <div className="col-span-12 lg:h-[410px] h-full">
          <SwitchTransition>
            <CSSTransition key={activeTab} timeout={300} classNames="slide-up">
              <div>
                {activeTab === 0 && (
                  <DynamicTable
                    columns={columns1}
                    columnsShow={columnsShow1}
                    tableData={tableData1}
                    setTableData={setTableData1}
                    constraints={constraints1}
                    DropDownOp={a}
                  />
                )}
                {activeTab === 1 && <IcmFixTable
                columns={columns2}
                columnsShow={columnsShow2}
                tableData={tableData2}
                setTableData={setTableData2}
                constraints={constraints2}
                rows={5}
                DropDownOp={b}
              />}
              </div>
            </CSSTransition>
          </SwitchTransition>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </>
  );
};
export default OtherDetails;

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
