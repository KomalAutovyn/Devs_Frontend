"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Fselect from "@/components/atoms/Fselect";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { useDebounce } from "use-debounce";
import FileViewer from "@/components/atoms/Fileviewer";
import axios from "axios";
import React, { useEffect, useState } from "react";
import AinputDate from "@/components/atoms/dateInput";
import { FaClipboardCheck } from "react-icons/fa";
const yesNo: { value: number; label: string }[] = [
  { value: 0, label: "No" },
  { value: 1, label: "Yes" },
];
const rto: { value: number; label: string }[] = [
  { value: 0, label: "Permanent" },
  { value: 1, label: "Temporary" },
];
const yesNo1: { value: string; label: string }[] = [
  { value: "No", label: "No" },
  { value: "Yes", label: "Yes" },
];
interface DiseAprvlState {
  tran_id?: number;
  MOBILE2: string | null;
  PAN_NO: string | null;
  Cust_Name: string | null;
  Modl_Var: string | null;
  Color: string | null;
  Delv_Date?: string | null;
  Loan: string | null;
  MGA_Amt?: number | null;
  Insurance: string | null;
  RTO_Chrg: string | null;
  Loyalty_Card: string | null;
  Car_Exch: string | null;
  FastTeg: string | null;
  SRM: string | null;
  RM: string | null;
  Consumer?: number | null;
  Corporate?: number | null;
  Exch?: number | null;
  Aprvl_Offer?: number | null;
  Dise_Amt?: number | null;
  Aprvl_By?: string | null;
  Status?: string | null;
  Remark?: string | null;
  Curr_Date?: string | null;
  Godown_Code?: string | null;
  Approved_amt?: number | null;
  aprvl_by2?: string | null;
  dual_apr?: string | null;
  Modl_Grp?: number | null;
  wa_link?: string | null;
  apr2_apr?: number | null;
  export_type?: number | null;
  remark_dse?: string | null;
  Trans_ID?: string | null;
  UTD?: string | null;
  isapp1?: string | null;
  is_gd?: string | null;
  EW?: number | null;
  CCP?: number | null;
  GE1?: string | null;
  Variant_CD?: string | null;
  waiting?: number | null;
  reapp_remark?: string | null;
  reapp_emp?: string | null;
  Created_by?: string | null;
  username: string;
  loaction: string | null;
}
const yesNoforinsu: { value: number; label: string }[] = [
  { value: 0, label: "No" },
  { value: 1, label: "Yes" },
  { value: 2, label: "Preferred Insurance" },
];

