"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AinputDate from "@/components/atoms/dateInput";
import FileViewer from "@/components/atoms/Fileviewer";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import axios from "axios";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
const yesNo: { value: number; label: string }[] = [
  { value: 0, label: "No" },
  { value: 1, label: "Yes" },
];
const yesNoforinsu: { value: number; label: string }[] = [
  { value: 0, label: "No" },
  { value: 1, label: "Yes" },
  { value: 2, label: "Preferred Insurance" },
];
const yesNo1: { value: string; label: string }[] = [
  { value: "No", label: "No" },
  { value: "Yes", label: "Yes" },
];
const Approval_Type: { value: string; label: string }[] = [
  { value: 'NOT REQUIRED', label: "NOT REQUIRED" },
  { value: 'RO', label: "RO" },
  { value: 'AUDITOR', label: "AUDITOR" },
];
const Customer_Type: { value: string; label: string }[] = [
  { value: 'CSD', label: "CSD" },
  { value: 'Individual', label: "Individual" },
  { value: 'MSIL', label: "MSIL" },
];
const Modelyear: { value: string; label: string }[] = [
  { value: '2023', label: "2023" },
  { value: '2024', label: "2024" },
  { value: '2025', label: "2025" },
];
const rto: { value: number; label: string }[] = [
  { value: 0, label: "Permanent" },
  { value: 1, label: "Temporary" },
];
const registration: { value: string; label: string }[] = [
  { value: "Rto In-House", label: "Rto In-House" },
  { value: "Rto Self", label: "Rto Self" },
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
  remark_dse_other?: string | null;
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
}

const RemarkOptionofmd = [
  { label: "Nil Discount", value: "Nil Discount" },
  { label: "Only Buffer", value: "Only Buffer" },
  { label: "Within Cartel Limit", value: "Within Cartel Limit" },
  { label: "Above Cartel Limit", value: "Above Cartel Limit" },
]
const RemarkOption = [
  { label: "Nil Discount", value: "Nil Discount" },
  { label: "Only Buffer", value: "Only Buffer" },
  { label: "Within Cartel Limit", value: "Within Cartel Limit" },
  { label: "Old model", value: "Old model" },
  { label: "2023 Model", value: "2023 Model" },
  { label: "Bulk Deal", value: "Bulk Deal" },
  { label: "Price Protection Scheme", value: "Price Protection Scheme" },
  { label: "MD Reference", value: "MD Reference" },
  { label: "Out of Zone", value: "Out of Zone" },
  { label: "Other", value: "Other" },
]

