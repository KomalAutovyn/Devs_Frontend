"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useState } from "react";
import { FaUsers } from "react-icons/fa";
import { MdDelete, MdEditDocument, MdNoteAdd } from "react-icons/md";
import Swal from "sweetalert2";
import { Checkbox } from "antd";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import Eselect from "@/components/atoms/Eselect";
import { Wallet } from "lucide-react";
import InventorySelect1 from "@/components/atoms/inventoryselect1";
import SelectSearch from "@/components/atoms/Select";

export default function Home() {
  const user = useCurrentUser();
  function showSideAlert(message, type) {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 5000,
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
  const maindata = [
    {
      Field_Name: "DESCRIPTION",
      Field_Type: "TEXT",
      Field_Req: 1,
      Field_Attr: 1,
    },
    { Field_Name: "LOCATION", Field_Type: "TEXT", Field_Req: 1, Field_Attr: 1 },
    {
      Field_Name: "RATE",
      Field_Type: "NUMBER",
      Field_Req: 1,
      Field_Attr: null,
    },
    { Field_Name: "QTY", Field_Type: "NUMBER", Field_Req: 1, Field_Attr: null },
    { Field_Name: "AMOUNT", Field_Type: "NUMBER", Field_Req: 1, Field_Attr: 1 },
  ];
  const [animationClass, setAnimationClass] = useState("");
  const [TemplateName, setTemplateName] = useState();
  const [btnBlock, setbtnBlock] = useState(true);
  const [editTemp, seteditTemp] = useState({});
  const [columns, setColumns] = useState(maindata);
  const [templates, setTemplates] = useState([]);
  const [loader, setloader] = useState(false);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [Credit, setCredit] = useState([]);
  const [ExpDebit, setExpDebit] = useState([]);
  const [paymentVoucher, setPaymentVoucher] = useState([]);
  const [journalVoucher, setJournalVoucher] = useState([]);
  const [selectedLedgCr, setSelectedLedgCr] = useState(null);
  const [selectedLedgDr, setSelectedLedgDr] = useState(null);
  const [formData, setForData] = useState({
    Dr_Ledg: "",
    Cr_Ledg: "",
    Series: null,
    Vc_Type: null,
    VchData: null,
  });

  const VoucherOptn = [
    { value: "1", label: "Journal Voucher" },
    { value: "2", label: "Payment Voucher" },
  ];
  const handleInputChange = (name: any, value: any) => {
    setForData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const FinancialPosting = () => {
    setIsModalVisible(true);
    console.log("hh");
  };

  const GetDropData = async (
    searchText: string = "",
    type: "debit" | "credit"
  ) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/GetDropData`,
        {
          Loc_Code: user?.branch,
          search: searchText,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(result.data, "GetDropData");
      const creditOptions = (result.data?.Server13Data || []).map(
        (item: any) => ({
          label: item.label,
          value: String(item.value),
        })
      );

      const debitOptions = (result.data?.Server2or3Data || []).map(
        (item: any) => ({
          label: item.label,
          value: String(item.value),
        })
      );

      // state update
      setCredit(creditOptions);
      setExpDebit(debitOptions);

      // return based on type
      if (type === "debit") return debitOptions;
      if (type === "credit") return creditOptions;

      return [];
    } catch (error) {
      console.error("Error fetching data:", error);
      return [];
    }
  };

  const SetDropData = async (Cr_Ledg, Dr_Ledg) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/GetSetDropData`,
        {
          Loc_Code: user?.branch,
          Dr_Ledg,
          Cr_Ledg,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(result.data, "GetSetDropDataRRRRR");

      const crLedgObj = result.data?.Server13DataLabel?.[0] || null;
      const drLedgObj = result.data?.Server2or3DataLabel?.[0] || null;

      setForData((prev) => ({
        ...prev,
        ...(crLedgObj ? { Cr_Ledg: crLedgObj.value } : { Cr_Ledg: null }),
        ...(drLedgObj ? { Dr_Ledg: drLedgObj.value } : { Dr_Ledg: null }),
      }));
      setSelectedLedgCr(Cr_Ledg);
      setSelectedLedgDr(Dr_Ledg);

      if (crLedgObj)
        setCredit([{ label: crLedgObj.label, value: crLedgObj.value }]);
      if (drLedgObj)
        setExpDebit([{ label: drLedgObj.label, value: drLedgObj.value }]);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleModalOk = () => {
    setIsModalVisible(false);
  };
  const ExpenseDebitCreditSave = async () => {
    setIsModalVisible(false);
  };

  const validateData = (data) => {
    const fieldNames = new Set();

    for (const item of data) {
      if (!item.Field_Name || item.Field_Name.trim() === "") {
        return "Columnn name can not be Empty";
      }

      if (fieldNames.has(item.Field_Name)) {
        return "Columnn name can not be Same";
      }

      fieldNames.add(item.Field_Name);
    }

    return false;
  };
  useEffect(() => {
    tabledataapi();
  }, []);
  const tabledataapi = async () => {
    setloader(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/Alltemplates`,
        {
          EMPCODE: user?.EMPCODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data);
      setTemplates(result.data.data);
      setPaymentVoucher(result.data.PaymentData || []);
      setJournalVoucher(result.data.JournalData || []);
      setTimeout(() => {
        setloader(false);
      }, 700);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const saveExpenseTemplate = async () => {
    const validation = validateData(columns);
    setloader(true);

    if (TemplateName?.trim() == "" || TemplateName == undefined) {
      showSideAlert("Template Name can not be Empty", "warning");
      setTimeout(() => {
        setloader(false);
      }, 700);
      return;
    }
    if (validation) {
      showSideAlert(validation, "warning");
      setTimeout(() => {
        setloader(false);
      }, 700);
      return;
    }
    console.log(formData, "fffff");
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/saveExpenseTemplate`,
        {
          formData,
          TemplateName,
          columns,
          Created_By: user?.id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data.data);
      setTemplates(result.data.data);
      setColumns(maindata);
      setTemplateName("");
      setTimeout(() => {
        setloader(false);
      }, 700);
      showSideAlert("Template saved", "success");
      setForData({});
      setSelectedLedgCr(null);
      setSelectedLedgDr(null);
    } catch (error) {
      setTimeout(() => {
        setloader(false);
      }, 700);

      showSideAlert(
        error?.response?.data?.Message || "Error Saving data",
        "warning"
      );
      console.error("Error fetching data:", error);
    }
  };
  const updateExpenseTemplate = async () => {
    const validation = validateData(columns);
    setloader(true);

    if (TemplateName?.trim() == "" || TemplateName == undefined) {
      showSideAlert("Template Name can not be Empty", "warning");
      setTimeout(() => {
        setloader(false);
      }, 700);
      return;
    }
    if (validation) {
      showSideAlert(validation, "warning");
      setTimeout(() => {
        setloader(false);
      }, 700);
      return;
    }
    console.log(formData, "fffff");
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/updateExpenseTemplate`,
        {
          formData,
          TemplateName,
          columns,
          Created_By: user?.id,
          editTemp,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data.data);
      setTemplates(result.data.data);
      setColumns(maindata);
      setTemplateName("");
      seteditTemp({});
      setbtnBlock(true);
      setTimeout(() => {
        setloader(false);
      }, 700);
      showSideAlert("Template Updated", "success");
      setForData({});
      setSelectedLedgCr(null);
      setSelectedLedgDr(null);
    } catch (error) {
      setTimeout(() => {
        setloader(false);
      }, 700);
      showSideAlert(
        error?.response?.data?.Message || "Error Saving data",
        "warning"
      );
      console.error("Error fetching data:", error);
    }
  };
  const addColumn = (index) => {
    const newColumns = [...columns];
    if (newColumns?.length == 15) {
      showSideAlert("Can not add more than 10 fields", "warning");
      return;
    }
    newColumns.splice(index + 1, 0, {
      Field_Name: "",
      Field_Type: "TEXT",
      Field_Req: 0,
      Field_Attr: 0,
    });
    setColumns(newColumns);
  };
  const handleColumnChange = (index, field, value) => {
    const alphanumericValue = value.replace(/[^a-z0-9_]/gi, "").toUpperCase();
    const newColumns = [...columns];
    newColumns[index][field] = alphanumericValue;
    setColumns(newColumns);
  };
  const handleColumnChange2 = (value) => {
    setTemplateName(value?.toUpperCase());
  };
  const deleteColumn = (index) => {
    const newColumns = [...columns];
    newColumns.splice(index, 1);
    setColumns(newColumns);
  };
  const handleEditClick = async (template) => {
    setloader(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/EditTemplate`,
        {
          formData,
          template,
          Created_By: user?.id,
          EMPCODE: user?.EMPCODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data.data);
      console.log(result.data.temlatename);
      setbtnBlock(false);
      setColumns(result.data.data);
      setTemplateName(result.data.temlatename);
      seteditTemp(template);
      // ✅ update formData with API values
      setForData({
        Dr_Ledg: result.data.data[0].Dr_Ledg || "",
        Cr_Ledg: result.data.data[0].Cr_Ledg || "",
        Series: result.data.data[0].Emp_Related_Expense === "1",
        Vc_Type: result.data.data[0].Vch_Type || null,
        VchData: result.data.data[0].Vch_Type_Code || null,
      });

      const { Cr_Ledg, Dr_Ledg } = result.data.data[0];
      SetDropData(Cr_Ledg, Dr_Ledg);
      setTimeout(() => {
        setloader(false);
      }, 700);
      // setTemplates(result.data.data)
    } catch (error) {
      setTimeout(() => {
        setloader(false);
      }, 700);
      console.error("Error fetching data:", error);
    }
  };
  const deleteTemplate = async (template) => {
    const confirmed = await Swal.fire({
      icon: "warning",
      title: null,
      text: "Are you sure do you want to delete the template",
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });
    if (confirmed.isConfirmed) {
      try {
        setloader(true);

        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/deleteTemplate`,
          {
            template,
            Created_By: user?.id,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );

        setTemplates(result.data.data);
        cretaeNew();
        setSelectedLedgCr(null);
        setSelectedLedgDr(null);
        setTimeout(() => {
          setloader(false);
        }, 700);
        showSideAlert("Template Deleted", "success");
      } catch (error) {
        setTimeout(() => {
          setloader(false);
        }, 700);
        console.error("Error fetching data:", error);
      }
    }
  };
  const cretaeNew = () => {
    setloader(true);
    setColumns(maindata);
    seteditTemp({});
    setSelectedLedgCr(null);
    setSelectedLedgDr(null);
    setTemplateName("");
    setbtnBlock(true);
    setTimeout(() => {
      setloader(false);
    }, 700);
  };

  const handlecheckbox = (e) => {
    const { name, checked } = e.target;
    setForData((prev) => ({
      ...prev,
      [name]: checked,
      Vc_Type: checked ? "1" : prev.Vc_Type, // force Journal Voucher when checked
    }));
  };

  return (
    <div className="w-full">
      <div className="rounded-lg bg-white shadow-md dark:bg-dark px-6 py-2">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            className={`flex animate-fade-right animate-once animate-ease-linear ${animationClass}`}
          >
            <Wallet
              className="w-8 h-8 text-green-500 mt-1"
              size={30}
              title="Expense Management"
            />
            <MediumTitle text="Add Expense Template" />
          </div>

          {/* Buttons aligned to the right */}
          <div className="flex gap-x-2">
            <Button
              disabled={btnBlock ? true : false}
              type="button"
              variant={"save"}
              onClick={cretaeNew}
            >
              Create New
            </Button>
            <Button variant={"print"} onClick={() => window.history.back()}>
              Back
            </Button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-12 relative">
        <div className="mt-1 col-span-12 w-full md:flex justify-start gap-4">
          <div className="md:w-1/2 h-[550px] rounded-lg mt-3 dark:bg-primary dark:bg-opacity-10 shadow-xl p-3 flex flex-col">
            <div className="rounded-lg bg-white shadow-md dark:bg-dark px-6 py-2">
              <MediumTitle text="Existing template list" />
            </div>
            <div className="flex-1 overflow-y-auto">
              <ul>
                {templates.map((template, index) => (
                  <li
                    key={template.id}
                    className={`flex mt-2 justify-between items-center p-2 w-full px-3 py-1 text-sm shadow-md transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300 
                  ${
                    editTemp?.id === template.id
                      ? "bg-[#fcd34d] dark:bg-[#fcd34d]"
                      : "dark:bg-input bg-white"
                  }`}
                  >
                    <div>
                      <h6 className="text-lg font-semibold">{`${index + 1}. ${
                        template.name
                      }`}</h6>
                    </div>
                    <div className="flex justify-center w-2/12">
                      <MdEditDocument
                        onClick={() => handleEditClick(template)}
                        className="cursor-pointer h-6 w-1/2 text-primary"
                      />
                      <MdDelete
                        type="button"
                        className="cursor-pointer h-6 w-1/2 text-exit"
                        onClick={() => deleteTemplate(template)}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="md:w-1/2 h-[550px] overflow-x-scroll mt-3  rounded-lg dark:bg-primary dark:bg-opacity-10 shadow-xl p-3">
            <div className="sm:w-full w-[700px]">
              <div className="flex justify-between items-center rounded-lg bg-white shadow-md dark:bg-dark px-6 py-2">
                <MediumTitle text="Create / Edit Template list" />
                <div className="flex gap-x-2 pr-4">
                  <Button
                    disabled={btnBlock ? false : true}
                    type="button"
                    variant={"save"}
                    onClick={saveExpenseTemplate}
                  >
                    Save
                  </Button>
                  <Button
                    disabled={btnBlock ? true : false}
                    type="button"
                    variant={"update"}
                    onClick={updateExpenseTemplate}
                  >
                    Update
                  </Button>

              {user?.Expense_Financial_Posting == '1' && (  <Button
                    // disabled={btnBlock ? true : false}
                    type="button"
                    variant={
                      formData?.Cr_Ledg || formData?.Dr_Ledg ? "save" : "update"
                    }
                    onClick={FinancialPosting}
                  >
                    Financial Posting
                  </Button>
                )}
                </div>
              </div>

              <input
                type="text"
                value={TemplateName}
                onChange={(e) => handleColumnChange2(e.target.value)}
                placeholder="Enter Template Name"
                required
                className="flex h-9 w-full mt-3 border-solid border-b-2 border-primary dark:bg-input bg-white px-3 py-1 text-sm shadow-md transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              />
              {columns.map((column, index) => (
                <div
                  key={index}
                  className={`flex justify-between gap-3 mt-2 ${animationClass}`}
                >
                  <input
                    type="text"
                    value={column.Field_Name}
                    onChange={(e) =>
                      handleColumnChange(index, "Field_Name", e.target.value)
                    }
                    placeholder={`Column ${index + 1}`}
                    required
                    className="flex h-9 w-full dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    disabled={column?.Field_Attr ? true : false}
                  />
                  <select
                    value={column.Field_Type}
                    onChange={(e) =>
                      handleColumnChange(index, "Field_Type", e.target.value)
                    }
                    disabled={column?.Field_Attr ? true : false}
                    className="flex h-9 w-full dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                  >
                    <option value="TEXT">Text</option>
                    <option value="NUMBER">Number</option>
                    <option value="DOC">Document</option>
                    <option value="DATE">Date</option>
                  </select>
                  <select
                    value={column.Field_Req}
                    onChange={(e) =>
                      handleColumnChange(index, "Field_Req", e.target.value)
                    }
                    disabled={column?.Field_Attr ? true : false}
                    className="flex h-9 w-full dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                  >
                    <option value={0}>Optional</option>
                    <option value={1}>Required</option>
                  </select>

                  <div className="flex justify-center w-full">
                    <MdNoteAdd
                      type="button"
                      className="cursor-pointer h-6 w-full my-auto text-save"
                      onClick={() => addColumn(index)}
                    />
                    {column?.Field_Attr == 1 ? (
                      <MdDelete
                        type="button"
                        className="cursor-not-allowed  h-6 w-full my-auto "
                      />
                    ) : (
                      <MdDelete
                        type="button"
                        className="cursor-pointer h-6 w-full text-exit my-auto"
                        onClick={() => deleteColumn(index)}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
            {/* <button onClick={() => console.log(columns)} className="bg-blue-500 text-white py-2 px-4 rounded">
              Log Data
            </button> */}
          </div>
        </div>
      </div>

      <Dialog open={isModalVisible} onOpenChange={handleModalOk}>
        <DialogContent className="w-full max-w-screen-md xs:h-[500px]  dark:bg-dark">
          <DialogHeader>
            <DialogTitle className="mt-2 ml-3">
              Expense Debit / Credit Details
            </DialogTitle>
            <hr className="bg-body-color mx-2" />
            <DialogDescription>
              <div className="grid grid-cols-12 gap-x-3 p-3">
                <div className="flex  col-span-12 gap-2">
                  <Checkbox
                    checked={formData?.Series}
                    onChange={handlecheckbox}
                    title="Employee Related Expense"
                    name="Series"
                  />
                  <label className="flex   capitalize text-sm font-bold mt-1">
                    Employee Related Expense
                  </label>
                </div>
                <div className="md:col-span-6 col-span-12 mt-2">
                  <SelectSearch
                    title={"Voucher Type"}
                    options={VoucherOptn}
                    name="Vc_Type"
                    selectedValue={formData?.Vc_Type}
                    handleInputChange={handleInputChange}
                    className={"h-7 -mt-2"}
                    disabled={formData?.Series === true} // disable if checkbox is ticked
                  />
                </div>
                <div className="md:col-span-6 col-span-12 mt-2">
                  <SelectSearch
                    title={
                      formData?.Vc_Type === "1"
                        ? "Select Journal Voucher"
                        : formData?.Vc_Type === "2"
                        ? "Select Payment Voucher"
                        : "Select"
                    }
                    options={
                      formData?.Series === true // force journal vouchers if checked
                        ? journalVoucher
                        : formData?.Vc_Type === "2"
                        ? paymentVoucher
                        : formData?.Vc_Type === "1"
                        ? journalVoucher
                        : []
                    }
                    name="VchData"
                    selectedValue={formData?.VchData}
                    handleInputChange={handleInputChange}
                    className={"h-7 -mt-2"}
                  />
                </div>
                <div className="col-span-12">
                  <InventorySelect1
                    title="Expense Debit Ledg"
                    name="Dr_Ledg"
                    option={ExpDebit || []}
                    initialValue={formData?.Dr_Ledg}
                    handleInputChange={handleInputChange}
                    fetchOptions={(search) => GetDropData(search, "debit")}
                    selectedItem={selectedLedgDr}
                  />
                </div>

                <div className="col-span-12">
                  <InventorySelect1
                    title="Expense Credit Ledg"
                    name="Cr_Ledg"
                    option={Credit || []}
                    initialValue={formData?.Cr_Ledg}
                    handleInputChange={handleInputChange}
                    fetchOptions={(search) => GetDropData(search, "credit")}
                    selectedItem={selectedLedgCr}
                    disabled={formData?.Series === true}
                  />
                </div>

                <div className="col-span-12  flex justify-center mt-[100px]">
                  <Button
                    type="button"
                    variant={"update"}
                    onClick={ExpenseDebitCreditSave}
                  >
                    Submit
                  </Button>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <HashloaderComponent isLoading={loader} />
    </div>
  );
}
