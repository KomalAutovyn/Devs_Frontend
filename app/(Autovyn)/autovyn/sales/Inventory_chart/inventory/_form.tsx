"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useState, useRef, useEffect } from "react";
import { FaTag, FaUsers } from "react-icons/fa";
import axios from "axios";
import { LuRefreshCcwDot } from "react-icons/lu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Swal from "sweetalert2";
import ATextArea from "@/components/atoms/textArea";
import Einput from "@/components/atoms/Einput";
import { EButton } from "@/components/atoms/Ebutton";
import { useFormData } from "./Context/FormDataContext";
import { useReactToPrint } from "react-to-print";
import { Button } from "@/components/ui/button";
import Printpage from "./print";
import InventorySelect from "@/components/atoms/inventoryselect";
import Eselect from "@/components/atoms/Eselect";
import HashloaderComponent from "@/components/Templates/hashloader";
import InventorySelect1 from "@/components/atoms/inventoryselect1";
import { useRouter } from "next/navigation";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { MdAccountCircle } from "react-icons/md";

const Categoryoption = [
  { value: "0", label: "Taxable" },
  { value: "1", label: "Nil Rated" },
  { value: "2", label: "Exempted" },
  { value: "3", label: "Non GST" },
  { value: "4", label: "Not a Supply" },
];

const Categoryoption1 = [
  { value: "0", label: "Eligible" },
  { value: "1", label: "In-Eligible" },
  { value: "2", label: "Exempted" },
  { value: "3", label: "Non GST" },
  { value: "4", label: "Not a Supply" },
  { value: "5", label: "Nil Rated" },
];

const itemtype = [
  { value: "2", label: "Parts" },
  { value: "3", label: "Service" },
  { value: "1", label: "Capital Goods" },
];

const registrationtype = [
  { value: "0", label: "Unknown" },
  { value: "1", label: "Composition" },
  { value: "2", label: "Consumer" },
  { value: "3", label: "Regular" },
  { value: "4", label: "Unregistered" },
];

const reverscharge = [
  { value: "0", label: "No" },
  { value: "1", label: "Yes" },
];

