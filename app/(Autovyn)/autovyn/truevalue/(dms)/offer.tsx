import Simpaletable from "@/components/Templates/simpaltable";
import Einput from "@/components/atoms/Einput"
import { useFormData } from "./Context/FormDataContext";
import axios from "axios";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Echeckbox from "@/components/atoms/ECheckbox";
import Swal from "sweetalert2";

const columns = [
  { Header: "Receipt No", accessor: "rcp_no" },
  { 
    Header: "Receipt Date", 
    accessor: row => {
      const date = new Date(row.Acnt_Date);
      return date.toISOString().split('T')[0];
    }
  },
  { Header: "Amount", accessor: "Post_Amt", Cell: ({ value }) => parseFloat(value).toFixed(2), align: "right" },
  { Header: "Instrument No.", accessor: "Chq_No" },
  { 
    Header: "Inst. Date", 
    accessor: row => {
      if (row.Chq_Date) {
        const date = new Date(row.Chq_Date);
        return date.toISOString().split('T')[0];
      }
      return '';
    }
  },
  { 
    Header: "Clearing Date", 
    accessor: row => {
      if (row.Bank_Date) {
        const date = new Date(row.Bank_Date);
        return date.toISOString().split('T')[0];
      }
      return '';
    }
  },
];

const Offerform = () => {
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
  const { formData, setFormData } = useFormData()
  const [tabledata, setTabledata] = useState([])
 

  const trimTimeFromIsoDate = (isoDate) => {
    if (!isoDate) return "";
    const datePart = isoDate.split("T")[0];
    return datePart;
  };
  const handleinput = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        [name]: value,
      },
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        [name]: value,
      },
    }));
  
  }
 
      
  const Tabledata = async () => {
    try {
        const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/Tvicm/GetLedgerDataDMS`, {
          "multi_loc": user?.branch,
          "SALE_CUST_CODE": formData.TvIcmMst?.SALE_CUST_CODE
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        });
        setTabledata(result.data.a[0]);
        let totalAmount = 0;
        result.data.a[0].forEach(row => {
          totalAmount += parseFloat(row.Post_Amt);
        });
         
        setFormData((prevData) => ({
          ...prevData,
          TvIcmMst: {
            ...prevData.TvIcmMst,
            totalTableAmount: totalAmount.toFixed(2),
          },
        }));
      }
     catch (error) {
      console.error("Error occurred:", error);
    }
  };
  
  useEffect(() => {
    if(formData.TvIcmMst.SALE_CUST_CODE){
      Tabledata()
      }
  }, [formData.TvIcmMst?.SALE_CUST_CODE])


 
useEffect(() => {
  calculateTotal();
}, [
  formData.TvIcmDtl?.SALE_INS,
  formData.TvIcmDtl?.SALE_RTO,
  formData.TvIcmDtl?.SALE_OC,
  formData.TvIcmDtl?.SALE_DISC,
  formData.TvIcmDtl?.SALE_EW,
  formData.TvIcmDtl?.SALE_INV_AMT,
]);

const calculateTotal = () => {
  const SALE_INV_AMT = parseFloat(formData.TvIcmDtl?.SALE_INV_AMT || 0);
  const SALE_INS = parseFloat(formData.TvIcmDtl?.SALE_INS || 0);
  const SALE_RTO = parseFloat(formData.TvIcmDtl?.SALE_RTO || 0);
  const SALE_OC = parseFloat(formData.TvIcmDtl?.SALE_OC || 0);
  const SALE_DISC = parseFloat(formData.TvIcmDtl?.SALE_DISC || 0);
  const SALE_EW = parseFloat(formData.TvIcmDtl?.SALE_EW || 0);

  const total =
    SALE_INV_AMT + SALE_EW + SALE_INS + SALE_RTO + SALE_OC + -SALE_DISC;
  setFormData((prevData) => ({
    ...prevData,
    TvIcmDtl: {
      ...prevData.TvIcmDtl,
      TTL_CTC: total.toFixed(2), // Convert total to string with 2 decimal places
    },
  }));
};


const totalmargin = () => {
  const SALE_INV_AMT = parseFloat(formData.TvIcmDtl?.SALE_INV_AMT || 0);
  const PurCost = parseFloat(formData.TvIcmMst?.PURCHASE_COST || 0);
  let net = SALE_INV_AMT - PurCost;
  if (isNaN(net) || net < 0) {
    net = 0;
  }
  setFormData((prevData) => ({
    ...prevData,
    TvIcmDtl: {
      ...prevData.TvIcmDtl,
      TOTAL_MARGIN: net.toFixed(2),
    },
  }));
};

useEffect(() => {
  totalmargin();
}, [formData.TvIcmMst?.totalexpenses, formData.TvIcmDtl?.SALE_INV_AMT]);

useEffect(() => {
  calculateMarginandtaxtablevalue();
}, [
  formData.TvIcmDtl?.SALE_INV_AMT,
  formData.TvIcmDtl?.GST_PERCT,
  formData.TvIcmDtl?.TOTAL_MARGIN,
  formData.TvIcmDtl?.GSTINC,
]);

const calculateMarginandtaxtablevalue = () => {
  if (formData.TvIcmDtl?.GSTINC == true) {
    const GST_PERCT = parseFloat(formData.TvIcmDtl?.GST_PERCT || 0);
    const totalmargin = parseFloat(formData.TvIcmDtl?.TOTAL_MARGIN || 0);
    const totalvalue = (totalmargin * 100) / (100 + GST_PERCT);
    const gstamt = totalmargin - totalvalue;
    setFormData((prevData) => ({
      ...prevData,
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        TOTAL_VALUE: totalvalue.toFixed(2),
        GST_AMT: gstamt.toFixed(2),
      },
    }));
  } else {
    const GST_PERCT = parseFloat(formData.TvIcmDtl?.GST_PERCT || 0);
    const totalmargin = parseFloat(formData.TvIcmDtl?.TOTAL_MARGIN || 0);
    const totalvalue = (totalmargin * GST_PERCT) / 100 + totalmargin;
    const gstamt = (totalmargin * GST_PERCT) / 100;
    setFormData((prevData) => ({
      ...prevData,
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        TOTAL_VALUE: totalvalue.toFixed(2),
        GST_AMT: gstamt.toFixed(2),
      },
    }));
  }
};

useEffect(() => {
  calculatenetprofitandloss();
}, [formData.TvIcmMst?.totalexpenses, formData.TvIcmDtl?.SALE_INV_AMT]);

const calculatenetprofitandloss = () => {
  const SALE_INV_AMT = parseFloat(formData.TvIcmDtl?.SALE_INV_AMT || 0);
  const totalexpenses = parseFloat(formData.TvIcmMst?.totalexpenses || 0);
  let net = SALE_INV_AMT - totalexpenses;
  setFormData((prevData) => ({
    ...prevData,
    TvIcmDtl: {
      ...prevData.TvIcmDtl,
      NET_PNL: net.toFixed(2),
    },
  }));
};


const handletab = (e) => {
  const allowedValues = [0, 12, 18];
  if (e.key === "Tab") {
    const value = e.target.value.trim();
    if (value === "" || allowedValues.includes(parseInt(value))) {
    } else {
      e.preventDefault();
      e.stopPropagation();
      setFormData((prevData) => ({
        ...prevData,
        TvIcmDtl: {
          ...prevData.TvIcmDtl,
          GST_PERCT: "",
        },
      }));
      showSideAlert(
        "Invalid GST Value. GST value should be 0, 12, or 18.",
        "warning"
      );
    }
  }
};

 
  return (
    <div className="grid grid-cols-12 gap-x-2   ">
        <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput redlabel="*" disabled={ formData?.clickedondelivered ? true :formData?.TvIcmMst?.Appr_1_Stat != null ? true :false} type="date" title="Sale Date" name="SALE_DATE" value={trimTimeFromIsoDate(formData.TvIcmMst?.SALE_DATE)} handleInputChange={handleinput} />
         </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput redlabel="*" disabled={ formData?.clickedondelivered ? true :formData?.TvIcmMst?.Appr_1_Stat != null ? true :false} type="number" className="text-right" title="Sale Invoice Amount" name="SALE_INV_AMT" value={formData.TvIcmDtl?.SALE_INV_AMT} handleInputChange={handleinput} />
      </div>

      <div className="lg:col-span-1 md:col-span-6 col-span-12" >
        <Einput onKeyDown={handletab} disabled={ formData?.clickedondelivered ? true :formData?.TvIcmMst?.Appr_1_Stat != null ? true :false} type="number" title="GST%" name="GST_PERCT" value={formData.TvIcmDtl?.GST_PERCT} handleInputChange={handleinput} />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12 ">
      <Echeckbox disabled={ formData?.clickedondelivered ? true :formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
                name={"GSTINC"}
                label={"GST INCLUDED"}
                value={formData.TvIcmDtl?.GSTINC}
                handleInputChange={handleinput}
              />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput disabled={ formData?.clickedondelivered ? true :formData?.TvIcmMst?.Appr_1_Stat != null ? true :false} type="number" className="text-right" title="GST Amount" name="GST_AMT" value={formData.TvIcmDtl?.GST_AMT} handleInputChange={handleinput} />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput disabled={ formData?.clickedondelivered ? true :formData?.TvIcmMst?.Appr_1_Stat != null ? true :false} type="number" className="text-right" title="Total Value" name="TOTAL_VALUE" value={formData.TvIcmDtl?.TOTAL_VALUE} handleInputChange={handleinput} />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput disabled={ formData?.clickedondelivered ? true :formData?.TvIcmMst?.Appr_1_Stat != null ? true :false} type="number" className="text-right" title="Total Margin" name="TOTAL_MARGIN" value={formData.TvIcmDtl?.TOTAL_MARGIN} handleInputChange={handleinput} />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput  disabled={ formData?.clickedondelivered ? true :formData?.TvIcmMst?.Appr_1_Stat != null ? true :false} type="number" className="text-right" title="RTO Charges " name="SALE_RTO" value={formData.TvIcmDtl?.SALE_RTO} handleInputChange={handleinput} />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput disabled={ formData?.clickedondelivered ? true :formData?.TvIcmMst?.Appr_1_Stat != null ? true :false} type="number" className="text-right" title="Insurance Amount " name="SALE_INS" value={formData.TvIcmDtl?.SALE_INS} handleInputChange={handleinput} />
      </div>

      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput disabled={ formData?.clickedondelivered ? true :formData?.TvIcmMst?.Appr_1_Stat != null ? true :false} type="number" className="text-right" title="Extended Warranty Amount" name="SALE_EW" value={formData.TvIcmDtl?.SALE_EW} handleInputChange={handleinput} />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput disabled={ formData?.clickedondelivered ? true :formData?.TvIcmMst?.Appr_1_Stat != null ? true :false} type="number" className="text-right" title="RF Teflon" name="RF_TEFLON" value={formData.TvIcmDtl?.RF_TEFLON} handleInputChange={handleinput} />
      </div>

      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput disabled={ formData?.clickedondelivered ? true :formData?.TvIcmMst?.Appr_1_Stat != null ? true :false} type="number" className="text-right" title="Other Charges " name="SALE_OC" value={formData.TvIcmDtl?.SALE_OC} handleInputChange={handleinput} />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput disabled={ formData?.clickedondelivered ? true :formData?.TvIcmMst?.Appr_1_Stat != null ? true :false} type="number" className="text-right" title="puc" name="SALE_PUC" value={formData.TvIcmDtl?.SALE_PUC} handleInputChange={handleinput} />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput disabled={ formData?.clickedondelivered ? true :formData?.TvIcmMst?.Appr_1_Stat != null ? true :false} type="number" className="text-right" title="Discount " name="SALE_DISC" value={formData.TvIcmDtl?.SALE_DISC} handleInputChange={handleinput} />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput disabled={ formData?.clickedondelivered ? true :formData?.TvIcmMst?.Appr_1_Stat != null ? true :false} type="number" className="text-right" title="Total Cost To Customer " name="TTL_CTC" value={formData.TvIcmDtl?.TTL_CTC} handleInputChange={handleinput} />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput disabled={ formData?.clickedondelivered ? true :formData?.TvIcmMst?.Appr_1_Stat != null ? true :false} type="number" className="text-right" title="Net Profit & Loss" name="NET_PNL" value={formData.TvIcmDtl?.NET_PNL} handleInputChange={handleinput} />
      </div>
      <div className="lg:col-span-12 md:col-span-12 col-span-12">
        <Einput redlabel="*" disabled={ formData?.clickedondelivered ? true :formData?.TvIcmMst?.Appr_1_Stat != null ? true :false} type="text" className="" title="Remark" name="SALE_REMARKS" value={formData?.TvIcmMst?.SALE_REMARKS} handleInputChange={handleinput} />
      </div>
      <div className="col-span-12 mt-2">
        <Simpaletable columns={columns} height={"146px"} data={tabledata} />
      </div>

    </div>
  )
}

export default Offerform