const Discount1 = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [compCode, setCompCode] = useState("");
  const [isClicked, setIsClicked] = useState(false);

  const initialdisestate = {
    username: user?.name || null,
    MOBILE2: null,
    PAN_NO: null,
    Cust_Name: null,
    Modl_Var: null,
    Color: null,
    Loan: null,
    Insurance: null,
    RTO_Chrg: null,
    Loyalty_Card: null,
    Car_Exch: null,
    FastTeg: null,
    SRM: null,
    RM: "s",
    Consumer: null,
    Corporate: null,
    Exch: null,
    Aprvl_Offer: null,
    Dise_Amt: null,
    Aprvl_By: null,
    Status: null,
    Remark: null,
    Godown_Code: user?.branch,
    Approved_amt: null,
    aprvl_by2: null,
    dual_apr: null,
    Modl_Grp: null,
    wa_link: null,
    apr2_apr: null,
    export_type: null,
    remark_dse: null,
    Trans_ID: null,
    UTD: null,
    isapp1: null,
    is_gd: null,
    EW: null,
    CCP: null,
    GE1: null,
    Variant_CD: null,
    waiting: null,
    Created_by: user?.name,
    reapp_emp: null,
    reapp_remark: null,
    loaction: user?.branch || null,
    username: user?.name,
    Curr_Date: new Date().toISOString().split("T")[0],
  };
  const [diseAprvlState, setDiseAprvlState] =
    useState<DiseAprvlState>(initialdisestate);
  const [debouncedTransId] = useDebounce(diseAprvlState.Trans_ID, 500);
  const [Branchoption, setBranchOption] = useState([]);
  const [coloroption, setcoloroption] = useState([]);
  const [ModelGroupOption, setModelGroupOption] = useState([]);
  const [Loanoption, setLoanoption] = useState([]);
  const [variant, setVariant] = useState([]);
  const [Insurance, setInsurance] = useState([]);
  const [Financer, setFinancer] = useState([]);

  const [transIdInput, setTransIdInput] = useState("");

  const handleInputChange = (name, value) => {
    setDiseAprvlState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const apiformodelgroupcolorbranch = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/manualdiscount/disc7`,
        {
          multi_loc: user?.branch,
          username: user?.name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      setBranchOption(result.data.branch);
      setcoloroption(result.data.color);
      setModelGroupOption(result.data.model_group);
      setLoanoption(result.data.Loantype);
      setFinancer(result.data.Financer);
      setInsurance(result.data.Insurance);
    } catch (err) {
      console.log(err);
    }
    setIsClicked(false);
  };

  const modelvariant = async () => {
    if (diseAprvlState.Modl_Grp) {
      setIsClicked(true);
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/manualdiscount/findvarient`,
          {
            Misc_Code: diseAprvlState.Modl_Grp,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        if (result.data?.length < 1) {
          toast({
            title: "Model Varient Not Found",
            variant: "destructive",
          });
        }
        setVariant(result.data);
      } catch (err) {
        console.log(err);
      }
      setIsClicked(false);
    }
    return;
  };

  useEffect(() => {
    apiformodelgroupcolorbranch();
    setDiseAprvlState((prev) => ({
      ...prev,
      username: user?.name,
      Curr_Date: new Date().toISOString().split("T")[0], // Setting current date
    }));
  }, []);

  useEffect(() => {
    modelvariant();
  }, [diseAprvlState.Modl_Grp]);

  const [dates, setDates] = useState({
    Image: null,
  });

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setDates((prevData) => ({
      ...prevData,
      Image: file,
    }));
  };
  const updatedataimage = async () => {
    console.log("shivam");
    if (!dates.Image) {
      toast({
        title: "Select  Image To Upload",
        variant: "destructive",
      });
      return;
    }

    if (!diseAprvlState.Trans_ID) {
      toast({
        title: "Transaction ID is missing",
        variant: "destructive",
      });
      return;
    }
    try {
      const formdata1 = new FormData();
      formdata1.append("Image", dates.Image);
      formdata1.append("SRNo", "13");
      formdata1.append("branch", user?.branch);
      formdata1.append("EMPCODE", user?.EMPCODE);
      formdata1.append("Trans_ID", diseAprvlState.Trans_ID);

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/uploadeddocument`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      setDiseAprvlState((prev) => ({
        ...prev,
        document: result.data,
      }));
      toast({
        title: `Document Uploaded Successfully`,
        variant: "default",
      });
    } catch (error) {
      toast({
        title: `${error.response?.data.Message}`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };
  const update = async () => {
    if (
      diseAprvlState.Godown_Code == null ||
      diseAprvlState.Godown_Code == ""
    ) {
      toast({
        title: "Please Select Branch",
        variant: "destructive",
      });
    } else if (
      diseAprvlState.Modl_Var == "" ||
      diseAprvlState.Modl_Var == null
    ) {
      toast({
        title: "Please Fill variant",
        variant: "destructive",
      });
    } else if (diseAprvlState.Loan == "" || diseAprvlState.Loan == null) {
      toast({
        title: "Please Fill Loan Type",
        variant: "destructive",
      });
    } else if (diseAprvlState.MGA_Amt == "" || diseAprvlState.MGA_Amt == null) {
      toast({
        title: "Please Fill Mga Amount",
        variant: "destructive",
      });
    } else if (
      diseAprvlState.Insurance == "" ||
      diseAprvlState.Insurance == null
    ) {
      toast({
        title: "Please Select Insurance",
        variant: "destructive",
      });
    } else if (
      diseAprvlState.RTO_Chrg == "" ||
      diseAprvlState.RTO_Chrg == null
    ) {
      toast({
        title: "Please Select RTO Charge",
        variant: "destructive",
      });
    } else if (diseAprvlState.EW == "" || diseAprvlState.EW == null) {
      toast({
        title: "Please Select EW",
        variant: "destructive",
      });
    } else if (diseAprvlState.CCP == "" || diseAprvlState.CCP == null) {
      toast({
        title: "Please Select CCP",
        variant: "destructive",
      });
    } else if (
      diseAprvlState.Loyalty_Card == "" ||
      diseAprvlState.Loyalty_Card == null
    ) {
      toast({
        title: "Please Select Loyalty Card",
        variant: "destructive",
      });
    } else if (diseAprvlState.FastTeg == "" || diseAprvlState.FastTeg == null) {
      toast({
        title: "Please Select FastTeg",
        variant: "destructive",
      });
    } else if (
      diseAprvlState.Car_Exch == "" ||
      diseAprvlState.Car_Exch == null
    ) {
      toast({
        title: "Please Select Old Car Exchange",
        variant: "destructive",
      });
    } else if (
      diseAprvlState.Consumer == "" ||
      diseAprvlState.Consumer == null
    ) {
      toast({
        title: "Please Fill Consumer offer",
        variant: "destructive",
      });
    } else if (
      diseAprvlState.Corporate == "" ||
      diseAprvlState.Corporate == null
    ) {
      toast({
        title: "Please Fill Corporate offer",
        variant: "destructive",
      });
    } else if (
      (diseAprvlState.Exch == "" || diseAprvlState.Exch == null) &&
      diseAprvlState.Car_Exch == 1
    ) {
      toast({
        title: "Please Fill Exchange offer",
        variant: "destructive",
      });
    } else if (
      diseAprvlState.Dise_Amt == "" ||
      diseAprvlState.Dise_Amt == null
    ) {
      toast({
        title: "Please Fill Additional Discount Amount",
        variant: "destructive",
      });
    } else if (diseAprvlState.remark_dse?.length > 400) {
      toast({
        title: "Remark Cannot Be More Then 400 character",
        variant: "destructive",
      });
    } else {
      if (!diseAprvlState.MOBILE2 || diseAprvlState.MOBILE2 == "") {
        toast({
          title: "Please Fill Customer Mobile No",
          variant: "destructive",
        });
        return;
      }

      // setIsClicked(true)
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/manualdiscount/savediscountapproval`,
          diseAprvlState,
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        toast({
          title: "Request Generated Successfully",
          variant: "default",
        });
        // setIsClicked(false)
        setDiseAprvlState(initialdisestate);
      } catch (err) {
        // setIsClicked(false)
        console.log(err, "skskksksskk");
        toast({
          title: `${err.response.data}`,
          variant: "destructive",
        });
      }
    }
  };
  const handleback = () => {
    window.history.back();
  };

  const fetchdata = async (transId) => {

    if (!user?.branch || !diseAprvlState.Trans_ID) {
  toast({
    title: "Missing branch or Trans_ID",
    variant: "destructive",
  });
  return;
}
console.log("branch:", user?.branch);
console.log("Trans_ID:", diseAprvlState.Trans_ID);

    try {
      const formdata1 = new FormData();
      formdata1.append("Image", dates.Image);
      formdata1.append("SRNo", "13");
      formdata1.append("branch", user?.branch);
      formdata1.append("EMPCODE", user?.EMPCODE);
      formdata1.append("Trans_ID", diseAprvlState.Trans_ID);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/fetch`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );

      if (result.data?.path) {
        setDiseAprvlState((prev) => ({
          ...prev,
          document: result.data.path,
           source: result.data.source || null,
        }));
        toast({
          title: "Document fetched successfully",
          variant: "default",
        });
      }
    } catch (error) {
      toast({
        title: error.response?.data?.message || "Fetch error",
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    if (debouncedTransId?.length >= 4) {
      fetchdata(debouncedTransId);
    }
  }, [debouncedTransId]);

  return (
    <div className="grid grid-cols-12 gap-0 p-1 rounded-md  ">
      <div className="col-span-12  flex rounded-lg dark:bg-primary dark:bg-opacity-10 p-2  shadow">
        <div className="w-full grid grid-cols-12 gap-x-4 ">
        <div className="col-span-12 flex flex-col sm:flex-row items-center justify-between py-1 bg-white dark:bg-dark px-4 rounded-lg mb-2">
            <h1 className="flex gap-x-2 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl ">
              <FaClipboardCheck size={30} className="" title="Presale" />
              SALES DISCOUNT APPROVAL
            </h1>
            <div className="flex  flex-wrap gap-x-2">
              <Button variant={"update"} onClick={update}>
                update
              </Button>
              <Button variant={"print"} onClick={handleback}>
                Back
              </Button>
            </div>
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex  ">
            <Ainput
              value={diseAprvlState.Trans_ID}
              name="Trans_ID"
              type="text"
              handleInputChange={handleInputChange}
              title="Booking Id"
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex ">
            <Ainput
              value={diseAprvlState.Cust_Name}
              name="Cust_Name"
              type="text"
              handleInputChange={handleInputChange}
              title="Customer Name"
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex ">
            <Ainput
              value={diseAprvlState.PAN_NO}
              type="text"
              name="PAN_NO"
              handleInputChange={handleInputChange}
              title="Pan Number"
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex ">
            <Fselect
              initialValue={diseAprvlState.Godown_Code?.toString()}
              name="Godown_Code"
              option={Branchoption}
              handleInputChange={handleInputChange}
              title={"Select Branch"}
              errorMsg={!Branchoption.length ? "No options Found" : ""}
            />
          </div>

          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex ">
            <Ainput
              value={diseAprvlState.MOBILE2}
              name="MOBILE2"
              type="text"
              handleInputChange={handleInputChange}
              title="Mobile Number"
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex ">
            <Fselect
              initialValue={diseAprvlState.Modl_Grp?.toString()}
              name="Modl_Grp"
              option={ModelGroupOption}
              handleInputChange={handleInputChange}
              title={"Model Group"}
              errorMsg={!ModelGroupOption.length ? "No options Found" : ""}
            />
          </div>
          <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex ">
            <Fselect
              initialValue={diseAprvlState.Modl_Var?.toString()}
              name="Modl_Var"
              option={variant}
              handleInputChange={handleInputChange}
              title={"Model Varient"}
              errorMsg={!variant.length ? "" : ""}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex ">
            <Fselect
              initialValue={diseAprvlState.Color?.toString()}
              name="Color"
              option={coloroption}
              handleInputChange={handleInputChange}
              title={"Color"}
              errorMsg={!coloroption.length ? "No options Found" : ""}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex ">
            <Ainput
              handleInputChange={handleInputChange}
              title="Variant code"
              name="Variant_CD"
              value={diseAprvlState.Variant_CD}
              type="text"
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex ">
            <Ainput
              name="GE1"
              type="text"
              value={diseAprvlState.GE1}
              handleInputChange={handleInputChange}
              title="Fuel Type"
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex ">
            <AinputDate
              handleInputChange={handleInputChange}
              title="Date"
              name="Curr_Date"
              type="date"
              value={diseAprvlState.Curr_Date}
              disabled={true}
              readOnly={true}
            />
          </div>
        </div>
      </div>
      <div className="col-span-12  flex rounded-lg dark:bg-primary dark:bg-opacity-10 p-2 shadow  my-2">
        <div className="w-full grid grid-cols-12 gap-x-4 rounded-lg">
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              title={"Loan Type"}
              name={"Loan"}
              selectedValue={diseAprvlState.Loan?.toString()}
              options={Loanoption}
              handleInputChange={handleInputChange}
            />
            {user?.Deal.includes("1.1.9") && (
              <Ainput
                handleInputChange={handleInputChange}
                title="Loan Amount"
                value={diseAprvlState.Loan_Amount}
                name="Loan_Amount"
                type="number"
              />
            )}
          </div>
          {user?.Deal.includes("1.1.10") && (
            <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
              <SelectSearch
                title={"Financer Name"}
                name={"Bank_Name"}
                selectedValue={diseAprvlState.Bank_Name?.toString()}
                options={Financer}
                handleInputChange={handleInputChange}
              />
            </div>
          )}
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={diseAprvlState.MGA_Amt}
              name="MGA_Amt"
              handleInputChange={handleInputChange}
              title="MGA Amount (MRP)"
              type="number"
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.Insurance}
              options={yesNoforinsu}
              title={"Insurance (MI)"}
              name={"Insurance"}
              handleInputChange={handleInputChange}
            />
            {user?.Deal.includes("1.1.12") && (
              <SelectSearch
                selectedValue={diseAprvlState.Insurance_Company?.toString()}
                title={"Insurance Company"}
                name={"Insurance_Company"}
                options={Insurance}
                handleInputChange={handleInputChange}
              />
            )}
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.RTO_Chrg}
              title={"RTO"}
              options={rto}
              name={"RTO_Chrg"}
              handleInputChange={handleInputChange}
            />
          </div>

          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.EW}
              options={yesNo}
              title={"EW"}
              name={"EW"}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.CCP}
              options={yesNo}
              title={"CCP"}
              name={"CCP"}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.Loyalty_Card}
              options={yesNo}
              title={"Loyalty Card"}
              name={"Loyalty_Card"}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.FastTeg}
              options={yesNo}
              title={"Fast Tag"}
              name={"FastTeg"}
              handleInputChange={handleInputChange}
            />
          </div>

          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.Car_Exch}
              options={yesNo}
              title={"Old Car Exchange"}
              name={"Car_Exch"}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={diseAprvlState?.Oldvalue}
              name="Oldvalue"
              type="number"
              handleInputChange={handleInputChange}
              title="Old Car Margin"
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.waiting}
              title={"On waiting"}
              name={"waiting"}
              options={yesNo}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <AinputDate
              value={diseAprvlState.isapp1}
              name="isapp1"
              type="date"
              handleInputChange={handleInputChange}
              title="Expected Booking Date"
            />
            <SelectSearch
              selectedValue={diseAprvlState.Stock_booking}
              title={"Stock available"}
              name={"Stock_booking"}
              options={yesNo1}
              handleInputChange={handleInputChange}
            />
          </div>
        </div>
      </div>
      <div className="col-span-12  flex rounded-lg dark:bg-primary dark:bg-opacity-10 p-2  shadow my-2">
        <div className="w-full grid grid-cols-12 gap-x-4 rounded-lg">
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={diseAprvlState.Delv_Date}
              name="Delv_Date"
              type="date"
              handleInputChange={handleInputChange}
              title="Expected Bill Date"
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              handleInputChange={handleInputChange}
              title="Consumer offer"
              value={diseAprvlState.Consumer}
              name="Consumer"
              type="number"
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              handleInputChange={handleInputChange}
              title="Corporate Offer"
              value={diseAprvlState.Corporate}
              name="Corporate"
              type="number"
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              handleInputChange={handleInputChange}
              title="Exchange Offer"
              value={diseAprvlState.Exch}
              name="Exch"
              type="number"
            />
          </div>
        </div>
      </div>
      <div className="col-span-12  flex rounded-lg dark:bg-primary dark:bg-opacity-10 p-2  shadow my-2">
        <div className="w-full grid grid-cols-12 gap-x-4 rounded-lg">
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={diseAprvlState.Dise_Amt}
              name="Dise_Amt"
              type="number"
              handleInputChange={handleInputChange}
              title="Additional Discount Required"
            />
          </div>
          <div className="col-span-12  xl:col-span-6 md:col-span-12 md:gap-2 flex">
            <Ainput
              value={diseAprvlState.remark_dse}
              handleInputChange={handleInputChange}
              title="Remark"
              name="remark_dse"
              type="text"
            />
          </div>
          <>
            <div className="lg:col-span-6 md:col-span-6 col-span-12">
              <label className="flex  uppercase text-xs font-bold mb-1">
                co dealer /Compititor Dealer quotation
              </label>

              <input
                type="file"
                title="upload Policy"
                name="uploadDoc"
                onChange={(event) => handleFileChange(event)}
                className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Button
                variant={"outline"}
                onClick={() => updatedataimage(1)}
                disabled={
    diseAprvlState?.source &&
    diseAprvlState?.source.toLowerCase() !== "discount"
  }
                className="mx-auto text-xs mt-5 w-full"
              >
                Upload Document
              </Button>
            </div>
          </>

          {diseAprvlState?.document && (
            <div className="lg:col-span-3 md:col-span-6 col-span-12 mt-6">
              <FileViewer
                fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${diseAprvlState?.document}`}
              />
            </div>
          )}
        </div>
      </div>
      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Discount1;