const Form = ({ flagno, heading }) => {
  const user = useCurrentUser();
  // console.log(flagno, "flagno");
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

  const formatDateInput = (date) => {
    const year = date.getFullYear();
    let month = (date.getMonth() + 1).toString().padStart(2, "0");
    let day = date.getDate().toString().padStart(2, "0");
    return `${year}-${month}-${day}`;
  };
  const CURRENTDATE = formatDateInput(new Date());

  const [formdata, setFormdata] = useState({
    Bill_Date: CURRENTDATE,
    Ref_Dt: "",
    Loc_Code: user?.branch,
    Tran_Type: "",
    Seq_No: "",
    Bill_No: "",
    print_name: "",
    LEDG_ACNT: "",
    LEDG_ACNT_LAB: "",
    Sale_Type: "",
    Narration: "",
    State_Code: "",
    GST: "",
    CUST_PAN: "",
    registration_type: "",
    Is_Rcm: "",
    DISP_ADD: "",
    Exp_Ledg4: "",
    Exp_Perc4: "",
    Exp_Amt4: "",
    Exp_Ledg5: "",
    Exp_Perc5: "",
    Exp_Amt5: "",
    Exp_Ledg6: "",
    Exp_Perc6: "",
    Exp_Amt6: "",
    Exp_Ledg7: "",
    Exp_Perc7: "",
    Exp_Amt7: "",
    Exp_Ledg8: "",
    Exp_Perc8: "",
    Exp_Amt8: "",
    CAN_RES: "",
  });

  const [booknameoption, setBooknameoption] = useState([]);
  const [ExpLedger, setExpLedger] = useState([]);
  const [IncomeLedger, setIncomeLedger] = useState([]);
  const [ExpenseLedger, setExpenseLedger] = useState([]);
  const [partyacoption, setPartyacoption] = useState([]);
  const [PartyacoptionSale, setPartyacoptionSale] = useState([]);
  const [ledgeroption, setLedgeroption] = useState([]);
  const [Brandsoption, setBrandsoption] = useState([]);
  const [batchoptions, setBatchoptions] = useState([]);
  const [Uomoption, setUomoption] = useState([]);
  const [isClicked, setIsClicked] = useState(false);
  const [EmpExperience, setEmpExperience] = useState([]);
  const [state, setState] = useState([]);
  const [currentRow, setCurrentRow] = useState({
    CURR_STOCK: "",
    SRNO: "",
    Sale_ledg1: "",
    Item_Name: "",
    // BATCH: "",
    // BRAND1: "",
    Location1: "",
    Cost_Center1: "",
    Category: "",
    Item_Type: "",
    HSN: "",
    Sup_Qty: "",
    UOM1: "",
    Basic_Price: "",
    discp: "",
    Disc_Amt: "",
    Taxable: "",
    Assessable_Rate: "",
    CGST_Perc: "",
    CGST: "",
    SGST_Perc: "",
    SGST: "",
    IGST_Perc: "",
    IGST: "",
    Cess_Perc: "",
    Cess_Amt: "",
    Inv_Amt: "",
  });
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const [Branch, setBranch] = useState([]);
  const [itemnamedropdown, setItemnamedropdown] = useState(null);
  const [itemnameinput, setItemnameinput] = useState(true);
  const [CostCenter, setCostCenter] = useState([]);
  const [Nature, setNature] = useState();
  const [ItemNames, setItemNames] = useState([]);
  const [ItemNamesforfilter, setItemNamesforfilter] = useState([]);
  const [Heading, setHeading] = useState();
  const [GstsFlag, setGstsFlag] = useState(2);
  const [statecode, setStatecode] = useState();
  const [Headingnameforsave, setHeadingnameforsave] = useState();
  const [showbatchInput, setShowbatchInput] = useState();
  const [showbatchDropdown, setShowbatchDropdown] = useState();
  const [showBranddropdow, setShowBranddropdow] = useState();
  const [selectedLabel, setSelectedLabel] = useState({
    Sale_ledg1Label: "",
    Item_NameLabel: "",
    // BRAND1Label: "",
    Location1Label: "",
    Cost_Center1Label: "",
    UOM1Label: "",
    Item_TypeLabel: "",
    CategoryLabel: "",
  });
  const { formData1, setFormData1 } = useFormData();
  const [ErrorMassage, setErrorMassage] = useState({});
  const [ValidDates, setValidDates] = useState({});
  const [CURR_STOCKDisabled, setCURR_STOCKDisabled] = useState(false);
  const [isBRAND1Disabled, setIsBRAND1Disabled] = useState(false);
  const [Qty, setQty] = useState(true);
  const [isItem_TypeDisabled, setisItem_TypeDisabled] = useState(false);
  const [isdiscpDisabled, setIsdiscpDisabled] = useState(false);
  const [isUOM1Disabled, setIsUOM1Disabled] = useState(false);
  const [isBasic_PriceDisabled, setBasic_PriceDisabled] = useState(false);
  const [isHSNDisabled, setIsHSNDisabled] = useState(false);
  const [isCategoryDisabled, setIsCategoryDisabled] = useState(false);
  const [isLocation1Disabled, setIsLocation1Disabled] = useState(false);
  const [cgstprec, setCgstprec] = useState([]);
  const [igstprec, setIgstprec] = useState([]);
  const [cessprec, setCessprec] = useState([]);
  const [categoryoption, setcategoryoption] = useState(Categoryoption1);
  const [Isprint_name, setIsprint_name] = useState(false);
  const [IsState_Code, setIsState_Code] = useState(false);
  const [IsGST, setIsGST] = useState(false);
  const [Gstrequire, setGstrequire] = useState(false);
  const [selectedRowIndex, setSelectedRowIndex] = useState(-1);
  const [isLoading, setIsLoading] = useState(false);
  const [qtyflag, setQtyflag] = useState(2);
  const [Totalqty, setTotalqty] = useState();
  const [totalsaleItem, setTotalsaleItem] = useState({});
  const srnoInputRef = useRef(null);
  const [allowDecimal, setAllowDecimal] = useState(false);


  const handleKeyDown = (e) => {
    if (e.key === "Tab" && !e.shiftKey) {
      e.preventDefault();
      if (srnoInputRef.current) {
        srnoInputRef.current.focus();
      }
    }
  };
  const handleLabelChange = (name, label) => {
    // console.log(label, "labeldsfcdfv");
    if (name === "Item_Name") {
      const firstPipeIndex = label?.indexOf("|");
      const secondPipeIndex = label?.indexOf("|", firstPipeIndex + 1);
      // console.log(firstPipeIndex, "firstPipeIndex");
      if (
        firstPipeIndex !== -1 &&
        secondPipeIndex !== -1 &&
        secondPipeIndex > firstPipeIndex
      ) {
        const modifiedLabel = label
          .slice(firstPipeIndex + 1, secondPipeIndex)
          .trim(); // Trim whitespace around the extracted label
        return modifiedLabel;
      } else {
        console.warn("Unexpected label format for Item_Name:", label);
      }
    } else {
      const modifiedName = name + "Label";
      return label;
    }
  };

  useEffect(() => {
    console.log(ItemNamesforfilter, "ItemNames");
    console.log(currentRow, "currentRow");
    const filteredArray = ItemNamesforfilter?.filter(
      (obj) => obj.value == currentRow?.Item_Name
    );

    console.log(filteredArray, "filteredArray");

    if (filteredArray && filteredArray.length > 0) {
      const modifiedLabel = handleLabelChange(
        "Item_Name",
        filteredArray[0]?.label
      );

      console.log(modifiedLabel, "modifiedLabel");
      setSelectedLabel((prev) => ({
        ...prev,
        Item_NameLabel: modifiedLabel,
      }));
    }
  }, [currentRow?.Item_Name]);
  useEffect(() => {
    // console.log(currentRow, "currentRow");
  }, [currentRow]);

  useEffect(() => {
    if (flagno == "1") {
      if (formdata.registration_type == "4") {
        formdata.GST;
        setFormdata((prev) => ({
          ...prev,
          GST: null,
        }));
      }
      if (formdata.registration_type == "3") {
        setcategoryoption(
          Categoryoption1.filter((option) =>
            ["0", "1", "3"].includes(option.value)
          )
        );
      } else {
        setcategoryoption(
          Categoryoption1.filter((option) =>
            ["2", "4", "5"].includes(option.value)
          )
        );
      }
    } else {
      setcategoryoption(Categoryoption);
    }
  }, [formdata?.registration_type]);

  useEffect(() => {
    const filteredArray = ExpLedger?.filter(
      (obj) => obj.value == currentRow?.Sale_ledg1
    );
    setSelectedLabel((prev) => ({
      ...prev,
      Sale_ledg1Label: filteredArray[0]?.label,
    }));
  }, [currentRow?.Sale_ledg1]);

  // useEffect(() => {
  //   const filteredArray = partyacoption?.filter(
  //     (obj) => obj.value == formdata?.LEDG_ACNT
  //   );
  //   console.log(LEDG_ACNT_LAB,'LEDG_ACNT_LAB')
  //   setFormdata((prev) => ({
  //     ...prev,
  //     LEDG_ACNT_LAB: filteredArray[0]?.label,
  //   }));
  // }, [formdata?.LEDG_ACNT]);

  // useEffect(() => {
  //   const filteredArray = Brandsoption?.filter(
  //     (obj) => obj.value == currentRow?.BRAND1
  //   );
  //   setSelectedLabel((prev) => ({
  //     ...prev,
  //     BRAND1Label: filteredArray[0]?.label,
  //   }));
  // }, [currentRow?.BRAND1]);

  useEffect(() => {
    const filteredArray = Branch?.filter(
      (obj) => obj.value == currentRow?.Location1
    );
    setSelectedLabel((prev) => ({
      ...prev,
      Location1Label: filteredArray[0]?.label,
    }));
  }, [currentRow?.Location1]);

  useEffect(() => {
    const filteredArray = CostCenter?.filter(
      (obj) => obj.value == currentRow?.Cost_Center1
    );
    setSelectedLabel((prev) => ({
      ...prev,
      Cost_Center1Label: filteredArray[0]?.label,
    }));
  }, [currentRow?.Cost_Center1]);

  useEffect(() => {
    if (flagno == 1) {
      let array = formData1.TRAN_TYPE == 1 ? Categoryoption : Categoryoption1;
      const filteredArray = array?.filter(
        (obj) => obj.value == currentRow?.Category
      );
      // if (filteredArray[0]?.label) {
      setSelectedLabel((prev) => ({
        ...prev,
        CategoryLabel: filteredArray[0]?.label || null,
      }));
    } else {
      let array = formData1.TRAN_TYPE == 1 ? Categoryoption1 : Categoryoption;
      const filteredArray = array?.filter(
        (obj) => obj.value == currentRow?.Category
      );
      // if (filteredArray[0]?.label) {
      setSelectedLabel((prev) => ({
        ...prev,
        CategoryLabel: filteredArray[0]?.label || null,
      }));
    }
    // } else {
    //   setCurrentRow((prev) => ({
    //     ...prev,
    //     Category: null
    //   }));
    // }
  }, [currentRow?.Category]);

  useEffect(() => {
    const filteredArray = itemtype?.filter(
      (obj) => obj.value == currentRow?.Item_Type
    );
    setSelectedLabel((prev) => ({
      ...prev,
      Item_TypeLabel: filteredArray[0]?.label,
    }));
  }, [currentRow?.Item_Type]);

  useEffect(() => {
    const filteredArray = Uomoption?.filter(
      (obj) => obj.value == currentRow?.UOM1
    );
    setSelectedLabel((prev) => ({
      ...prev,
      UOM1Label: filteredArray[0]?.label,
    }));
  }, [currentRow?.UOM1]);

  //for readonly the input fields cgst sgst igst
  // useEffect(() => {
  //   if (
  //     statecode == undefined ||
  //     formdata?.State_Code == undefined ||
  //     statecode == "" ||
  //     formdata?.State_Code == ""
  //   ) {
  //     setGstsFlag(2);
  //   } else if (statecode == formdata?.State_Code) {
  //     setGstsFlag(1); // Both are equal
  //     // console.log("1 one");
  //     if (GstsFlag != 1 && !formData1.UTD) {
  //       // console.log("1 GstsFlag");

  //       setEmpExperience((EmpExperience) =>
  //         EmpExperience.map((row) => ({
  //           ...row,
  //           CGST_Perc: parseFloat(row.IGST_Perc) / 2,
  //           CGST: parseFloat(row.IGST) / 2,
  //           SGST_Perc: parseFloat(row.IGST_Perc) / 2,
  //           SGST: parseFloat(row.IGST) / 2,
  //           IGST_Perc: "0.00",
  //           IGST: "0.00",
  //         }))
  //       );
  //     }
  //   } else {
  //     setGstsFlag(0); // Both are not equal
  //     // console.log("2 one");

  //     if (GstsFlag != 0 && !formData1.UTD) {
  //       // console.log("2 GstsFlag");

  //       setEmpExperience((EmpExperience) =>
  //         EmpExperience.map((row) => ({
  //           ...row,
  //           IGST_Perc: parseFloat(row.CGST_Perc) * 2,
  //           IGST: parseFloat(row.CGST) * 2,
  //           CGST_Perc: "0.00",
  //           CGST: "0.00",
  //           SGST_Perc: "0.00",
  //           SGST: "0.00",
  //         }))
  //       );
  //     }
  //   }
  // }, [statecode, formdata?.State_Code]);

  useEffect(() => {
    if (
      statecode == undefined ||
      formdata?.State_Code == undefined ||
      statecode == "" ||
      formdata?.State_Code == ""
    ) {
      setGstsFlag(2);
    } else if (statecode == formdata?.State_Code) {
      // Same state - convert IGST to CGST+SGST for ALL rows
      setGstsFlag(1);

      setEmpExperience((EmpExperience) =>
        EmpExperience.map((row) => {
          // Convert IGST to CGST+SGST
          if (row.IGST_Perc && parseFloat(row.IGST_Perc) > 0) {
            return {
              ...row,
              CGST_Perc: (parseFloat(row.IGST_Perc) / 2).toFixed(2),
              CGST: (parseFloat(row.IGST) / 2).toFixed(2),
              SGST_Perc: (parseFloat(row.IGST_Perc) / 2).toFixed(2),
              SGST: (parseFloat(row.IGST) / 2).toFixed(2),
              IGST_Perc: "0.00",
              IGST: "0.00",
            };
          }
          // Keep existing CGST+SGST values
          return row;
        })
      );
    } else {
      // Different state - convert CGST+SGST to IGST for ALL rows
      setGstsFlag(0);

      setEmpExperience((EmpExperience) =>
        EmpExperience.map((row) => {
          // Convert CGST+SGST to IGST
          if (row.CGST_Perc && parseFloat(row.CGST_Perc) > 0) {
            return {
              ...row,
              IGST_Perc: (parseFloat(row.CGST_Perc) * 2).toFixed(2),
              IGST: (parseFloat(row.CGST) * 2).toFixed(2),
              CGST_Perc: "0.00",
              CGST: "0.00",
              SGST_Perc: "0.00",
              SGST: "0.00",
            };
          }
          // Keep existing IGST values
          return row;
        })
      );
    }
  }, [statecode, formdata?.State_Code]);

  useEffect(() => {
    // console.log(EmpExperience, "EmpExperience");
  }, [EmpExperience]);
  //inventory or not
  useEffect(() => {
    showitemtype();
  }, [Nature?.INV_Book]);

  const showitemtype = () => {
    if (Nature?.INV_Book == 1 && Nature?.Book_type == 7) {
      setItemnamedropdown(true);
      setItemnameinput(false);
      setHeading("Inventory");
      setShowbatchInput(true);
      setShowbatchDropdown(false);
      setShowBranddropdow(true);
      setCurrentRow((prevRow) => ({
        ...prevRow,
        Item_Code: null,
      }));
    } else if (Nature?.INV_Book == 1 && Nature?.Book_type == 8) {
      setItemnamedropdown(true);
      setItemnameinput(false);
      setHeading("Inventory");
      setShowbatchDropdown(true);
      setShowbatchInput(false);
      setShowBranddropdow(true);
      setCurrentRow((prevRow) => ({
        ...prevRow,
        Item_Code: null,
      }));
    } else {
      setItemnamedropdown(false);
      setItemnameinput(true);
      setHeading("");
      setShowbatchDropdown(false);
      setShowbatchInput(false);
      setShowBranddropdow(false);
      setCurrentRow((prevRow) => ({
        ...prevRow,
        Item_Code: null,
      }));
    }
  };

  //for heading name
  useEffect(() => {
    setHeadingname();
  }, [Heading, heading]);
  const setHeadingname = () => {
    if (heading == "Purchase" && Heading == "Inventory") {
      setHeadingnameforsave(1);
    } else if (heading == "Purchase" && Heading == "") {
      setHeadingnameforsave(7);
    } else if (heading == "Sale" && Heading == "Inventory") {
      setHeadingnameforsave(2);
    } else if (heading == "Sale" && Heading == "") {
      setHeadingnameforsave(8);
    } else {
    }
  };

  const handleInputChange2 = (name: keyof RowData, value: string) => {
    if (name === "Item_Name") {
      const hasPurchaseRight = user?.Deal.includes("3.2.1");
      const hasSaleRight = user?.Deal.includes("3.2.2");

      if (
        (flagno == "1" && hasPurchaseRight) ||
        (flagno == "2" && hasSaleRight)
      ) {
        const isalready = EmpExperience.filter(
          (item) => item.Item_Name === value
        );
        if (isalready.length > 0) {
          showSideAlert("Item Cannot Be Added More Than Once", "warning");
          setCurrentRow({ HSN: "", Basic_Price: "", CURR_STOCK: "" });
          return;
        }
      }
    }
    // currentRow?.Item_Name
    if (value === "") {
      setCurrentRow((prevRow) => ({
        ...prevRow,
        [name]: "",
      }));
      return; // Exit early if clearing the value
    }

    if (name === "Sup_Qty" && Heading === "Inventory" && heading === "Sale") {
      if (value === "") {
        setCurrentRow((prevRow) => ({
          ...prevRow,
          [name]: "",
        }));
        return; // Exit early if clearing the value
      }
      const allstock = parseInt(currentRow.CURR_STOCK, 10);
      const supQty = parseInt(value, 10) || 0;

      const key = currentRow.Item_Name;
      const valuekey = totalsaleItem[key];
      // console.log(valuekey, "valuekey");

      const totalvaluekey = (valuekey || 0) + supQty; // Ensure valuekey is a number

      if (valuekey !== undefined) {
        // console.log(totalvaluekey, "totalvaluekey");
        if (allstock >= totalvaluekey) {
          setCurrentRow((prevRow) => ({
            ...prevRow,
            [name]: value,
          }));
        } else {
          showSideAlert("QTY must be less than IN-STOCK QTY", "warning");
        }
      } else {
        if (allstock >= supQty) {
          setCurrentRow((prevRow) => ({
            ...prevRow,
            [name]: value,
          }));
        } else {
          showSideAlert("QTY must be less than IN-STOCK QTY", "warning");
        }
      }
    } else if (
      name === "Sale_ledg1" &&
      (!formdata?.State_Code || !formdata?.registration_type)
    ) {
      showSideAlert(
        "Please Select  Place of Supply And  registration type",
        "warning"
      );
      setCurrentRow((prevRow) => ({
        ...prevRow,
        [name]: null,
      }));
    } else {
      setCurrentRow((prevRow) => ({
        ...prevRow,
        [name]: value,
      }));
    }
  };
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedLedg, setSelectedLedg] = useState(null);
  const [IsDoublecick, setIsDoublecick] = useState(false);

  // const handleRowDoubleClick = async (rowData, index) => {
  //   console.log(rowData, "rowData");
  //   setIsDoublecick(true);

  //   const key = rowData.Item_Name;
  //   // console.log(key, "key");
  //   const valuekey = totalsaleItem[key];
  //   // console.log(valuekey, "valuekey");

  //   const remainvalue = valuekey - rowData.Sup_Qty;
  //   // console.log(remainvalue, "remainvalue");
  //   // console.log(rowData, "rowData");

  //   setTotalsaleItem((prevRow) => ({
  //     ...prevRow,
  //     [key]: remainvalue,
  //   }));
  //   setSelectedRowIndex(index);
  //   setCurrentRow({
  //     ...rowData,
  //     Item_Name: rowData.Item_Name,
  //     Item_NameLabel: rowData.Item_NameLabel,
  //     CGST_Perc:
  //       GstsFlag === 1
  //         ? rowData.CGST_Perc
  //           ? rowData.CGST_Perc
  //           : parseFloat(rowData.IGST_Perc) / 2
  //         : "",
  //     CGST:
  //       GstsFlag === 1
  //         ? rowData.CGST
  //           ? rowData.CGST
  //           : parseFloat(rowData.IGST) / 2
  //         : "",
  //     SGST_Perc:
  //       GstsFlag === 1
  //         ? rowData.SGST_Perc
  //           ? rowData.SGST_Perc
  //           : parseFloat(rowData.IGST_Perc) / 2
  //         : "",
  //     SGST:
  //       GstsFlag === 1
  //         ? rowData.SGST
  //           ? rowData.SGST
  //           : parseFloat(rowData.IGST) / 2
  //         : "",
  //     IGST_Perc:
  //       GstsFlag === 0
  //         ? rowData.IGST_Perc
  //           ? rowData.IGST_Perc
  //           : parseFloat(rowData.CGST_Perc) * 2
  //         : "",
  //     IGST:
  //       GstsFlag === 0
  //         ? rowData.IGST
  //           ? rowData.IGST
  //           : parseFloat(rowData.IGST) * 2
  //         : "",
  //   });
  //   console.log(rowData.Item_Name, "rowData.Item_Name");
  //   const itemValue = rowData.Item_Name;
  //   const fetchedItems = await masterdataItems(itemValue);
  //   const labels = fetchedItems.map((item) => item.value);
  //   const selected = labels.find((item) => item === itemValue);
  //   console.log(selected, "selected");
  //   if (selected) {
  //     setSelectedItem(selected);
  //   }
  // };

  const handleRowDoubleClick = async (rowData, index) => {
    console.log(rowData, "rowData");
    setIsDoublecick(false);

    const key = rowData.Item_Name;
    const valuekey = totalsaleItem[key];
    const remainvalue = valuekey - rowData.Sup_Qty;

    setTotalsaleItem((prevRow) => ({
      ...prevRow,
      [key]: remainvalue,
    }));
    setSelectedRowIndex(index);

    // Use the actual values from the database without recalculating
    setCurrentRow({
      ...rowData,
      // Use the actual saved values - don't recalculate based on current GstsFlag
      CGST_Perc: rowData.CGST_Perc || "",
      CGST: rowData.CGST || "",
      SGST_Perc: rowData.SGST_Perc || "",
      SGST: rowData.SGST || "",
      IGST_Perc: rowData.IGST_Perc || "",
      IGST: rowData.IGST || "",
    });

    const itemValue = rowData.Item_Name;
    const fetchedItems = await masterdataItems(itemValue);
    const labels = fetchedItems.map((item) => item.value);
    const selected = labels.find((item) => item === itemValue);

    if (selected) {
      setSelectedItem(selected);
    }
  };

  const masterdata = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/findMasters`,
        {
          multi_loc: user?.branch,
          flag: flagno,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(result.data, "result.data");
      setBooknameoption(result.data.book_mst);
      setExpLedger(result.data.PostLedg);
      setExpenseLedger(result.data.ExpenseLedger);
      setIncomeLedger(result.data.IncomeLedger);
      setPartyacoption(result.data.VendorAc);
      setPartyacoptionSale(result.data.VendorAcSale);
      setLedgeroption(result.data.ExpLedger);
      setState(result.data.States);
      setBranch(result.data.AllBranches);
      setItemNames(result.data.ItemNames);
      setItemNamesforfilter(result.data.ItemNamesforfilter);
      setBrandsoption(result.data.BRANDS);
      setUomoption(result.data.UOM);
      setCostCenter(result.data.Cost_Center);
      if (!formData1.TRAN_Id) {
        if (flagno == "1" || flagno == "2") {
          const bookWithInvBook1 = result.data.book_mst.find(
            (book) => book.Inv_Book == 1
          );
          if (bookWithInvBook1) {
            setFormdata((prev) => ({
              ...prev,
              Tran_Type: bookWithInvBook1.value,
              Bill_Date: CURRENTDATE,
            }));
          }
        }
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const masterdataItems = async (inputValue) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/findMastersItems`,
        { search: inputValue, Loc_Code: user?.branch, TRAN_TYPE: flagno },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      return result.data.ItemNames;
    } catch (error) {
      console.error("Error fetching data:", error);
      return [];
    }
  };
  const masterdataledgers = async (inputValue) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/findMastersLedger`,
        { search: inputValue, Loc_Code: user?.branch, ENTRTYPE: flagno },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      return result.data.LedgerNames;
    } catch (error) {
      console.error("Error fetching data:", error);
      return [];
    }
  };

  const handleInputForm = (name, value) => {
    const gstRegex =
      /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/;
    const PanRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (name === "GST") {
      if (formdata && ["1", "2", "3"].includes(formdata.registration_type)) {
        if (value && !gstRegex.test(value)) {
          setErrorMassage({
            ...ErrorMassage,
            gstmassage: "Invalid GST Number",
          });
        } else {
          setErrorMassage({ ...ErrorMassage, gstmassage: "" });
        }
        // showSideAlert("Invalid GST No.", "warning");
      } else {
        setErrorMassage({ ...ErrorMassage, gstmassage: "" });
      }
    } else if (name === "CUST_PAN") {
      if (value && !PanRegex.test(value)) {
        setErrorMassage({
          ...ErrorMassage,
          PanMessage: "Invalid PAN Number",
        });
      } else {
        setErrorMassage({ ...ErrorMassage, PanMessage: "" });
      }
    } else if (name === "Narration") {
      if (!value || value.length > 10) {
        setErrorMassage({ ...ErrorMassage, narrationmassage: "" });
      } else {
        setErrorMassage({
          ...ErrorMassage,
          narrationmassage: "NARRATION CAN'T BE BLANK",
        });
      }
    } else if (
      name === "Exp_Perc4" ||
      name === "Exp_Perc5" ||
      name === "Exp_Perc6" ||
      name === "Exp_Perc7" ||
      name === "Exp_Perc8"
    ) {
      if (parseInt(value) > 100) {
        value = 100;
        showSideAlert("Please Fill Percent Below 100", "warning");
      }
    } else if (name === "State_Code" && !value) {
      showSideAlert("Place of supply can not be Empty", "warning");

      return;
    }

    setFormdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    masterdata();
    masterdataItems();
    masterdataledgers();
  }, [flagno]);

  useEffect(() => {
    if (formdata?.Tran_Type) {
      bill_no_api();
      Seq_no_api();
    }
  }, [formdata?.Tran_Type]);

  const bill_no_api = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/FindInvNo`,
        {
          book: formdata.Tran_Type,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      if (formData1?.TRAN_Id) {
        setNature(result.data.nature[0]);
      } else {
        // console.log(result.data.nature[0], "result.data.nature[0]");
        setFormdata((prev) => ({
          ...prev,
          Bill_No: result.data.inv_no.bill_no,
        }));
        setNature(result.data.nature[0]);
      }
    } catch (error) {
      console.error("Error fetching bill number:", error);
    }
  };

  const Seq_no_api = async () => {
    if (!formData1.TRAN_Id)
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Accounts/FindSeqNo`,
          {
            Tran_Type: formdata.Tran_Type,
          },
          {
            headers: { compcode: user?.Comp_Code, name: user?.name },
          }
        );
        setFormdata((prev) => ({
          ...prev,
          Seq_No: result.data.Seq_No,
        }));
        setValidDates(result.data.ValidDates);
      } catch (error) {
        console.error("Error fetching sequence number:", error);
      }
  };

  useEffect(() => {
    if (currentRow?.Item_Name && !IsDoublecick) {
      ItemDataFetchapi();
    }
  }, [currentRow?.Item_Name]);

  const ItemDataFetchapi = async () => {
    console.log("komalalal");
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Inventory/ItemDataFetch`,
        {
          UTD: currentRow?.Item_Name,
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      // setQtyflag(1)
      // console.log(result.data.Items.ITEM_TYPE, "result.data.Items.ITEM_TYPE");
      if (
        Heading == "Inventory" &&
        heading == "Sale" &&
        result.data.Items.ITEM_TYPE !== "3"
      ) {
        if (
          result.data.Items.CURR_STOCK == null ||
          result.data.Items.CURR_STOCK <= 0
        ) {
          showSideAlert("In-Stock Quantity not Available", "warning");
          setCurrentRow({ HSN: "", Basic_Price: "", CURR_STOCK: "" });
          return;
        }
      }
      setBatchoptions(result.data.BATCH);
      setIsBRAND1Disabled(result.data.Items.BRAND ? true : false);
      setQty(result.data.Items.ITEM_TYPE == 3 ? false : true);
      setIsCategoryDisabled(result.data.Items.Category ? true : false);
      setIsUOM1Disabled(result.data.Items.UOM ? true : false);
      // setIsHSNDisabled(result.data.Items.HSN ? true : false);
      setIsLocation1Disabled(true);
      setisItem_TypeDisabled(result.data.Items.ITEM_TYPE ? true : false);
      // setBasic_PriceDisabled(result.data.Items.SALE_PRICE ? true : false);
      setIsdiscpDisabled(result.data.Items.DISCOUNT_PERCT ? true : false);
      setCURR_STOCKDisabled(result.data.Items.CURR_STOCK ? true : false);
      // console.log(user?.branch, "user?.branch", result.data.Items.Location);
      const item = result.data.Items;
      setAllowDecimal(item.ALLOW_DECIMAL === 1);

      setCurrentRow((prevRow) => ({
        ...prevRow,
        CURR_STOCK: result.data.Items.CURR_STOCK
          ? result.data.Items.CURR_STOCK
          : "",
        BRAND1: result.data.Items.BRAND
          ? result.data.Items.BRAND
          : currentRow.BRAND1,
        discp: result.data.Items.DISCOUNT_PERCT
          ? result.data.Items.DISCOUNT_PERCT
          : currentRow.discp,
        UOM1: result.data.Items.UOM ? result.data.Items.UOM : currentRow.UOM1,
        HSN: result.data.Items.HSN ? result.data.Items.HSN : currentRow.HSN,
        // Category: result.data.Items.ITEM_CAT
        //   ? result.data.Items.ITEM_CAT
        //   : currentRow.Category,
        Location1: user?.branch?.toString(),
        Basic_Price: result.data.Items.SALE_PRICE
          ? result.data.Items.SALE_PRICE
          : currentRow.Basic_Price,
        Item_Type: result.data.Items.ITEM_TYPE
          ? result.data.Items.ITEM_TYPE
          : currentRow.Item_Type,
        Sale_ledg1:
          flagno == "1"
            ? result.data.Items.PurchasePostLedg
            : flagno == "2"
            ? result.data.Items.SalePostLedg
            : currentRow.Item_Type,
        Sup_Qty: result.data.Items.ITEM_TYPE == 3 ? 1 : currentRow.Sup_Qty,
      }));
      if (formdata?.registration_type !== 4 || flagno == 2) {
        if (GstsFlag == 1) {
          setCurrentRow((prevRow) => ({
            ...prevRow,
            CGST_Perc: result.data.Items.GST_RATE
              ? parseFloat(result.data.Items.GST_RATE) / 2
              : "",
            SGST_Perc: result.data.Items.GST_RATE
              ? parseFloat(result.data.Items.GST_RATE) / 2
              : "",
          }));
        } else {
          setCurrentRow((prevRow) => ({
            ...prevRow,
            IGST_Perc: result.data.Items.GST_RATE
              ? result.data.Items.GST_RATE
              : "",
          }));
        }
        // calculategsts();
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    if (formdata?.LEDG_ACNT) {
      selectstate();
      gstflagapi();
    }
  }, [formdata?.LEDG_ACNT]);

  const selectstate = async () => {
    if (!formData1.TRAN_Id) {
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Accounts/FindLedgerData`,
          {
            Ledg_Code: formdata?.LEDG_ACNT,
            Loc_Code: user?.branch,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        // setIsState_Code(result.data.Data?.State_Code && result.data.Data?.State_Code !==0 ? true : false);
        // setIsprint_name(result.data.Data?.print_name ? true : false);
        // setIsGST(result.data.Data?.GST ? true : false);
        const filteredArray = partyacoption?.filter(
          (obj) => obj.value == formdata?.LEDG_ACNT
        );
        // console.log(LEDG_ACNT_LAB, "LEDG_ACNT_LAB");
        setFormdata((prev) => ({
          ...prev,
          LEDG_ACNT_LAB: filteredArray[0]?.label,
        }));
        setFormdata((prev) => ({
          ...prev,
          GST: result.data.Data?.GST_No,
          CUST_PAN: result.data.Data?.Ledg_Pan,
          DISP_ADD: result.data.Data?.DISP_ADD,
          State_Code:
            result.data.Data?.State_Code && result.data.Data?.State_Code !== 0
              ? result.data.Data?.State_Code
              : null,
          print_name: result.data.Data?.print_name
            ? result.data.Data?.print_name
            : formdata.LEDG_ACNT_LAB,
        }));
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }
  };

  const gstflagapi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/BranchState`,
        {
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setStatecode(result.data.State_Code);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    gstvalueapi();
  }, [currentRow.Item_Type]);

  const gstvalueapi = async () => {
    // console.log(currentRow.Item_Type, "currentRow.Item_Type");
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Inventory/ItemTaxRates`,
        {
          ITEM_TYPE: currentRow.Item_Type,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setCessprec(result.data.CessRates);
      setCgstprec(result.data.GstHalfRates);
      setIgstprec(result.data.GstRates);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    BasicValue();
  }, [currentRow?.Sup_Qty, currentRow?.Basic_Price]);

  const BasicValue = () => {
    let Sup_Qty = parseFloat(currentRow?.Sup_Qty || 0);
    let Basic_Price = parseFloat(currentRow?.Basic_Price || 0);
    let BasicValue = Sup_Qty * Basic_Price;
    setCurrentRow((prevData) => ({
      ...prevData,
      Taxable: parseFloat(BasicValue).toFixed(2),
    }));
  };

  useEffect(() => {
    Assessablevalue();
  }, [currentRow?.discp, currentRow?.Taxable]);

  const Assessablevalue = () => {
    let DiscP = parseFloat(currentRow?.discp || 0);
    let BasicValue = parseFloat(currentRow?.Taxable || 0);
    let DisAmt = (BasicValue * DiscP) / 100;
    let Assessable_Rat = BasicValue - DisAmt;
    setCurrentRow((prevData) => ({
      ...prevData,
      Assessable_Rate: parseFloat(Assessable_Rat).toFixed(2),
      Disc_Amt: parseFloat(DisAmt).toFixed(2),
    }));
  };

  useEffect(() => {
    calculategsts();
  }, [
    currentRow?.Assessable_Rate,
    currentRow?.CGST_Perc,
    currentRow?.SGST_Perc,
    currentRow?.IGST_Perc,
    currentRow?.Cess_Perc,
  ]);

  const calculategsts = () => {
    let Assessable_Rate = parseFloat(currentRow?.Assessable_Rate || 0);
    let CGST_Perc = parseFloat(currentRow?.CGST_Perc || 0);
    let SGST_Perc = parseFloat(currentRow?.SGST_Perc || 0);
    let IGST_Perc = parseFloat(currentRow?.IGST_Perc || 0);
    let Cess_Perc = parseFloat(currentRow?.Cess_Perc || 0);
    // console.log(SGST_Perc, "SGST_Perc");
    let CGST_Am = (Assessable_Rate * CGST_Perc) / 100;
    let SGST_Am = (Assessable_Rate * SGST_Perc) / 100;
    let IGST_Am = (Assessable_Rate * IGST_Perc) / 100;
    let Cess_Am = (Assessable_Rate * Cess_Perc) / 100;
    // console.log(SGST_Am, "SGST_Am");
    let totalTaxAmt = Assessable_Rate + CGST_Am + SGST_Am + IGST_Am + Cess_Am;
    setCurrentRow((prevData) => ({
      ...prevData,
      CGST: parseFloat(CGST_Am).toFixed(2),
      SGST: parseFloat(SGST_Am).toFixed(2),
      IGST: parseFloat(IGST_Am).toFixed(2),
      Cess_Amt: parseFloat(Cess_Am).toFixed(2),
      Inv_Amt: parseFloat(totalTaxAmt).toFixed(2),
    }));
  };

  let totalAssessableRate = 0;
  let totalCGST = 0;
  let totalSGST = 0;
  let totalIGST = 0;
  let totalDisc_Amt = 0;
  let totalCess_Amt = 0;
  let totalInv_Amt = 0;
  let totaltotalinvoce = 0;
  let totalTaxable = 0;

  EmpExperience?.forEach((obj) => {
    totalAssessableRate += parseFloat(obj["Assessable_Rate"]);
    totalCGST += parseFloat(obj["CGST"]);
    totalSGST += parseFloat(obj["SGST"]);
    totalIGST += parseFloat(obj["IGST"]);
    totalCess_Amt += parseFloat(obj["Cess_Amt"]);
    totalDisc_Amt += parseFloat(obj["Disc_Amt"]);
    totalInv_Amt += parseFloat(obj["Inv_Amt"]);
    totaltotalinvoce += parseFloat(obj["totalinvoce"]);
    totalTaxable += parseFloat(obj["Taxable"]);
  });

  useEffect(() => {
    tableamount();
  }, [
    currentRow?.Assessable_Rate,
    formdata?.Exp_Perc4,
    formdata?.Exp_Perc5,
    formdata?.Exp_Perc6,
    formdata?.Exp_Perc7,
    formdata?.Exp_Perc8,
  ]);
  const tableamount = () => {
    let Exp_Perc4 = parseFloat(formdata?.Exp_Perc4 || 0);
    let Exp_Perc5 = parseFloat(formdata?.Exp_Perc5 || 0);
    let Exp_Perc6 = parseFloat(formdata?.Exp_Perc6 || 0);
    let Exp_Perc7 = parseFloat(formdata?.Exp_Perc7 || 0);
    let Exp_Perc8 = parseFloat(formdata?.Exp_Perc8 || 0);
    let Exp_Amt4 = (totalAssessableRate * Exp_Perc4) / 100;
    let Exp_Amt5 = (totalAssessableRate * Exp_Perc5) / 100;
    let Exp_Amt6 = (totalAssessableRate * Exp_Perc6) / 100;
    let Exp_Amt7 = (totalAssessableRate * Exp_Perc7) / 100;
    let Exp_Amt8 = (totalAssessableRate * Exp_Perc8) / 100;
    let totalexpenses = Exp_Amt4 + Exp_Amt5 + Exp_Amt6 + Exp_Amt7 + Exp_Amt8;
    setFormdata((prevData) => ({
      ...prevData,
      Exp_Amt4: parseFloat(Exp_Amt4).toFixed(2),
      Exp_Amt5: parseFloat(Exp_Amt5).toFixed(2),
      Exp_Amt6: parseFloat(Exp_Amt6).toFixed(2),
      Exp_Amt7: parseFloat(Exp_Amt7).toFixed(2),
      Exp_Amt8: parseFloat(Exp_Amt8).toFixed(2),
      totalinvoce: totalexpenses.toFixed(2),
    }));
  };

  useEffect(() => {
    nettotalsummry();
  }, [totalInv_Amt, formdata?.totalinvoce]);

  const nettotalsummry = () => {
    let totalinvoce = parseFloat(formdata?.totalinvoce || 0);
    let Inv_Amt = totalInv_Amt;
    let totalnetamount = totalinvoce + Inv_Amt;
    setFormdata((prevData) => ({
      ...prevData,
      net_total: totalnetamount.toFixed(2),
    }));
  };

  const model = () => {
    setIsDialogOpen(true);
  };
  const model1 = () => {
    setIsDialogOpen1(true);
  };

  useEffect(() => {
    if (formData1.value == flagno) {
      fatchdata();
    } else {
      setFormdata({
        Bill_Date: "",
        Ref_Dt: "",
      });
      setEmpExperience([]);
      setFormData1({});
    }
  }, [formData1.UTD]);

  const fatchdata = async () => {
    if (formData1?.UTD) {
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Accounts/EntryDataFetch`,
          {
            UTD: formData1?.UTD,
            TRAN_TYPE: formData1.TRAN_TYPE,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        console.log(result.data, "result.data.DtlData");
        const itemValue = result.data.MstData[0].LEDG_ACNT;
        const fetchedItems = await masterdataledgers(itemValue);
        console.log(fetchedItems, "fetchedItems");
        console.log(itemValue, "itemValue");
        const labels = fetchedItems.map((item) => item.value);
        console.log(labels, "labels");
        const selected = labels.find((item) => item === itemValue);

        if (selected) {
          setSelectedLedg(selected);
        }

        // console.log(formData1.TRAN_TYPE, "formData1.TRAN_TYPE");
        const selectedCategoryOptions =
          formData1.TRAN_TYPE == 1 ? Categoryoption1 : Categoryoption;
        const modifiedData = result.data.DtlData.map((item) => ({
          ...item,
          Taxable: (item.Basic_Price * item.Sup_Qty).toFixed(2),
          Assessable_Rate: (
            item.Basic_Price * item.Sup_Qty -
            item.Disc_Amt
          ).toFixed(2),
          CategoryLabel:
            selectedCategoryOptions.find(
              (option) => option.value === item.Category
            )?.label || "Unknown Category",

          Item_TypeLabel:
            item.Item_Type == "1"
              ? "Parts"
              : item.Item_Type == "2"
              ? "Service"
              : "Capital Goods",
          CURR_STOCK: item.CURR_STOCK,
          Location1Label: item.Location1Label,
          UOM1Label: item.UOM1Label,
        }));
        // console.log(modifiedData, "modifiedData");
        setEmpExperience(modifiedData);
        setFormdata((prev) => ({
          ...prev,
          Tran_Type: result.data.MstData[0].Tran_Type,
          Seq_No: result.data.MstData[0].VOUCHER_NO,
          Bill_Date: result.data.MstData[0].VOUCHER_DATE.slice(0, 10),
          Bill_No: result.data.MstData[0].INV_NO,
          print_name: result.data.MstData[0].DISP_NAME,
          LEDG_ACNT: result.data.MstData[0].LEDG_ACNT,
          Sale_Type: result.data.MstData[0].REF_NO,
          Ref_Dt: result?.data?.MstData[0]?.REF_DATE?.slice(0, 10),
          Narration: result.data.MstData[0].NARR,
          State_Code: result.data.MstData[0].State_Code,
          GST: result.data.MstData[0].SUPP_GST,
          CUST_PAN: result.data.MstData[0].CUST_PAN,
          registration_type: result.data.MstData[0].registration_type,
          Is_Rcm: result.data.MstData[0].Is_Rcm,
          DISP_ADD: result.data.MstData[0].DISP_ADD,
          Exp_Ledg4: result.data.MstData[0].Exp_Ledg41,
          Exp_Perc4: result.data.MstData[0].Exp_Perc1,
          Exp_Amt4: result.data.MstData[0].Exp_Amt1,
          Exp_Ledg5: result.data.MstData[0].Exp_Ledg5,
          Exp_Perc5: result.data.MstData[0].Exp_Perc2,
          Exp_Amt5: result.data.MstData[0].Exp_Amt2,
          Exp_Ledg6: result.data.MstData[0].Exp_Ledg6,
          Exp_Perc6: result.data.MstData[0].Exp_Perc3,
          Exp_Amt6: result.data.MstData[0].Exp_Amt3,
          Exp_Ledg7: result.data.MstData[0].Exp_Ledg7,
          Exp_Perc7: result.data.MstData[0].Exp_Perc4,
          Exp_Amt7: result.data.MstData[0].Exp_Amt4,
          Exp_Ledg8: result.data.MstData[0].Exp_Ledg8,
          Exp_Perc8: result.data.MstData[0].Tds_Perc,
          Exp_Amt8: result.data.MstData[0].Tds_Amt,
        }));
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    } else {
    }
  };
  function validateTaxAmounts(formdata, EmpExperience, customerState) {
    let filteredCategoryOptions = [];
    if (formdata.registration_type === "3") {
      filteredCategoryOptions = Categoryoption1.filter((option) =>
        ["0", "1", "3"].includes(option.value)
      );
    } else {
      filteredCategoryOptions = Categoryoption1.filter((option) =>
        ["2", "4", "5"].includes(option.value)
      );
    }
    for (let i = 0; i < EmpExperience.length; i++) {
      const entry = EmpExperience[i];
      // Determine if tax should be SGST/CGST or IGST
      const taxType =
        formdata.State_Code == customerState ? "SGST_CGST" : "IGST";
      const categoryValues = filteredCategoryOptions.map(
        (option) => option.value
      );
      if (
        !categoryValues.includes(entry.Category) &&
        formData1?.TRAN_TYPE == "1"
      ) {
        showSideAlert("Invalid Category Selected", "warning");
        return { isValid: false, index: i };
      }
      console.log(formdata, "formdata");
      console.log(flagno, "flagno");
      console.log(entry, "entry");
      // Determine the expected GST values based on registration_type and category
      // let expectedGST = null;
      // if (flagno == "1") {
      //   if (
      //     formdata.registration_type === "0" ||
      //     formdata.registration_type === "2" ||
      //     formdata.registration_type === "4"
      //   ) {
      //     expectedGST = 0;
      //   } else if (
      //     formdata.registration_type === "1" ||
      //     formdata.registration_type === "3"
      //   ) {
      //     expectedGST = entry.Category === "3" ? 0 : "non-0";
      //     if (formdata.registration_type === "1") {
      //       expectedGST = entry.Category === "5" ? 0 : "non-0";
      //     }
      //   }
      // } else {
      //   expectedGST = "non-0";
      //   // if (
      //   //   formdata.registration_type === "1" ||
      //   //   formdata.registration_type === "3"
      //   // ) {
      //   //   expectedGST = entry.Category === "1" ? 0 : "non-0";
      //   // }
      // }

      // Validate the GST values
      // console.log(taxType, "taxType");
      // if (taxType === "IGST") {
      //   if (
      //     (expectedGST == 0 && entry.IGST != 0) ||
      //     (expectedGST == "non-0" && entry.IGST == 0)
      //   ) {
      //     showSideAlert(
      //       `Please Check the entry number ${
      //         i + 1
      //       } have some invalid Tax amounts`,
      //       "warning"
      //     );
      //     return { isValid: false, index: i };
      //   }
      // } else if (taxType == "SGST_CGST") {
      //   if (
      //     (expectedGST == 0 && (entry.CGST != 0 || entry.SGST != 0)) ||
      //     (expectedGST == "non-0" && (entry.CGST == 0 || entry.SGST == 0))
      //   ) {
      //     console.log(expectedGST, "expectedGST");
      //     console.log(entry.CGST, "entry.CGST");
      //     console.log(entry.SGST, "entry.SGST");
      //     showSideAlert(
      //       `Please Check the entry number ${
      //         i + 1
      //       } have some invalid Tax amounts`,
      //       "warning"
      //     );
      //     return { isValid: false, index: i };
      //   }
      // }

      if (entry.Category === "0") {
        if (taxType === "IGST") {
          if (!entry.IGST_Perc || parseFloat(entry.IGST_Perc) === 0) {
            showSideAlert(
              `Entry ${
                i + 1
              }: Taxable item must have Valid IGST percentage filled`,
              "warning"
            );
            return { isValid: false, index: i };
          }
        } else {
          // SGST + CGST
          if (
            !entry.CGST_Perc ||
            parseFloat(entry.CGST_Perc) === 0 ||
            !entry.SGST_Perc ||
            parseFloat(entry.SGST_Perc) === 0
          ) {
            showSideAlert(
              `Entry ${
                i + 1
              }: Taxable item must have Valid SGST & CGST percentages filled`,
              "warning"
            );
            return { isValid: false, index: i };
          }
        }
      }
    }
    return { isValid: true, index: -1 };
  }
  // Exam

  const CancelData = async () => {
    const branches = Array.isArray(user?.branch)
      ? user.branch
      : typeof user?.branch === "string"
      ? user.branch.split(",")
      : [];

    if (branches.length > 1) {
      showSideAlert("Select only one Branch and refresh", "info");
      return;
    }

    try {
      setIsLoading(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/CancelEntry`,
        {
          UTD: formData1.UTD,
          CAN_RES: formdata.CAN_RES,
          User_Code: user?.id,
          User_Name: user?.name,
          Loc_Code: user?.branch,
          Purchase: user?.Deal.includes("3.1.1") ? true : false,
          Sale: user?.Deal.includes("3.1.2") ? true : false,
          ENTRTYPE: Headingnameforsave,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setIsLoading(false);
      if (result.data.Cancelled == 1) {
        showSideAlert("Entry Cancelled", "success");
        setEmpExperience([]);
        setErrorMassage({});
        setFormData1({});
        setFormdata({});
      } else if (result.data.Cancelled == 0) {
        showSideAlert("IRN Generated...! Can't Cancel this Entry", "warning");
      } else if (result.data.Cancelled == 3) {
        showSideAlert(
          "Bill Date is Before the Gst Lock Date...! Can't Cancel this Entry",
          "warning"
        );
      }
    } catch (error) {
      setIsLoading(false);
      Swal.fire({
        icon: "error",
        title: "Error Cancelling Entry",
        text: "",
      });
      console.error("Error fetching data:", error);
    }
  };

  const savedata = async () => {
    const branches = Array.isArray(user?.branch)
      ? user.branch
      : typeof user?.branch === "string"
      ? user.branch.split(",")
      : [];

    if (branches.length > 1) {
      showSideAlert("Select only one Branch and refresh", "info");
      return;
    }

    if (formdata.Tran_Type == "" || !formdata.Tran_Type) {
      showSideAlert("Please Select Book type", "warning");
    } else if (formdata.Bill_Date == "" || !formdata.Bill_Date) {
      showSideAlert(`Please Select Book type VCH Date`, "warning");
    } else if (formdata.LEDG_ACNT == "" || !formdata.LEDG_ACNT) {
      showSideAlert(
        `Please Select ${flagno == "1" ? "Vendor A/C" : "Party A/c"} `,
        "warning"
      );
    } else if (ErrorMassage.PanMessage) {
      showSideAlert("Invalid Pan No.", "warning");
      setFormdata((prevFormdata) => ({
        ...prevFormdata,
        CUST_PAN: "",
      }));
    } else if (formdata.Narration == "" || !formdata.Narration) {
      showSideAlert("Please Fill Narration", "warning");
    } else if (formdata.State_Code == "" || !formdata.State_Code) {
      showSideAlert("Please Select State ", "warning");
    } else if (
      formdata.registration_type == "" ||
      !formdata.registration_type
    ) {
      showSideAlert("Please Select Registration Type", "warning");
    } else if (
      (formdata.registration_type == "1" && !formdata.GST) ||
      (formdata.registration_type == "2" && !formdata.GST) ||
      (formdata.registration_type == "3" && !formdata.GST)
    ) {
      showSideAlert("Please Fill GST No.", "warning");
    } else if (EmpExperience.length == 0) {
      showSideAlert("Please Fill Table", "warning");
    } else if (ErrorMassage.gstmassage) {
      showSideAlert("Invalid GST No.", "warning");
      setFormdata((prevFormdata) => ({
        ...prevFormdata,
        GST: "",
      }));
    } else if (ValidDates.DateFrom > formdata?.Bill_Date) {
      showSideAlert(
        `Please select Voucher date after ${ValidDates.DateFrom}`,
        "warning"
      );
    } else if (formdata?.Bill_Date > ValidDates.DateUpto) {
      showSideAlert(
        `Please select Voucher date before ${ValidDates.DateUpto}`,
        "warning"
      );
    } else {
      if (flagno == 1) {
        // console.log("In this one");
        if (!formdata.Sale_Type) {
          showSideAlert("Please Enter Vendor Inv. No.", "warning");
          return;
        } else if (!formdata.Ref_Dt) {
          showSideAlert("Please Enter Inv. Date", "warning");
          return;
        }
      }

      EmpExperience.forEach((arr) => {
        arr.CGST_Perc = parseFloat(arr?.CGST_Perc)
          ? parseFloat(arr?.CGST_Perc)
          : null;
        arr.SGST_Perc = parseFloat(arr?.SGST_Perc)
          ? parseFloat(arr?.SGST_Perc)
          : null;
        arr.IGST_Perc = parseFloat(arr?.IGST_Perc)
          ? parseFloat(arr?.IGST_Perc)
          : null;
        arr.Cess_Perc = parseFloat(arr?.Cess_Perc)
          ? parseFloat(arr?.Cess_Perc)
          : null;
        arr.Item_Type = parseFloat(arr?.Item_Type)
          ? parseFloat(arr?.Item_Type)
          : null;
        arr.Sale_ledg1 = parseFloat(arr?.Sale_ledg1)
          ? parseFloat(arr?.Sale_ledg1)
          : null;
        arr.UOM1 = !isNaN(parseFloat(arr?.UOM1)) ? parseFloat(arr?.UOM1) : null;
      });
      formdata.Ref_Dt = formdata.Ref_Dt ? formdata.Ref_Dt : null;
      formdata.Exp_Perc4 = parseFloat(formdata?.Exp_Perc4)
        ? parseFloat(formdata?.Exp_Perc4)
        : null;
      formdata.Exp_Perc5 = parseFloat(formdata?.Exp_Perc5)
        ? parseFloat(formdata?.Exp_Perc5)
        : null;
      formdata.Exp_Perc6 = parseFloat(formdata?.Exp_Perc6)
        ? parseFloat(formdata?.Exp_Perc6)
        : null;
      formdata.Exp_Perc7 = parseFloat(formdata?.Exp_Perc7)
        ? parseFloat(formdata?.Exp_Perc7)
        : null;
      formdata.Exp_Perc8 = parseFloat(formdata?.Exp_Perc8)
        ? parseFloat(formdata?.Exp_Perc8)
        : null;
      formdata.Exp_Ledg4 = parseFloat(formdata?.Exp_Ledg4)
        ? parseFloat(formdata?.Exp_Ledg4)
        : null;
      formdata.Exp_Ledg5 = parseFloat(formdata?.Exp_Ledg5)
        ? parseFloat(formdata?.Exp_Ledg5)
        : null;
      formdata.Exp_Ledg6 = parseFloat(formdata?.Exp_Ledg6)
        ? parseFloat(formdata?.Exp_Ledg6)
        : null;
      formdata.Exp_Ledg7 = parseFloat(formdata?.Exp_Ledg7)
        ? parseFloat(formdata?.Exp_Ledg7)
        : null;
      formdata.Exp_Ledg8 = parseFloat(formdata?.Exp_Ledg8)
        ? parseFloat(formdata?.Exp_Ledg8)
        : null;
      formdata.net_total = parseFloat(formdata?.net_total)
        ? parseFloat(formdata?.net_total)
        : null;
      const data = {
        Created_By: user?.name,
        INTRYTYPE: Headingnameforsave,
        formdata: { ...formdata, Loc_Code: user?.branch },
        savedata: EmpExperience,
      };

      const validationResults = validateTaxAmounts(
        formdata,
        EmpExperience,
        statecode
      );
      if (!validationResults?.isValid) {
        return;
      }

      if (flagno == 2 && formdata?.State_Code && formdata?.GST) {
        const gstStateCode = parseInt(formdata.GST.substring(0, 2), 10); // convert to number
        const placeOfSupply = parseInt(formdata.State_Code, 10); // also convert to number
      
        if (gstStateCode !== placeOfSupply) {
          Swal.fire({
            icon: "warning",
            title: "Mismatch Detected",
            text: `Supplier GST state code (${gstStateCode}) does not match Place of Supply (${placeOfSupply}).`,
            showConfirmButton: false,
            allowOutsideClick: false,
            allowEscapeKey: false,
            timer: null,
          });
          setTimeout(() => {
            Swal.close();
          }, 80000);
        }
      }
      // console.log(data, "savedata");
      try {
        setIsLoading(true);

        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Accounts/DmsRowDataSave`,
          {
            data,
            Purchase: user?.Deal.includes("3.1.1") ? true : false,
            Sale: user?.Deal.includes("3.1.2") ? true : false,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        setIsLoading(false);
        // console.log(result,'MaxItemId')

        Swal.fire({
          icon: "success",
          title: "Data Save Successfully",
          text: "",
        });
        setFormdata({
          Bill_Date: CURRENTDATE,
          Ref_Dt: "",
        });
        setEmpExperience([]);
        setErrorMassage({});
        setFormData1((prev) => ({
          ...prev,
          disablesaveupdate: false,
        }));
        const confirmed = await Swal.fire({
          icon: "success",
          title: "Data Saved Successfully",
          text: "Do you want to Print the Bill ?",
          confirmButtonText: "Yes",
          cancelButtonText: "No",
          showCancelButton: true,
        });
        if (confirmed.isConfirmed) {
          Print_api(result.data.MaxItemId.UTD)
            .then((success) => {
              if (success) {
                setTimeout(() => {
                  printpage();
                }, 1000);
              }
            })
            .catch((error) => {
              console.error("Error during print operation:", error);
            });
        }
      } catch (error) {
        setIsLoading(false);
        Swal.fire({
          icon: "error",
          title: error.response.data.message,
          text: "",
        });
        console.error("Error fetching data:", error);
      }
    }
  };

  const updatedata = async () => {
    const branches = Array.isArray(user?.branch)
      ? user.branch
      : typeof user?.branch === "string"
      ? user.branch.split(",")
      : [];

    if (branches.length > 1) {
      showSideAlert("Select only one Branch and refresh", "info");
      return;
    }

    if (formdata.Tran_Type == "" || !formdata.Tran_Type) {
      showSideAlert("Please Select Book type", "warning");
    } else if (formdata.Bill_Date == "" || !formdata.Bill_Date) {
      showSideAlert(`Please Select Book type VCH Date`, "warning");
    } else if (formdata.LEDG_ACNT == "" || !formdata.LEDG_ACNT) {
      showSideAlert(
        `Please Select ${flagno == "1" ? "Vendor A/C" : "Party A/c"} `,
        "warning"
      );
    } else if (formdata.Narration == "" || !formdata.Narration) {
      showSideAlert("Please Fill Narration", "warning");
    } else if (formdata.State_Code == "" || !formdata.State_Code) {
      showSideAlert("Please Select State ", "warning");
    } else if (Gstrequire) {
      showSideAlert("Please Select Registration Type", "warning");
    } else if (
      (formdata.registration_type == "1" && !formdata.GST) ||
      (formdata.registration_type == "2" && !formdata.GST) ||
      (formdata.registration_type == "3" && !formdata.GST)
    ) {
      showSideAlert("Please Fill GST No.", "warning");
    } else if (EmpExperience.length == 0) {
      showSideAlert("Please Fill Table", "warning");
    } else {
      setIsLoading(true);
      EmpExperience.forEach((arr) => {
        // console.log(arr?.UOM1, "arr?.UOM1");
        arr.Item_Type = parseFloat(arr?.Item_Type)
          ? parseFloat(arr?.Item_Type)
          : null;
        arr.BRAND1 = parseFloat(arr?.BRAND1) ? parseFloat(arr?.BRAND1) : null;
        arr.CGST_Perc = parseFloat(arr?.CGST_Perc)
          ? parseFloat(arr?.CGST_Perc)
          : null;
        arr.SGST_Perc = parseFloat(arr?.SGST_Perc)
          ? parseFloat(arr?.SGST_Perc)
          : null;
        arr.IGST_Perc = parseFloat(arr?.IGST_Perc)
          ? parseFloat(arr?.IGST_Perc)
          : null;
        arr.Cess_Perc = parseFloat(arr?.Cess_Perc)
          ? parseFloat(arr?.Cess_Perc)
          : null;
        arr.Item_Type = parseFloat(arr?.Item_Type)
          ? parseFloat(arr?.Item_Type)
          : null;
        arr.Sale_ledg1 = parseFloat(arr?.Sale_ledg1)
          ? parseFloat(arr?.Sale_ledg1)
          : null;
        arr.UOM1 = !isNaN(parseFloat(arr?.UOM1)) ? parseFloat(arr?.UOM1) : null;
      });
      formdata.Ref_Dt = formdata.Ref_Dt ? formdata.Ref_Dt : null;
      formdata.Exp_Perc4 = parseFloat(formdata?.Exp_Perc4)
        ? parseFloat(formdata?.Exp_Perc4)
        : null;
      formdata.Exp_Perc5 = parseFloat(formdata?.Exp_Perc5)
        ? parseFloat(formdata?.Exp_Perc5)
        : null;
      formdata.Exp_Perc6 = parseFloat(formdata?.Exp_Perc6)
        ? parseFloat(formdata?.Exp_Perc6)
        : null;
      formdata.Exp_Perc7 = parseFloat(formdata?.Exp_Perc7)
        ? parseFloat(formdata?.Exp_Perc7)
        : null;
      formdata.Exp_Perc8 = parseFloat(formdata?.Exp_Perc8)
        ? parseFloat(formdata?.Exp_Perc8)
        : null;
      formdata.Exp_Ledg4 = parseFloat(formdata?.Exp_Ledg4)
        ? parseFloat(formdata?.Exp_Ledg4)
        : null;
      formdata.Exp_Ledg5 = parseFloat(formdata?.Exp_Ledg5)
        ? parseFloat(formdata?.Exp_Ledg5)
        : null;
      formdata.Exp_Ledg6 = parseFloat(formdata?.Exp_Ledg6)
        ? parseFloat(formdata?.Exp_Ledg6)
        : null;
      formdata.Exp_Ledg7 = parseFloat(formdata?.Exp_Ledg7)
        ? parseFloat(formdata?.Exp_Ledg7)
        : null;
      formdata.Exp_Ledg8 = parseFloat(formdata?.Exp_Ledg8)
        ? parseFloat(formdata?.Exp_Ledg8)
        : null;
      formdata.net_total = parseFloat(formdata?.net_total)
        ? parseFloat(formdata?.net_total)
        : null;

      const data1 = {
        UTD: formData1?.UTD,
        TRAN_ID: formData1?.TRAN_Id,
        DRD_ID: formData1?.DRD_ID,
        Created_By: user?.name,
        INTRYTYPE: Headingnameforsave,
        formdata: { ...formdata, Loc_Code: user?.branch },
        savedata: EmpExperience,
        Purchase: user?.Deal.includes("3.1.1") ? true : false,
        Sale: user?.Deal.includes("3.1.2") ? true : false,
      };

      if (flagno == 2 && formdata?.State_Code && formdata?.GST) {
        const gstStateCode = parseInt(formdata.GST.substring(0, 2), 10); // convert to number
        const placeOfSupply = parseInt(formdata.State_Code, 10); // also convert to number
      
        if (gstStateCode !== placeOfSupply) {
          Swal.fire({
            icon: "warning",
            title: "Mismatch Detected",
            text: `Supplier GST state code (${gstStateCode}) does not match Place of Supply (${placeOfSupply}).`,
            showConfirmButton: false,
            allowOutsideClick: false,
            allowEscapeKey: false,
            timer: null,
          });
          setTimeout(() => {
            Swal.close();
          }, 80000);
        }
      }

      try {
        setIsLoading(true);
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Accounts/DmsRowDataUpdate`,
          data1,
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        setIsLoading(false);
        if (result.data.Cancelled == 1) {
          Swal.fire({
            icon: "success",
            title: "Data Update Successfully",
            text: "",
          });
          setFormdata({
            Bill_Date: "",
            Ref_Dt: "",
          });
          setEmpExperience([]);
          setErrorMassage({});
          setFormData1({});
        } else if (result.data.Cancelled == 0) {
          showSideAlert("IRN Generated...! Can't Update this Entry", "warning");
        } else if (result.data.Cancelled == 3) {
          showSideAlert(
            "Bill Date is Before the Gst Lock Date...! Can't Update this Entry",
            "warning"
          );
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }
  };

  // function checkDateInRange(Bill_Date, DateFrom, DateUpto) {
  //   var billDate = new Date(Bill_Date);
  //   var fromDate = new Date(DateFrom);
  //   var uptoDate = new Date(DateUpto);
  //   console.log(billDate, fromDate, uptoDate);
  //   if (billDate >= fromDate && billDate <= uptoDate) {
  //   } else {
  //     if (Bill_Date && DateFrom && DateUpto) {
  //       Swal.fire({
  //         icon: "info",
  //         title: `Date Range must be in Between ${DateFrom} to ${DateUpto} For the Selected Book`,
  //         text: "",
  //       });
  //       setFormdata((prev) => ({
  //         ...prev,
  //         Tran_Type: "",
  //         Seq_No: "",
  //         Bill_No: "",
  //       }));
  //     }
  //   }
  // }

  const [BranchData, setBranchData] = useState({});
  const [DtlData1, setDtlData1] = useState({});
  const [DtlDataTab1, setDtlDataTab1] = useState([]);
  const [DtlDataTax, setDtlDataTax] = useState([]);
  const [MstData, setMstData] = useState({});
  const [companyLogo, setcompanyLogo] = useState();
  const [Marutilogo, setMarutilogo] = useState();

  useEffect(() => {
    Print_api();
  }, [formData1?.TRAN_Id]);

  const Print_api = async (MaxItemId) => {
    if (formData1?.TRAN_Id || MaxItemId)
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Accounts/EntryPrint`,
          {
            UTD: formData1.UTD ? formData1.UTD : MaxItemId,
            TRAN_TYPE: formData1?.TRAN_TYPE,
            multi_loc: user?.branch,
          },
          {
            headers: { compcode: user?.Comp_Code, name: user?.name },
          }
        );
        console.log(result.data, "hhhhhhhhhhhhh");
        setBranchData(result.data.BranchData);
        setDtlData1(result.data.DtlData1[0]);
        setDtlDataTab1(result.data.DtlDataTab1);
        setDtlDataTax(result.data.DtlDataTax);
        setMstData(result.data.MstData);
        setcompanyLogo(result.data.complogo);
        setMarutilogo(result.data.MarutilogoImg);
        return 1;
      } catch (error) {
        console.error("Error fetching sequence number:", error);
      }
  };
  const componentRef = useRef();
  const printpage = useReactToPrint({
    content: () => componentRef.current,
  });

  const handletab = (fieldName) => (e) => {
    let allowedValues =
      fieldName == "CGST_Perc"
        ? cgstprec
        : fieldName == "IGST_Perc"
        ? igstprec
        : cessprec;
    const stringArray = allowedValues.map((value) => value.toString());
    // console.log(stringArray, "ajsdhashdjashdkjaskads");
    if (e.key === "Tab") {
      const value = e.target.value.trim();
      if (value === "" || stringArray.includes(value)) {
        handleInputChange2(fieldName, value === "" ? "" : parseFloat(value));
      } else {
        e.preventDefault();
        showSideAlert("Invalid GST Value", "warning");
        setCurrentRow((prevRow) => ({
          ...prevRow,
          [fieldName]: "",
        }));
      }
    }
  };
  const checkrow = () => {
    const totalsaleItem = {};
    EmpExperience.forEach((item) => {
      const qty = parseInt(item.Sup_Qty || 1, 10);
      const itemName = item.Item_Name || "Unknown"; // Use a default name if Item_Name is missing
      totalsaleItem[itemName] = (totalsaleItem[itemName] || 0) + qty;
    });
    const total = Object.values(totalsaleItem).reduce(
      (accumulator, qty) => accumulator + qty,
      0
    );
    setTotalqty(total);
    setTotalsaleItem(totalsaleItem);
    // console.log(total, "total");

    setCurrentRow({
      CURR_STOCK: "",
      SRNO: EmpExperience.length + 1,
      Sale_ledg1: "",
      Item_Code: "",
      Location1: "",
      Cost_Center1: "",
      Category: "",
      Item_Type: "",
      Item_Name: "",
      HSN: "",
      Sup_Qty: "",
      UOM1: "",
      Basic_Price: "",
      discp: "",
      Disc_Amt: "",
      Taxable: "",
      Assessable_Rate: "",
      CGST_Perc: "",
      CGST: "",
      SGST_Perc: "",
      SGST: "",
      IGST_Perc: "",
      IGST: "",
      Cess_Perc: "",
      Cess_Amt: "",
      Inv_Amt: "",
    });
  };

  useEffect(() => {
    checkrow();
  }, [EmpExperience]);

  const ontotaltab = async(e) => {
    setIsDoublecick(false);
    if (!currentRow.Category) {
      showSideAlert("Please Enter Category", "warning");
      return;
    }
    if (
      (!currentRow.HSN || currentRow.HSN.length < 4) &&
      currentRow.Item_Type == "1"
    ) {
      showSideAlert("HSN Should be of Minimum Length 4", "warning");
      setCurrentRow((Data) => ({
        ...Data,
        HSN: "",
      }));
      return;
    }
    if (
      (!currentRow.HSN || currentRow.HSN.length < 6) &&
      currentRow.Item_Type == "2"
    ) {
      showSideAlert("HSN Should be of Length 6", "warning");
      setCurrentRow((Data) => ({
        ...Data,
        HSN: "",
      }));
      return;
    }
    if (!currentRow?.Sale_ledg1) {
      showSideAlert("Please Enter Sale  Ledger", "warning");
      return;
    }
    if (!currentRow?.Sup_Qty) {
      showSideAlert("Please Enter Supply Qty", "warning");
      return;
    }
    if (!currentRow?.Basic_Price) {
      showSideAlert("Please Enter Basic Price", "warning");
      return;
    }
    if (!currentRow?.Item_Name) {
      showSideAlert("Please Enter Item Name", "warning");
      return;
    }

    const cgst = parseFloat(currentRow?.CGST_Perc || 0);
    const sgst = parseFloat(currentRow?.SGST_Perc || 0);
    const igst = parseFloat(currentRow?.IGST_Perc || 0);

    try {
      const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/Inventory/CheckGSTLogic`,
        {
          cgst: cgst,
          sgst: sgst,
          igst: igst,
          Vch_Date: formdata.Bill_Date,
          Item_Type: 2
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
  
      if (result.data.allowed === 0) {
        showSideAlert("This GST rate is not valid for this Vch date!", "warning");
        return;
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      showSideAlert("Failed to validate tax expiry", "error");
      return;
    }  

    console.log(currentRow, "currentRowcurrentRow");
    console.log(EmpExperience, "EmpExperience");
    if (
      currentRow?.Sale_ledg1 &&
      currentRow?.Sup_Qty &&
      currentRow?.Basic_Price &&
      currentRow?.Item_Name
    ) {
      const existingIndex = EmpExperience.findIndex(
        (item) => item.SRNO == currentRow.SRNO
      );

      if (existingIndex !== -1) {
        const updatedEmpExperience = [...EmpExperience];
        updatedEmpExperience[existingIndex] = {
          ...currentRow,
          Loc_Code: user?.branch,
          ...selectedLabel,
        };
        setEmpExperience(updatedEmpExperience);
      } else {
        const newRow = {
          Loc_Code: user?.branch,
          ...currentRow,
          ...selectedLabel,
          SRNO: EmpExperience.length + 1,
        };
        setEmpExperience([...EmpExperience, newRow]);
        setSelectedRowIndex(-1);
        setCurrentRow({
          CURR_STOCK: "",
          SRNO: EmpExperience.length + 2, // Ensure SRNO increments correctly
          Sale_ledg1: "",
          Item_Code: "",
          // BATCH: "",
          // BRAND1: "",
          Location1: "",
          Cost_Center1: "",
          Category: "",
          Item_Type: "",
          Item_Name: "",
          HSN: "",
          Sup_Qty: "",
          UOM1: "",
          Basic_Price: "",
          discp: "",
          Disc_Amt: "",
          Taxable: "",
          Assessable_Rate: "",
          CGST_Perc: "",
          CGST: "",
          SGST_Perc: "",
          SGST: "",
          IGST_Perc: "",
          IGST: "",
          Cess_Perc: "",
          Cess_Amt: "",
          Inv_Amt: "",
        });
        setSelectedRowIndex(-1);
      }
      if (e.key === "Tab" && !e.shiftKey) {
        // console.log(EmpExperience, "EmpExperience");
        const total = EmpExperience.map((item, key) => {
          return parseInt(item.Sup_Qty);
        });
        // console.log(total, "total");

        e.preventDefault();

        // const discpInput = document.querySelector('input[name="srno"]');
        // if (discpInput) discpInput.focus();
        setIsBRAND1Disabled(false);
        setIsCategoryDisabled(false);
        setIsUOM1Disabled(false);
        setIsHSNDisabled(false);
        setIsLocation1Disabled(false);
        setisItem_TypeDisabled(false);
        setBasic_PriceDisabled(false);
        setIsdiscpDisabled(false);
        setCURR_STOCKDisabled(false);
      }
    } else {
      if (!currentRow?.Sale_ledg1) {
        showSideAlert("Please Select Posting Ledger", "warning");
      } else if (!currentRow?.Item_Name) {
        showSideAlert("Please Select Item Name", "warning");
      } else if (!currentRow?.Sup_Qty && Qty) {
        showSideAlert("Please Fill QTY ", "warning");
      }

      if (e.key === "Tab" && !e.shiftKey) {
        e.preventDefault();
        const discpInput = document.querySelector('input[name="srno"]');
        if (discpInput) discpInput.focus();
      }
    }
    setCurrentRow({
      CURR_STOCK: "",
      SRNO: EmpExperience.length + 1, // Ensure SRNO increments correctly
      Sale_ledg1: "",
      Item_Code: "",
      // BATCH: "",
      // BRAND1: "",
      Location1: "",
      Cost_Center1: "",
      Category: "",
      Item_Type: "",
      Item_Name: "",
      HSN: "",
      Sup_Qty: "",
      UOM1: "",
      Basic_Price: "",
      discp: "",
      Disc_Amt: "",
      Taxable: "",
      Assessable_Rate: "",
      CGST_Perc: "",
      CGST: "",
      SGST_Perc: "",
      SGST: "",
      IGST_Perc: "",
      IGST: "",
      Cess_Perc: "",
      Cess_Amt: "",
      Inv_Amt: "",
    });
    setSelectedRowIndex(-1);
    const discpInput = document.querySelector('input[name="SRNO"]');
    if (discpInput) discpInput.focus();
  };

  // const gstCheck = (e) => {
  //   if (e.key === "Tab" && !e.shiftKey) {
  //     e.preventDefault();
  //     if (ErrorMassage.gstmassage) {
  //       showSideAlert("Invalid GST No.", "warning");
  //       setFormdata((prevFormdata) => ({
  //         ...prevFormdata,
  //         GST: "",
  //       }));
  //     } else {
  //       const discpInput = document.querySelector('input[name="DISP_ADD"]');
  //       if (discpInput) discpInput.focus();
  //     }
  //   }
  // };
  // const HsnCheck = (e) => {
  //   if (e.key === "Tab" && !e.shiftKey) {
  //     e.preventDefault();
  //     if (
  //       (!currentRow.HSN || currentRow.HSN.length !== 8) &&
  //       currentRow.Item_Type == "1"
  //     ) {
  //       showSideAlert("HSN Should be of Length 8", "warning");
  //       setCurrentRow((Data) => ({
  //         ...Data,
  //         HSN: "",
  //       }));
  //       return;
  //     } else {
  //       const discpInput = document.querySelector('input[name="DISP_ADD"]');
  //       if (discpInput) discpInput.focus();
  //     }
  //     if (
  //       (!currentRow.HSN || currentRow.HSN.length !== 6) &&
  //       currentRow.Item_Type == "2"
  //     ) {
  //       showSideAlert("HSN Should be of Length 6", "warning");
  //       setCurrentRow((Data) => ({
  //         ...Data,
  //         HSN: "",
  //       }));
  //       return;
  //     }
  //   }
  // };

  const handleBack = () => {
    // console.log(formdata?.registration_type, "formdata?.registration_type");
    history.back();
  };

  const IsGST1 =
    formdata.registration_type === "0" || formdata.registration_type === "4";

  useEffect(() => {
    const date = new Date();
    const year = date.getFullYear();
    let month = (date.getMonth() + 1).toString().padStart(2, "0"); // Month is zero-indexed
    let day = date.getDate().toString().padStart(2, "0");
    let CURRENT_DATE = `${year}-${month}-${day}`;
    // console.log(CURRENT_DATE, "CURRENT_DATE");
    setFormdata((prevFormdata) => ({
      ...prevFormdata,
      Bill_Date: CURRENT_DATE,
    }));
  }, []);
  const router = useRouter();

  const goToLedg = () => {
    setIsLoading(true);
    const url = `/autovyn/account/LedgMaster/LedgNew?InventoryFlag=1`;
    router.push(url);
    setIsLoading(false);
  };

  const handleDeleteRow = async (index) => {
    const confirmed = await Swal.fire({
      icon: "warning",
      title: "Delete Item",
      text: "Do you want to delete this item?",
      confirmButtonText: "Yes",
      cancelButtonText: "No",
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      // Filter out the row at the given index
      const updated = EmpExperience.filter((_, i) => i !== index);

      // Reassign SRNOs
      const reIndexed = updated.map((item, idx) => ({
        ...item,
        SRNO: idx + 1,
      }));

      // Update state
      setEmpExperience(reIndexed);

      // Optional success alert
      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Item has been deleted successfully.",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  };

  return (
    <div className=" max-w-full  relative ">
      <div className="rounded-t bg-white dark:bg-dark px-6 py-1">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase items-center">
            <FaTag size={20} className="" title="" />
            <div className="ml-4">
              {Heading} {heading} Entry
            </div>
          </div>
          <div className="flex">
            <Button
              className="ml-1"
              variant={"update"}
              disabled={!formData1?.disablesaveupdate}
              onClick={printpage}
            >
              print
            </Button>
            <Button
              className="ml-1"
              variant={"save"}
              disabled={formData1?.disablesaveupdate}
              onClick={savedata}
            >
              save
            </Button>
            {formData1?.CancelFlag && (
              <>
                <Button
                  className="ml-1"
                  variant={"print"}
                  disabled={!formData1?.CancelFlag}
                  onClick={model1}
                >
                  Cancel
                </Button>
              </>
            )}
            <Button
              className="ml-1"
              disabled={!formData1?.disablesaveupdate}
              variant={"update"}
              onClick={updatedata}
            >
              update
            </Button>
            <Button className="ml-1" variant={"print"} onClick={handleBack}>
              back
            </Button>
          </div>
        </div>
      </div>

      <div className=" grid grid-cols-12 relative gap-x-1">
        {/* col-span-6 */}
        <div className="lg:col-span-12 xl:col-span-5 md:col-span-12 col-span-12 rounded shadow-signUp dark:bg-primary dark:bg-opacity-10">
          <div className="grid  grid-cols-12  pl-2 pr-2 mt-3  gap-x-2">
            <div className="col-span-12 md:col-span-6 lg:col-span-8">
              <Eselect
                title="Book Name"
                redlabel={"*"}
                name="Tran_Type"
                handleInputChange={handleInputForm}
                option={booknameoption}
                initialValue={formdata?.Tran_Type}
              />
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-4 ">
              <Einput
                title="Voucher No."
                disabled={true}
                type="number"
                redlabel={"*"}
                name="Seq_No"
                value={formdata.Seq_No}
                handleInputChange={handleInputForm}
              />
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-6">
              <label className="flex text-xs font-bold mt-1 mb-1">
                Vch Date <span className="text-exit ml-1">*</span>
              </label>
              <DatePicker
                selected={formdata.Bill_Date || ""}
                onChange={(selectedDate) => {
                  if (selectedDate) {
                    const now = new Date(); // get current time
                    // apply current time to selected date
                    selectedDate.setHours(
                      now.getHours(),
                      now.getMinutes(),
                      now.getSeconds()
                    );

                    const pad = (n) => (n < 10 ? "0" + n : n);
                    const formatted = `${selectedDate.getFullYear()}-${pad(
                      selectedDate.getMonth() + 1
                    )}-${pad(selectedDate.getDate())} ${pad(
                      selectedDate.getHours()
                    )}:${pad(selectedDate.getMinutes())}:${pad(
                      selectedDate.getSeconds()
                    )}`;

                    handleInputForm("Bill_Date", formatted); // save date + current time
                  }
                }}
                dateFormat="dd/MM/yyyy"
                wrapperClassName="w-full"
                className="h-[28px] w-full rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              />
            </div>
            <div className="col-span-12 md:col-span-12 lg:col-span-6">
              <Einput
                title="GST Vch/Invoice no."
                disabled={true}
                type="text"
                redlabel={"*"}
                name="Bill_No"
                value={formdata.Bill_No}
                handleInputChange={handleInputForm}
              />
            </div>

            <div className="col-span-8 md:col-span-9 lg:col-span-11 flex">
              <InventorySelect1
                title={flagno == "1" ? "Vendor A/C" : "Party A/c"}
                name={"LEDG_ACNT"}
                redlabel={"*"}
                option={flagno == "1" ? partyacoption : PartyacoptionSale}
                handleInputChange={handleInputForm}
                fetchOptions={masterdataledgers}
                initialValue={formdata?.LEDG_ACNT}
                selectedItem={selectedLedg}
              />
            </div>
            <div className="lg:col-span-1 md:col-span-1 col-span-1">
              <EButton
                className="lg:mt-8 md:mt-5 sm:mt-5 mt-1 ml-1 mr-1 hover:cursor-pointer"
                variant={"save"}
                onClick={goToLedg}
              >
                +
              </EButton>
            </div>
            {/* <div className="col-span-3 md:col-span-2 lg:col-span-2 text-left lg:mt-5 mt-7 md:mt-5 ">
              <EButton
                className="ml-2 "
                variant={"save"}
                onClick={() => {
                  setIsClicked(true);
                  setTimeout(() => setIsClicked(false), 900);
                }}
              >
                <LuRefreshCcwDot
                  className={` ${isClicked ? "animate-spin" : ""}`}
                />
              </EButton>
            </div> */}
            <div className="col-span-9 md:col-span-10 lg:col-span-12">
              <Einput
                title="Print Display Name"
                disabled={Isprint_name}
                type="text"
                name="print_name"
                value={formdata.print_name}
                handleInputChange={handleInputForm}
              />
            </div>
            {/* <div className="col-span-3 md:col-span-2 lg:col-span-2 text-left lg:mt-5 mt-5 md:mt-5">
              <EButton className="ml-2" onClick={model} variant={"save"}>
                addr.
              </EButton>
            </div> */}
            {/* {heading !== "Sale" && (
              <> */}
            <div className="col-span-12 md:col-span-6 lg:col-span-6">
              <Einput
                // title="Vendor Inv. No."
                title={flagno == "1" ? "Vendor Inv. No." : "Ref. No."}
                type="text"
                redlabel={flagno == "1" ? "*" : ""}
                name="Sale_Type"
                value={formdata.Sale_Type}
                handleInputChange={handleInputForm}
                maxLength={16} // Add this line
              />
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-6">
              <label className="flex text-xs font-bold mt-1 mb-1">
                {flagno == "1" ? "Inv. Date" : "Ref. Date"}{" "}
                <span className="text-exit ml-1">
                  {flagno == "1" ? "*" : ""}
                </span>
              </label>
              <DatePicker
                selected={formdata.Ref_Dt || ""}
                onChange={(selectedDate) => {
                  if (selectedDate) {
                    const now = new Date(); // get current time
                    // apply current time to selected date
                    selectedDate.setHours(
                      now.getHours(),
                      now.getMinutes(),
                      now.getSeconds()
                    );

                    const pad = (n) => (n < 10 ? "0" + n : n);
                    const formatted = `${selectedDate.getFullYear()}-${pad(
                      selectedDate.getMonth() + 1
                    )}-${pad(selectedDate.getDate())} ${pad(
                      selectedDate.getHours()
                    )}:${pad(selectedDate.getMinutes())}:${pad(
                      selectedDate.getSeconds()
                    )}`;

                    handleInputForm("Ref_Dt", formatted); // save date + current time
                  }
                }}
                dateFormat="dd/MM/yyyy"
                wrapperClassName="w-full"
                className="h-[28px] w-full rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              />
            </div>
            {/* </>
            )} */}
            <div className="col-span-12 md:col-span-12 lg:col-span-12">
              <ATextArea
                title="Narration"
                type="text"
                redlabel={"*"}
                rows={2}
                name="Narration"
                error={ErrorMassage?.narrationmassage}
                value={formdata.Narration}
                handleInputChange={handleInputForm}
              />
            </div>
          </div>
        </div>

        {/* col-span-4 */}
        <div className=" lg:col-span-12 xl:col-span-4 md:col-span-12 col-span-12 shadow-signUp  rounded dark:bg-primary dark:bg-opacity-10">
          <div className="col-span-12 text-center uppercase -mt-1 font-bold">
            taxable invoice{" "}
          </div>
          <div className="grid grid-cols-12 gap-x-2 -mt-2  pl-2 pr-2 ">
            <div className="lg:col-span-6 md:col-span-6 col-span-12 ">
              <Eselect
                title={"Place of Supply"}
                redlabel={"*"}
                initialValue={formdata?.State_Code}
                disabled={IsState_Code}
                name="State_Code"
                option={state}
                handleInputChange={handleInputForm}
              />
            </div>

            <div className="lg:col-span-6 md:col-span-6 col-span-12">
              <Eselect
                title="Registration Type"
                redlabel={"*"}
                initialValue={formdata?.registration_type}
                name="registration_type"
                option={registrationtype}
                handleInputChange={handleInputForm}
              />
            </div>
            <div className="lg:col-span-6 md:col-span-6 col-span-7 ">
              <Einput
                title="Supplier Gstin"
                redlabel={
                  // formdata?.registration_type == "2" ||
                  formdata?.registration_type == "3" ||
                  formdata?.registration_type == "1"
                    ? "*"
                    : ""
                }
                disabled={IsGST || IsGST1}
                type="text"
                name="GST"
                errorMessage={ErrorMassage.gstmassage}
                value={formdata.GST}
                handleInputChange={handleInputForm}
              />
            </div>
            <div className="lg:col-span-6 md:col-span-6 col-span-7 ">
              <Einput
                title="PAN No."
                type="text"
                name="CUST_PAN"
                errorMessage={ErrorMassage.PanMessage}
                value={formdata.CUST_PAN}
                handleInputChange={handleInputForm}
              />
            </div>
            {/* <div className="  col-span-5 text-left">
              <EButton
                className="lg:mt-5 mt-5 md:mt-5 ml-1 mr-1 "
                variant={"save"}
              >
                verify
              </EButton>
              <EButton
                className="lg:mt-5 mt-5 md:mt-5 ml-1 mr-1 "
                variant={"save"}
              >
                +
              </EButton>
            </div> */}
            {Heading !== "Inventory" ? (
              <div className="  col-span-12">
                <Eselect
                  title="Reverse Charges"
                  redlabel={"*"}
                  initialValue={formdata?.Is_Rcm}
                  name="Is_Rcm"
                  option={reverscharge}
                  handleInputChange={handleInputForm}
                  onKeyDown={(e) => {
                    if (e.key === "Tab" && !e.shiftKey) {
                      e.preventDefault();
                      const discpInput =
                        document.querySelector('input[name="SRNO"]');
                      // console.log(discpInput, "discpInput")
                      if (discpInput) discpInput.focus();
                    }
                  }}
                />
              </div>
            ) : (
              <div className="col-span-12 mt-1">
                <ATextArea
                  title="Dispatch Address"
                  type="text"
                  name="DISP_ADD"
                  rows={"7"}
                  value={formdata.DISP_ADD}
                  handleInputChange={handleInputForm}
                  onKeyDown={(e) => {
                    if (e.key === "Tab" && !e.shiftKey) {
                      e.preventDefault();
                      const discpInput =
                        document.querySelector('input[name="SRNO"]');
                      // console.log(discpInput, "discpInput")
                      if (discpInput) discpInput.focus();
                    }
                  }}
                />
              </div>
            )}
          </div>
          {/* {Heading} */}
          {Heading !== "Inventory" && (
            <div>
              <div className="grid grid-cols-12 mt-2 ">
                <div className="col-span-7 border-separate   border-black uppercase text-xs font-bold text-center">
                  other exp / disc. /tds / Rud. off
                </div>
                <div className="col-span-2 border-separate    uppercase text-xs font-bold text-center">
                  %
                </div>
                <div className="col-span-3 border-separate   uppercase text-xs font-bold text-center w-full">
                  Amount
                </div>
              </div>
              <div className="grid grid-cols-12  pl-2 pr-2  -mb-3 ">
                <div className="col-span-7  w-full ">
                  <Eselect
                    name="Exp_Ledg4"
                    initialValue={formdata?.Exp_Ledg4}
                    className=" "
                    option={ExpLedger}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="col-span-2 w-full ml-1 ">
                  <Einput
                    type="number"
                    name="Exp_Perc4"
                    value={formdata.Exp_Perc4}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="col-span-3 ml-2  ">
                  <Einput
                    type="text"
                    name="Exp_Amt4"
                    readOnly={true}
                    className="text-right"
                    value={formdata.Exp_Amt4}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="col-span-7  -mt-5 w-full ">
                  <Eselect
                    name="Exp_Ledg5"
                    initialValue={formdata?.Exp_Ledg5}
                    className=""
                    width={"w-0"}
                    option={ExpLedger}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="col-span-2 -mt-5 w-full ml-1">
                  <Einput
                    type="number"
                    name="Exp_Perc5"
                    value={formdata.Exp_Perc5}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="col-span-3 -mt-5 ml-2 ">
                  <Einput
                    type="text"
                    name="Exp_Amt5"
                    readOnly={true}
                    className="text-right"
                    value={formdata.Exp_Amt5}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="col-span-7 -mt-5 w-full ">
                  <Eselect
                    name="Exp_Ledg6"
                    initialValue={formdata?.Exp_Ledg6}
                    className=""
                    width={"w-0"}
                    option={ExpLedger}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="col-span-2 -mt-5 w-full ml-1 ">
                  <Einput
                    type="number"
                    name="Exp_Perc6"
                    value={formdata.Exp_Perc6}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="col-span-3 -mt-5 ml-2 ">
                  <Einput
                    type="text"
                    name="Exp_Amt6"
                    readOnly={true}
                    className="text-right"
                    value={formdata.Exp_Amt6}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="col-span-7 -mt-5 w-full ">
                  <Eselect
                    name="Exp_Ledg7"
                    initialValue={formdata?.Exp_Ledg7}
                    width={"w-0"}
                    option={ExpLedger}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="col-span-2 -mt-5 w-full ml-1 ">
                  <Einput
                    type="number"
                    name="Exp_Perc7"
                    value={formdata.Exp_Perc7}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="col-span-3 -mt-5 ml-2 ">
                  <Einput
                    type="text"
                    name="Exp_Amt7"
                    readOnly={true}
                    className="text-right"
                    value={formdata.Exp_Amt7}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="col-span-7 -mt-6 w-full  flex">
                  <div className="mt-2 mr-2 font-bold">TDS</div>
                  <Eselect
                    className={" "}
                    name="Exp_Ledg8"
                    initialValue={formdata?.Exp_Ledg8}
                    width={"w-0"}
                    option={ExpLedger}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="col-span-2 -mt-5 w-full ml-1  ">
                  <Einput
                    type="number"
                    name="Exp_Perc8"
                    value={formdata.Exp_Perc8}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="col-span-3 -mt-5 ml-2 ">
                  <Einput
                    type="text"
                    name="Exp_Amt8"
                    readOnly={true}
                    className="text-right"
                    value={formdata.Exp_Amt8}
                    handleInputChange={handleInputForm}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
        {/* col-span-3 */}
        <div className="lg:col-span-12 xl:col-span-3 pb-1 rounded   md:col-span-12 col-span-12 shadow-signUp dark:bg-primary dark:bg-opacity-10">
          <div className="col-span-12 text-center uppercase -mt-1 font-bold">
            summary{" "}
          </div>
          <div
            className={`grid grid-cols-12 gap-x-2 pl-2 pr-2 overflow-y-scroll h-[270px]  -mt-2   `}
          >
            <div className="lg:col-span-6 md:col-span-6 col-span-12">
              <Einput
                title="Item Value"
                className="text-right"
                type="number"
                name="Taxable"
                value={totalTaxable.toFixed(2)}
                readOnly={true}
                handleInputChange={handleInputForm}
              />
            </div>
            <div className="lg:col-span-6 md:col-span-6 col-span-12">
              <Einput
                title="IGST Amt."
                className="text-right"
                type="number"
                name="IGST"
                value={totalIGST.toFixed(2)}
                readOnly={true}
                handleInputChange={handleInputForm}
              />
            </div>
            <div className="lg:col-span-6 md:col-span-6 col-span-12  ">
              <Einput
                title="CGST Amt."
                className="text-right"
                type="number"
                name="CGST"
                value={totalCGST.toFixed(2)}
                readOnly={true}
                handleInputChange={handleInputForm}
              />
            </div>
            <div className="lg:col-span-6 md:col-span-6 col-span-12">
              <Einput
                title=" SGST Amt."
                className="text-right"
                type="number"
                name="SGST"
                value={totalSGST.toFixed(2)}
                readOnly={true}
                handleInputChange={handleInputForm}
              />
            </div>

            <div className="lg:col-span-6 md:col-span-6 col-span-12">
              <Einput
                title=" Cess Amt."
                className="text-right"
                type="number"
                name="Cess_Amt"
                value={totalCess_Amt.toFixed(2)}
                readOnly={true}
                handleInputChange={handleInputForm}
              />
            </div>
            <div className="lg:col-span-6 md:col-span-6 col-span-12">
              <Einput
                title=" Discount "
                className="text-right"
                type="number"
                name="Disc_Amt"
                value={totalDisc_Amt.toFixed(2)}
                readOnly={true}
                handleInputChange={handleInputForm}
              />
            </div>
            <div className="lg:col-span-6 md:col-span-6 col-span-12">
              <Einput
                title="Invoice Total"
                className="text-right"
                type="number"
                name="Inv_Amt"
                value={totalInv_Amt.toFixed(2)}
                readOnly={true}
                handleInputChange={handleInputForm}
              />
            </div>
            {Heading !== "Inventory" && (
              <div className="lg:col-span-6 md:col-span-6 col-span-12">
                <Einput
                  title="Expenses"
                  className="text-right"
                  type="number"
                  name="totalinvoce"
                  value={formdata?.totalinvoce}
                  readOnly={true}
                  handleInputChange={handleInputForm}
                />
              </div>
            )}
            {!itemnamedropdown && (
              <>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Einput
                    title="TCS"
                    className="text-right"
                    type="number"
                    name="tcs"
                    value={currentRow?.tcs}
                    readOnly={true}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Einput
                    title="Dirf Amt."
                    className="text-right"
                    type="number"
                    name="drif_amt"
                    value={currentRow?.drif_amt}
                    readOnly={true}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Einput
                    title=" Disc. 1 "
                    className="text-right"
                    type="number"
                    name="disc_1"
                    value={currentRow?.disc_1}
                    readOnly={true}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Einput
                    title=" Disc. 2"
                    className="text-right"
                    type="number"
                    name="disc_2"
                    value={currentRow?.disc_2}
                    readOnly={true}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Einput
                    title=" Disc. 3"
                    className="text-right"
                    type="number"
                    name="disc_3"
                    value={currentRow?.disc_3}
                    readOnly={true}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Einput
                    title=" Disc. 4"
                    className="text-right"
                    type="number"
                    name="disc_4"
                    value={currentRow?.disc_4}
                    readOnly={true}
                    handleInputChange={handleInputForm}
                  />
                </div>
              </>
            )}
          </div>
          <div className="col-span-12 pl-2 pr-2">
            <Einput
              title="Net Total"
              className="text-right"
              type="number"
              name="net_total"
              value={formdata?.net_total}
              readOnly={true}
              handleInputChange={handleInputForm}
            />
          </div>
        </div>
      </div>

      <div className="grid overflow-x-scroll h-72 grid-cols-12 relative gap-x-1">
        <div className="mt-1  col-span-12 w-screen">
          <table className=" uppercase text-xs font-bold shadow rounded-lg">
            <thead className="border-b border-body-color h-4 bg-white dark:bg-input text-black dark:text-white">
              <tr>
                <th className="border px-2 py-.5 whitespace-nowrap">Sr No</th>
                <th className="border  px-2 py-.5 whitespace-nowrap">
                  Item Name
                </th>
                <th className="border  px-2 py-.5 whitespace-nowrap">
                  Posting Ledger
                </th>

                {showbatchDropdown && Qty && (
                  <th className="border  px-2 py-.5 whitespace-nowrap">
                    In-Stock Qty
                  </th>
                )}

                <th className="border  px-2 py-.5 whitespace-nowrap">
                  Branch Location
                </th>

                <th className="border  px-2 py-.5 whitespace-nowrap">
                  Category
                </th>
                <th className="border  px-2 py-.5 whitespace-nowrap">
                  Item Type
                </th>
                <th className="border  px-2 py-.5 whitespace-nowrap">
                  HSN/SAC
                </th>
                {Qty && (
                  <>
                    <th className="border  px-2 py-.5 whitespace-nowrap">
                      Qty{" "}
                    </th>
                    <th className="border  px-2 py-.5 whitespace-nowrap">
                      UoM
                    </th>
                  </>
                )}
                <th className="border  px-2 py-.5 whitespace-nowrap">
                  Unit Rate
                </th>
                <th className="border  px-2 py-.5 whitespace-nowrap">Disc %</th>
                <th className="border  px-2 py-.5 whitespace-nowrap">
                  Disc Amt
                </th>
                <th className="border  px-2 py-.5 whitespace-nowrap">Basic</th>
                <th className="border  px-2 py-.5 whitespace-nowrap">
                  Assessable Value
                </th>
                {(formdata?.registration_type != 4 || flagno == 2) && (
                  <>
                    {GstsFlag === 1 && (
                      <>
                        <th className="border  px-2 py-.5 whitespace-nowrap">
                          CGST %
                        </th>
                        <th className="border  px-2 py-.5 whitespace-nowrap">
                          CGST Amount
                        </th>
                        <th className="border  px-2 py-.5 whitespace-nowrap">
                          SGST %
                        </th>
                        <th className="border  px-2 py-.5 whitespace-nowrap">
                          SGST Amount
                        </th>
                      </>
                    )}
                    {GstsFlag === 0 && (
                      <>
                        <th className="border  px-2 py-.5 whitespace-nowrap">
                          IGST %
                        </th>
                        <th className="border  px-2 py-.5 whitespace-nowrap">
                          IGST Amount
                        </th>
                      </>
                    )}
                    {!flagno == "1" ||
                      (!flagno == "2" && (
                        <>
                          <th className="border  px-2 py-.5 whitespace-nowrap">
                            CESS %
                          </th>
                          <th className="border  px-2 py-.5 whitespace-nowrap">
                            CESS Amount
                          </th>
                        </>
                      ))}
                  </>
                )}
                <th className="border  px-2 py-.5 whitespace-nowrap">
                  Net Amount
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-body-color" id="WorkDetailsTable">
              <tr className="">
                <th className="">
                  <input
                    name="SRNO"
                    type="text"
                    className="flex h-7  w-full rounded-md -mt-2 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    value={currentRow.SRNO}
                    readOnly={true}
                    onChange={(e) => handleInputChange2("SRNO", e.target.value)}
                    ref={srnoInputRef}
                  />
                </th>

                {itemnameinput && (
                  <td className="w-68">
                    <input
                      type="text"
                      name="Item_Name"
                      className="flex h-7 rounded-md -mt-2 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                      value={currentRow?.Item_Name}
                      onChange={(e) =>
                        handleInputChange2("Item_Name", e.target.value)
                      }
                    />
                  </td>
                )}
                {itemnamedropdown && (
                  <td className="w-68">
                    <InventorySelect1
                      name={"Item_Name"}
                      option={ItemNames}
                      widthdiv={72}
                      handleInputChange={handleInputChange2}
                      initialValue={currentRow?.Item_Name?.toString()}
                      fetchOptions={masterdataItems}
                      selectedItem={selectedItem}
                    />
                  </td>
                )}
                <th scope="" className="text-left">
                  <InventorySelect
                    widthdiv={72}
                    id={"Sale_ledg1"}
                    name="Sale_ledg1"
                    option={ExpLedger}
                    handleInputChange={handleInputChange2}
                    initialValue={currentRow?.Sale_ledg1?.toString()}
                    disabled={!user?.role1?.includes("15.1.7")}
                  />
                </th>
                {showbatchDropdown && Qty && (
                  <td className="w-32">
                    <input
                      type="number"
                      name="CURR_STOCK"
                      className="flex h-7  w-32   rounded-md -mt-2 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                      value={currentRow?.CURR_STOCK}
                      onChange={(e) =>
                        handleInputChange2("CURR_STOCK", e.target.value)
                      }
                      disabled
                    />
                  </td>
                )}

                <td>
                  <InventorySelect
                    widthdiv={52}
                    name={"Location1"}
                    option={Branch}
                    // disabled={(heading == "Invetory" ? true : false)}
                    handleInputChange={handleInputChange2}
                    initialValue={currentRow?.Location1?.toString()}
                    disabled
                  />
                </td>
                {/* <td>
                  <InventorySelect
                    widthdiv={32}
                    option={CostCenter}
                    name="Cost_Center1"
                    handleInputChange={handleInputChange2}
                    initialValue={currentRow?.Cost_Center1}
                  />
                </td> */}
                <td>
                  <InventorySelect
                    widthdiv={52}
                    name={"Category"}
                    // option={
                    //   flagno == 1 && formdata.registration_type ? formdata.registration_type === 3 ? Categoryoption1.filter(option => ["2", "4", "5"].includes(option.value)) : Categoryoption1.filter(option => ["0", "1", "3"].includes(option.value))
                    //     : flagno == 2 ? Categoryoption : []
                    // }
                    option={categoryoption}
                    handleInputChange={handleInputChange2}
                    initialValue={currentRow?.Category?.toString()}
                    disabled={isCategoryDisabled}
                  />
                </td>
                <td>
                  <InventorySelect
                    widthdiv={52}
                    name={"Item_Type"}
                    option={itemtype}
                    handleInputChange={handleInputChange2}
                    initialValue={currentRow?.Item_Type?.toString()}
                    disabled={isItem_TypeDisabled}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    name="HSN"
                    className="flex h-7  w-40  rounded-md -mt-2 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    value={currentRow?.HSN}
                    onChange={(e) => handleInputChange2("HSN", e.target.value)}
                    disabled={!user?.role1.includes("15.1.1")}
                    onChange={(e) => {
                      const value = e.target.value;
                      handleInputChange2("HSN", value);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === ".") {
                        e.preventDefault();
                      }
                    }}
                  />
                </td>
                {Qty && (
                  <>
                    <td>
                       <input
                        type="text"
                        name="Sup_Qty"
                        className="flex h-7 w-40 rounded-md -mt-2 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        value={currentRow?.Sup_Qty ?? ""}
                        onChange={(e) => {
                          let value = e.target.value;

                          if (allowDecimal) {
                            if (/^\d*\.?\d{0,2}$/.test(value)) {
                              handleInputChange2("Sup_Qty", value);
                            }
                          } else {
                            if (/^\d*$/.test(value)) {
                              handleInputChange2("Sup_Qty", value);
                            }
                          }
                        }}
                        onBlur={(e) => {
                          if (allowDecimal && e.target.value) {
                            const formatted = parseFloat(
                              e.target.value
                            ).toFixed(2);
                            handleInputChange2("Sup_Qty", formatted);
                          }
                        }}
                        onKeyDown={(e) => {
                          if (!allowDecimal && e.key === ".")
                            e.preventDefault(); // block "." for integers
                        }}
                      />
                    </td>
                    <td>
                      <InventorySelect
                        widthdiv={32}
                        option={Uomoption}
                        name="UOM1"
                        handleInputChange={handleInputChange2}
                        initialValue={currentRow?.UOM1?.toString()}
                        // disabled={isUOM1Disabled}
                      />
                    </td>
                  </>
                )}
                <td>
                  <input
                    type="number"
                    name="Basic_Price"
                    className="flex h-7  w-32 text-right  rounded-md -mt-2 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    value={currentRow?.Basic_Price}
                    onChange={(e) =>
                      handleInputChange2("Basic_Price", e.target.value)
                    }
                    disabled={!user?.role1.includes("15.1.6")}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    title="number"
                    name="discp"
                    className="flex h-7  w-20  rounded-md -mt-2 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    value={currentRow?.discp}
                    onChange={(e) =>
                      handleInputChange2("discp", e.target.value)
                    }
                    disabled={isdiscpDisabled}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    name="Disc_Amt"
                    className="flex h-7  w-32 text-right  rounded-md -mt-2 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    value={currentRow?.Disc_Amt}
                    readOnly={true}
                    onChange={(e) =>
                      handleInputChange2("Disc_Amt", e.target.value)
                    }
                    disabled={true}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    name="Taxable"
                    className="flex h-7  w-40 text-right  rounded-md -mt-2 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    value={currentRow?.Taxable}
                    readOnly={true}
                    onChange={(e) =>
                      handleInputChange2("Taxable", e.target.value)
                    }
                    disabled={true}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    name="Assessable_Rate"
                    className="flex h-7  w-40 text-right  rounded-md -mt-2 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    value={currentRow?.Assessable_Rate}
                    readOnly={true}
                    onChange={(e) =>
                      handleInputChange2("Assessable_Rate", e.target.value)
                    }
                    disabled={true}
                  />
                </td>
                {(formdata?.registration_type != 4 || flagno == 2) && (
                  <>
                    {GstsFlag === 1 && (
                      <>
                        <td>
                          <input
                            type="number"
                            title=""
                            name="CGST_Perc"
                            className="flex h-7  w-20 rounded-md -mt-2 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                            value={currentRow?.CGST_Perc}
                            disabled={!user?.role1.includes("15.1.2")}
                            onChange={(e) => {
                              handleInputChange2("CGST_Perc", e.target.value);
                              handleInputChange2("SGST_Perc", e.target.value);
                            }}
                            onKeyDown={handletab("CGST_Perc")}
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            name="CGST"
                            readOnly={true}
                            className="flex h-7  w-full text-right  rounded-md -mt-2 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                            value={currentRow?.CGST}
                            // onChange={(e) =>
                            //   handleInputChange2("CGST", e.target.value)
                            // }
                            disabled={true}
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            name="SGST_Perc"
                            disabled={!user?.role1.includes("15.1.3")}
                            className="flex h-7  w-20  rounded-md -mt-2 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                            value={currentRow?.CGST_Perc}
                            onChange={(e) =>
                              handleInputChange2("SGST_Perc", e.target.value)
                            }
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            name="SGST"
                            readOnly={true}
                            className="flex h-7  w-full text-right  rounded-md -mt-2 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                            value={currentRow?.SGST}
                            onChange={(e) =>
                              handleInputChange2("SGST", e.target.value)
                            }
                            disabled={true}
                          />
                        </td>
                      </>
                    )}
                    {GstsFlag === 0 && (
                      <>
                        <td>
                          <input
                            type="number"
                            name="IGST_Perc"
                            disabled={!user?.role1.includes("15.1.4")}
                            className="flex h-7  w-20  rounded-md -mt-2 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                            value={currentRow?.IGST_Perc}
                            onChange={(e) =>
                              handleInputChange2("IGST_Perc", e.target.value)
                            }
                            onKeyDown={handletab("IGST_Perc")}
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            name="IGST"
                            readOnly={true}
                            className="flex h-7  w-full text-right  rounded-md -mt-2 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                            value={currentRow?.IGST}
                            onChange={(e) =>
                              handleInputChange2("IGST", e.target.value)
                            }
                            disabled={true}
                          />
                        </td>
                      </>
                    )}
                    {!flagno == "1" ||
                      (!flagno == "2" && (
                        <>
                          <td>
                            <input
                              type="number"
                              name="Cess_Perc"
                              className="flex h-7  w-20  rounded-md -mt-2 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                              value={currentRow?.Cess_Perc}
                              onChange={(e) =>
                                handleInputChange2("Cess_Perc", e.target.value)
                              }
                              disabled={!user?.role1.includes("15.1.5")}
                              onKeyDown={handletab("Cess_Perc")}
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              name="Cess_Amt"
                              readOnly={true}
                              className="flex h-7  w-full text-right  rounded-md -mt-2 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                              value={currentRow?.Cess_Amt}
                              onChange={(e) =>
                                handleInputChange2("Cess_Amt", e.target.value)
                              }
                              disabled={true}
                            />
                          </td>
                        </>
                      ))}
                  </>
                )}

                <td>
                  <input
                    type="number"
                    name="Inv_Amt"
                    className="flex h-7  w-40 text-right  rounded-md -mt-2 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    value={currentRow?.Inv_Amt}
                    onChange={(e) =>
                      handleInputChange2("Inv_Amt", e.target.value)
                    }
                    readOnly={true}
                    onKeyDown={ontotaltab}
                  />
                </td>
              </tr>
            </tbody>
            <tbody className="border-b border-body-color bg-aaa dark:bg-aaa text-white dark:text-white">
              {EmpExperience.map((rowData, index) => (
                <tr
                  key={index}
                  className={`hover:cursor-pointer mt-8 p-2 h-6 ${
                    selectedRowIndex === index ? "bg-primary opacity-70" : ""
                  }`}
                  onDoubleClick={() => handleRowDoubleClick(rowData, index)}
                >
                  <td className="border-r border-b px-3">{rowData.SRNO}</td>

                  {itemnameinput && (
                    <td className="border-r border-b px-3">
                      {rowData.Item_Name}
                    </td>
                  )}
                  {itemnamedropdown && (
                    <td className="border-r border-b px-3">
                      {rowData.Item_NameLabel}
                    </td>
                  )}
                  <td className="border-r border-b px-3">
                    {rowData.Sale_ledg1Label}
                  </td>
                  {showbatchDropdown && heading == "Sale" && Qty && (
                    <td className="border-r border-b px-3">
                      {rowData.CURR_STOCK}
                    </td>
                  )}
                  <td className="border-r border-b px-3">
                    {rowData.Location1Label}
                  </td>
                  <td className="border-r border-b px-3">
                    {rowData.CategoryLabel}
                  </td>
                  <td className="border-r border-b px-3">
                    {rowData.Item_TypeLabel}
                  </td>
                  <td className="border-r border-b px-3">{rowData.HSN}</td>
                  {Qty && (
                    <>
                      <td className="border-r border-b px-3">
                        {rowData.Sup_Qty}
                      </td>
                      <td className="border-r border-b px-3">
                        {rowData.UOM1Label}
                      </td>
                    </>
                  )}
                  <td className="border-r border-b px-3">
                    {rowData.Basic_Price}
                  </td>
                  <td className="border-r border-b px-3">{rowData.discp}</td>
                  <td className="border-r border-b px-3">{rowData.Disc_Amt}</td>
                  <td className="border-r border-b px-3">{rowData.Taxable}</td>
                  <td className="border-r border-b px-3">
                    {rowData.Assessable_Rate}
                  </td>
                  {(formdata?.registration_type != 4 || flagno == 2) && (
                    <>
                      {GstsFlag === 1 && (
                        <>
                          <td className="border-r border-b px-3">
                            {rowData.CGST_Perc}
                          </td>
                          <td className="border-r border-b px-3">
                            {rowData.CGST}
                          </td>
                          <td className="border-r border-b px-3">
                            {rowData.SGST_Perc}
                          </td>
                          <td className="border-r border-b px-3">
                            {rowData.SGST}
                          </td>
                        </>
                      )}
                      {GstsFlag === 0 && (
                        <>
                          <td className="border-r border-b px-3">
                            {rowData.IGST_Perc}
                          </td>
                          <td className="border-r border-b px-3">
                            {rowData.IGST}
                          </td>
                        </>
                      )}
                      {!flagno == "1" ||
                        (!flagno == "2" && (
                          <>
                            <td className="border-r border-b px-3">
                              {rowData.Cess_Perc}
                            </td>
                            <td className="border-r border-b px-3">
                              {rowData.Cess_Amt}
                            </td>
                          </>
                        ))}
                    </>
                  )}
                  <td className="border-r border-b px-3">{rowData.Inv_Amt}</td>
                  <td className="border-r border-b px-3">
                    {user?.role1?.includes("15.1.7") && (
                      <Button
                        onClick={() => handleDeleteRow(index)}
                        variant="outline"
                      >
                        Delete
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={isDialogOpen1} onOpenChange={setIsDialogOpen1}>
        <DialogContent
          className="w-full dark:bg-primaryop bg-off max-w-screen-md xs:h-[400px]"
          style={{ overflow: "hidden" }}
        >
          <DialogHeader>
            <DialogTitle>Enter Cancel Reason</DialogTitle>
            <hr className="ml-2 bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-12 text-lg gap-4 p-4">
                <div className="col-span-12">
                  {" "}
                  <ATextArea
                    title="Cancel Reason"
                    name="CAN_RES"
                    type="text"
                    rows={"2"}
                    value={formdata.CAN_RES}
                    handleInputChange={handleInputForm}
                  />
                </div>
                <div className="col-span-12 text-center">
                  <Button variant={"save"} onClick={CancelData}>
                    Cancel
                  </Button>{" "}
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent
          className="w-full dark:bg-primaryop bg-off max-w-screen-md xs:h-[500px]"
          style={{ overflow: "hidden" }}
        >
          <DialogHeader>
            <DialogTitle>Details</DialogTitle>
            <hr className="ml-2 bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-12 text-lg gap-4 p-4">
                <div className="col-span-12">
                  {" "}
                  <Einput title="Billing Address" name="" />
                </div>
                <div className="col-span-12">
                  {" "}
                  <Einput title="Address Line 1" name="Ledg_Add" />
                </div>
                <div className="col-span-12">
                  {" "}
                  <Einput title="Address Line 2" />
                </div>
                <div className="col-span-6">
                  {" "}
                  <Einput title="City/Location" />
                </div>
                <div className="col-span-6">
                  {" "}
                  <Einput title="Pin Code" />
                </div>
                <div className="col-span-12">
                  {" "}
                  <Einput title="Shipping Address" name="Cons_Add" />
                </div>
                <div className="col-span-12 text-center">
                  <Button variant={"save"}>Submit</Button>{" "}
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <div>
        <div className=" hidden print:block" ref={componentRef}>
          <Printpage
            MstData={MstData}
            DtlDataTax={DtlDataTax}
            DtlDataTab1={DtlDataTab1}
            DtlData1={DtlData1}
            BranchData={BranchData}
            heading={heading}
            companyLogo={companyLogo}
            Marutilogo={Marutilogo}
          ></Printpage>
        </div>
        <HashloaderComponent isLoading={isLoading} />
      </div>
    </div>
  );
};
export default Form;