const Discount1 = ({ backpage, rowdata }) => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [isClicked, setIsClicked] = useState(false)
  const [diseAprvlState, setDiseAprvlState] = useState({
    username: "",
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
    Curr_Date: null,
    Godown_Code: null,
    Approved_amt: null,
    aprvl_by2: null,
    dual_apr: null,
    Modl_Grp: null,
    wa_link: null,
    apr2_apr: null,
    export_type: null,
    remark_dse: null,
    remark_dse_other: null,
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
    Cartel: null,
    Buffer: null,
    MGA: null,
    Exchange_Support: null
  });
  const [dates, setDates] = useState({
    Image: null,
  });
  const [Branchoption, setBranchOption] = useState([]);
  const [coloroption, setcoloroption] = useState([]);
  const [ModelGroupOption, setModelGroupOption] = useState([]);
  const [Loanoption, setLoanoption] = useState([]);
  const [Insurance, setInsurance] = useState([]);
  const [Financer, setFinancer] = useState([]);
  const [variant, setVariant] = useState([]);
  const [isUploadDisabled, setIsUploadDisabled] = useState(false);


  const handleInputChange = (name, value) => {
    setDiseAprvlState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const apiformodelgroupcolorbranch = async () => {
    setIsClicked(true)
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/disc7`,
        {
          multi_loc: user?.branch,
          username: user?.name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      setBranchOption(result.data.branch);
      setcoloroption(result.data.color);
      setModelGroupOption(result.data.model_group);
      setLoanoption(result.data.Loantype);
      setFinancer(result.data.Financer)
      setInsurance(result.data.Insurance)
    } catch (err) {
      console.log(err)
    }
    setIsClicked(false)

  };

  const modelvariant = async () => {
    if (diseAprvlState.Modl_Grp) {
      setIsClicked(true)
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/discount/findvarient`,
          {
            Misc_Code: diseAprvlState.Modl_Grp,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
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
        console.log(err)
      }
      setIsClicked(false)

    }
    return;
  };

  useEffect(() => {

    console.log(rowdata,'rowdata')
    apiformodelgroupcolorbranch();
    if (rowdata.SOURCE?.toUpperCase() === 'BOOKING') {
      setIsUploadDisabled(true);
    } else {
      setIsUploadDisabled(false);
    }
    setDiseAprvlState((prev) => ({
      ...prev,
      ...rowdata,
      username: user?.name,
      Curr_Date: new Date().toISOString().split("T")[0], // Setting current date
    }));
  }, []);

  useEffect(() => {
    modelvariant();
  }, [diseAprvlState.Modl_Grp]);

  const update = async () => {
    if (diseAprvlState.Modl_Var == "" || diseAprvlState.Modl_Var == null) {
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

    }
    else if ((diseAprvlState.registration == "" || diseAprvlState.registration == null)) {
      toast({
        title: "Please Fill Registration Type",
        variant: "destructive",
      });

    }

    else if ((diseAprvlState.Exch == "" || diseAprvlState.Exch == null) && diseAprvlState.Car_Exch == 1) {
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

    }
    else if (
      diseAprvlState.remark_dse == "" ||
      diseAprvlState.remark_dse == null
    ) {
      toast({
        title: "Please Enter Remark",
        variant: "destructive",
      });
    }
    else if (
      (diseAprvlState.remark_dse == "MD Reference" ||
        diseAprvlState.remark_dse == "Out of Zone" || diseAprvlState.remark_dse == "Other") && diseAprvlState.remark_dse_other == null
    ) {
      toast({
        title: "Please Enter Reason",
        variant: "destructive",
      });

    }
    else {
      // if (user?.Comp_Code.toLowerCase() != 'vapl-23') {
      //   if (diseAprvlState.Vehicle_Ageing == "" || diseAprvlState.Vehicle_Ageing == null) {
      //     toast({
      //       title: "Please Enter Vehicle Ageing",
      //       variant: "destructive",
      //     });
      //     return
      //   }
      //   if (diseAprvlState.Customer_Type == "" || diseAprvlState.Customer_Type == null) {
      //     toast({
      //       title: "Please Enter Customer Type",
      //       variant: "destructive",
      //     });
      //     return
      //   }
      //   if (diseAprvlState.Approval_Type == "" || diseAprvlState.Approval_Type == null) {
      //     toast({
      //       title: "Please Enter Approval Type",
      //       variant: "destructive",
      //     });
      //     return
      //   }
      //   if (diseAprvlState.Approval_Type == "" || diseAprvlState.Approval_Type == null) {
      //     toast({
      //       title: "Please Enter Approval Type",
      //       variant: "destructive",
      //     });
      //     return
      //   }
      //   if (diseAprvlState.Cartel == "" || diseAprvlState.Cartel == null) {
      //     toast({
      //       title: "Please Enter Cartel",
      //       variant: "destructive",
      //     });
      //     return
      //   }
      //   if (diseAprvlState.Buffer == "" || diseAprvlState.Buffer == null) {
      //     toast({
      //       title: "Please Enter Buffer",
      //       variant: "destructive",
      //     });
      //     return
      //   }
      //   if (diseAprvlState.MGA == "" || diseAprvlState.MGA == null) {
      //     toast({
      //       title: "Please Enter MGA",
      //       variant: "destructive",
      //     });
      //     return
      //   }
      //   if (diseAprvlState.Exchange_Support == "" || diseAprvlState.Exchange_Support == null) {
      //     toast({
      //       title: "Please Enter Exchange Support",
      //       variant: "destructive"
      //     });
      //     return
      //   }
      // }



if (user.Comp_Code?.split("-")[0].toLowerCase() === 'vapl' && diseAprvlState.Year == null) {
        toast({
          title: "Please Enter Model Year",
          variant: "destructive",
        });
      }
      setIsClicked(true)
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/discount/savediscountapproval`,
          diseAprvlState,
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        toast({
          title: "Request Generated Successfully",
          variant: "default",
        });
        setIsClicked(false)
        backpage();
      } catch (err) {
        setIsClicked(false)
        if (err.response.status == 401) {
          toast({
            title: "Discount Already Raised On This Entry",
            variant: "destructive",
          });
        }
        console.log(err)
      }
    }
  };

  const handleback = () => {
    setDiseAprvlState({
      username: "",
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
      Curr_Date: null,
      Godown_Code: null,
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
      Cartel: null,
      Buffer: null,
      MGA: null,
      Exchange_Support: null

    });
    backpage();
  };
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setDates((prevData) => ({
      ...prevData,
      Image: file,
    }));
  };
  const updatedataimage = async () => {
    if (!dates.Image) {
      toast({
        title: "Select  Image To Upload",
        variant: "destructive",
      });
      return;
    }
    try {
      const formdata1 = new FormData();
      formdata1.append("Image", dates.Image);
      formdata1.append("SRNo", '13');
      formdata1.append("EMPCODE", user?.EMPCODE);
      formdata1.append("branch", user?.branch);
      formdata1.append("Trans_ID", diseAprvlState.Trans_ID);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/uploadeddocument`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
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
      })
    } catch (error) {
      toast({
        title: `${error.response?.data.Message}`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    // Convert string values to numbers and calculate the sum
    const totalAmt =
      parseFloat(diseAprvlState.Cartel || 0) +
      parseFloat(diseAprvlState.Buffer || 0) +
      parseFloat(diseAprvlState.MGA || 0) +
      parseFloat(diseAprvlState.Exchange_Support || 0) +
      parseFloat(diseAprvlState.discount || 0)
    // If totalAmt is not a valid number, set it to 0
    const finalAmt = isNaN(totalAmt) ? 0 : totalAmt;
    // Update Dise_Amt in the state with the calculated sum or 0
    setDiseAprvlState(prevState => ({
      ...prevState,
      Dise_Amt: finalAmt.toString()
    }));

  }, [diseAprvlState.Cartel, diseAprvlState.Buffer, diseAprvlState.MGA, diseAprvlState.Exchange_Support, diseAprvlState.discount]);
  return (
    <div className="grid grid-cols-12 gap-0 p-1 rounded-md  ">
      <div className="col-span-12  flex rounded-lg dark:bg-primary dark:bg-opacity-10 p-2  shadow">
        <div className="w-full grid grid-cols-12 gap-x-4 ">
          <div className="col-span-12 flex flex-col sm:flex-row items-center justify-between py-1 bg-white dark:bg-dark px-4 rounded-lg mb-2">
            <h1 className=" font-bold text-pretty sm:text-sm md:text-lg lg:text-xl ">
              Sales Discount Approval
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
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex  ">
            <Ainput
              readOnly={true}
              value={diseAprvlState.Trans_ID}
              name="Trans_ID"
              type="text"
              handleInputChange={handleInputChange}
              title="Booking Id"
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex ">
            <Ainput
              value={diseAprvlState.PAN_NO}
              type="text"
              name="PAN_NO"
              handleInputChange={handleInputChange}
              title="Pan Number"
              readOnly={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex ">
            <SelectSearch
              selectedValue={diseAprvlState.Godown_Code?.toString()}
              title={"Branch"}
              name={"Godown_Code"}
              options={Branchoption}
              handleInputChange={handleInputChange}
              disabled
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex ">
            <Ainput
              value={diseAprvlState.Cust_Name}
              name="Cust_Name"
              type="text"
              handleInputChange={handleInputChange}
              title="Customer Name"
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex ">
            <Ainput
              value={diseAprvlState.MOBILE2}
              name="MOBILE2"
              type="text"
              handleInputChange={handleInputChange}
              title="Mobile Number"
              readOnly={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex ">
            <SelectSearch
              title={"Model Group"}
              name={"Modl_Grp"}
              selectedValue={diseAprvlState.Modl_Grp?.toString()}
              options={ModelGroupOption}
              handleInputChange={handleInputChange}

            />
          </div>
          <div className="col-span-12  xl:col-span-6 md:col-span-6 gap-2 flex ">
            <SelectSearch
              selectedValue={diseAprvlState.Modl_Var?.toString()}
              title={"Model Varient"}
              options={variant}
              name={"Modl_Var"}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex ">
            <SelectSearch
              title={"Color"}
              name={"Color"}
              selectedValue={diseAprvlState.Color?.toString()}
              options={coloroption}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex ">
            <Ainput
              handleInputChange={handleInputChange}
              title="Variant code"
              name="Variant_CD"
              value={diseAprvlState.Variant_CD}
              type="text"
              readOnly={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex ">
            <Ainput
              name="GE1"
              type="text"
              value={diseAprvlState.GE1}
              handleInputChange={handleInputChange}
              title="Fuel Type"
              readOnly={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex ">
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
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <SelectSearch
              title={"Loan Type"}
              name={"Loan"}
              selectedValue={diseAprvlState.Loan?.toString()}
              options={Loanoption}
              handleInputChange={handleInputChange}
            />
            {user?.Deal.includes('1.1.9') && (
              <Ainput
                handleInputChange={handleInputChange}
                title="Loan Amount"
                value={diseAprvlState.Loan_Amount}
                name="Loan_Amount"
                type="number"
              />
            )}
          </div>
          {user?.Deal.includes('1.1.10') && (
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
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <Ainput
              value={diseAprvlState.MGA_Amt}
              name="MGA_Amt"
              handleInputChange={handleInputChange}
              title="MGA Amount (MRP)"
              type="number"
            />
            {user?.Deal.includes('1.1.14') && (
              <Ainput
                value={diseAprvlState.Vas}
                name="Vas"
                handleInputChange={handleInputChange}
                title="VAS"
                type="number"
              />
            )}
          </div>

          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.Insurance}
              options={yesNoforinsu}
              title={"Insurance (MI)"}
              name={"Insurance"}
              handleInputChange={handleInputChange}
            />
            {user?.Deal.includes('1.1.12') && (
              <SelectSearch
                selectedValue={diseAprvlState.Insurance_Company?.toString()}
                title={"Insurance Company"}
                name={"Insurance_Company"}
                options={Insurance}
                handleInputChange={handleInputChange}
              />
            )}
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.RTO_Chrg}
              title={"RTO"}
              options={rto}
              name={"RTO_Chrg"}
              handleInputChange={handleInputChange}
            />
            <SelectSearch
              selectedValue={diseAprvlState.registration}
              title={"registration Type"}
              options={registration}
              name={"registration"}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.EW}
              options={yesNo}
              title={"EW"}
              name={"EW"}
              handleInputChange={handleInputChange}
            />
            <SelectSearch
              selectedValue={diseAprvlState.CCP}
              options={yesNo}
              title={"CCP"}
              name={"CCP"}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.Loyalty_Card}
              options={yesNo}
              title={"Loyalty Card"}
              name={"Loyalty_Card"}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.FastTeg}
              options={yesNo}
              title={"Fast Tag"}
              name={"FastTeg"}
              handleInputChange={handleInputChange}
            />
          </div>

          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.Car_Exch}
              options={yesNo}
              title={"Old Car Exchnage"}
              name={"Car_Exch"}
              handleInputChange={handleInputChange}
            />
            {user?.Deal.includes('1.1.13') && (
              <Ainput
                handleInputChange={handleInputChange}
                title="Old Car Margin"
                value={diseAprvlState.Oldvalue}
                name="Oldvalue"
                type="number"
              />
            )}
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.waiting}
              title={"On waiting"}
              name={"waiting"}
              options={yesNo}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex ">
            <Ainput
              value={diseAprvlState.Delv_Date}
              name="Delv_Date"
              type="date"
              handleInputChange={handleInputChange}
              title="Expected Bill Date"
            />
            {user?.Deal.includes('1.1.15') && (
              <SelectSearch
                selectedValue={diseAprvlState.Stock_booking}
                title={"Stock booking"}
                name={"Stock_booking"}
                options={yesNo1}
                handleInputChange={handleInputChange}
              />
            )}
          </div>


          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <Ainput
              value={diseAprvlState.Vehicle_Ageing}
              name="Vehicle_Ageing"
              type="number"
              handleInputChange={handleInputChange}
              title="Vehicle Ageing"
            />
          </div>
        </div>
      </div>
      <div className="col-span-12  flex rounded-lg dark:bg-primary dark:bg-opacity-10 p-2  shadow my-2">
        <div className="w-full grid grid-cols-12 gap-x-4 rounded-lg">
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            {user?.Deal.includes('1.1.15') && (
              <SelectSearch
                selectedValue={diseAprvlState.Year}
                title={"Model Year"}
                name={"Year"}
                options={Modelyear}
                handleInputChange={handleInputChange}
              />
            )}
            <Ainput
              handleInputChange={handleInputChange}
              title="Consumer offer"
              value={diseAprvlState.Consumer}
              name="Consumer"
              type="number"
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <Ainput
              handleInputChange={handleInputChange}
              title="Corporate Offer"
              value={diseAprvlState.Corporate}
              name="Corporate"
              type="number"
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <Ainput
              handleInputChange={handleInputChange}
              title="Exchange Offer"
              value={diseAprvlState.Exch}
              name="Exch"
              type="number"
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <Ainput
              handleInputChange={handleInputChange}
              title="Mssf Offer"
              value={diseAprvlState.mssfoffer}
              name="mssfoffer"
              type="number"
            />
          </div>

        </div>
      </div>

      <div className="col-span-12  flex rounded-lg dark:bg-primary dark:bg-opacity-10 pl-2 pr-2  shadow my-2">
        <div className="w-full grid grid-cols-12 gap-2 rounded-lg">
          {(user?.Deal.includes('1.1.1') || user?.Deal.includes('1.1.2')) && (
            <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
              {user?.Deal.includes('1.1.1') && (
                <Ainput
                  value={diseAprvlState.Cartel}
                  name="Cartel"
                  type="number"
                  handleInputChange={handleInputChange}
                  title="Cartel"
                />
              )}
              {user?.Deal.includes('1.1.2') && (

                <Ainput
                  value={diseAprvlState.Buffer}
                  name="Buffer"
                  type="number"
                  handleInputChange={handleInputChange}
                  title="Buffer"
                />
              )}
            </div>
          )}
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={diseAprvlState.discount}
              name="discount"
              type="number"
              handleInputChange={handleInputChange}
              title="Additional Discount Required"
            />
          </div>
          {(user?.Deal.includes('1.1.3') || user?.Deal.includes('1.1.4')) && (
            <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
              {user?.Deal.includes('1.1.3') && (
                <Ainput
                  value={diseAprvlState.MGA}
                  name="MGA"
                  type="number"
                  handleInputChange={handleInputChange}
                  title="MGA Discount"
                />
              )}
              {user?.Deal.includes('1.1.4') && (
                <Ainput
                  value={diseAprvlState.Exchange_Support}
                  name="Exchange_Support"
                  type="number"
                  handleInputChange={handleInputChange}
                  title="Exchange Support"
                />

              )}
            </div>
          )}

          {user?.Deal.includes('1.1.5') && (
            <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
              <Ainput
                value={diseAprvlState.Dise_Amt}
                name="Dise_Amt"
                type="number"
                handleInputChange={handleInputChange}
                title={'Total Discount Amount'}
                disabled
              />
            </div>
          )}
          {user?.Deal.includes('1.1.6') && (
            <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
              <SelectSearch
                selectedValue={diseAprvlState.Customer_Type}
                title={"Customer Type"}
                name={"Customer_Type"}
                options={Customer_Type}
                handleInputChange={handleInputChange}
              />
            </div>
          )}
          {user?.Deal.includes('1.1.7') && (
            <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
              <SelectSearch
                selectedValue={diseAprvlState.Approval_Type}
                title={"Approval Type"}
                name={"Approval_Type"}
                options={Approval_Type}
                handleInputChange={handleInputChange}
              />
            </div>
          )}
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.remark_dse}
              title={"Remark"}
              name={"remark_dse"}
              options={RemarkOption}
              handleInputChange={handleInputChange}
            />
          </div>
          {diseAprvlState.remark_dse === 'Other' && (
            <div className="col-span-12 xl:col-span-3 md:col-span-12 md:gap-2 flex">
              <Ainput
                value={diseAprvlState.remark_dse_other}
                handleInputChange={handleInputChange}
                title="Enter The  Reason"
                name="remark_dse_other"
                type="text"
              />
            </div>
          )}
          {diseAprvlState.remark_dse === 'Out of Zone' && (
            <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2 flex">
              <Ainput
                value={diseAprvlState.remark_dse_other}
                handleInputChange={handleInputChange}
                title="Enter The City Name"
                name="remark_dse_other"
                type="text"
              />
            </div>
          )}
          {diseAprvlState.remark_dse === 'MD Reference' && (
            <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2 flex">
              <SelectSearch
                selectedValue={diseAprvlState.remark_dse_other}
                title={"Mention The Reason"}
                name={"remark_dse_other"}
                options={RemarkOptionofmd}
                handleInputChange={handleInputChange}
              />
            </div>
          )}
        </div>
      </div>

      {user?.Deal.includes('1.1.8') && (
        <div className="col-span-12  flex rounded-lg dark:bg-primary dark:bg-opacity-10 p-2  shadow my-2">
          <div className="w-full grid grid-cols-12 gap-x-4 rounded-lg">
            <>
              <div className="lg:col-span-3 col-span-12">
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
                  disabled={isUploadDisabled}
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
      )}
      <HashloaderComponent isLoading={isClicked} />

    </div>
  );
};

export default Discount1;
