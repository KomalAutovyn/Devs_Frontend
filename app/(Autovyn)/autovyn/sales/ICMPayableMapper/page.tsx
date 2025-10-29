"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Iselect from "@/components/atoms/IselectNew";
import { EButton } from "@/components/atoms/Ebutton";
import Einput from "@/components/atoms/Einput";
import Acheckbox from "@/components/atoms/Checkbox";
import axios from "axios";
import Swal from "sweetalert2";
import { useToast } from "@/components/ui/use-toast";
import InventorySelect1 from "@/components/atoms/inventoryselect1New";
import Eselect from "@/components/atoms/Eselect";
import HashloaderComponent from "@/components/Templates/hashloader";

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

interface ICMMapper {
  Id: string | null;
  GP_Prefix: string | null;
  Voucher_Type: string | null;
  Payable_Ac: string | null;
  Voucher_Code: string | null;
  Loc_Code: string | null;
  Seq_No: string | null;
}

const ICMMapper = () => {
  const user = useCurrentUser();
  const createInitialData = (count: number): ICMMapper[] => {
    const initialData: ICMMapper[] = [];
    for (let i = 0; i < count; i++) {
      initialData.push({
        Id: null,
        GP_Prefix: null,
        Voucher_Type: null,
        Payable_Ac: null,
        Voucher_Code: null,
        Loc_Code: null,
        Seq_No: null, // Setting Seq_No as index + 1
      });
    }
    return initialData;
  };

  // Initialize formData as an array of initialICMMapper objects
  const [formData, setFormData] = useState(createInitialData(26));
  const [gpPrefix, setGpPrefix] = useState<string | null>(null);
  const [Payable, setPayable] = useState([]);
  const [selectedItem, setselectedItem] = useState([]);
  const [voucherCodes, setVoucherCodes] = useState(
    Array(formData.length).fill([])
  );
  const [voucherCodes1, setVoucherCodes1] = useState(
    Array(formData.length).fill([])
  );
  const [VoucherCodesFetch, setVoucherCodesFetch] = useState([]);
  const [isSaveDisabled, setIsSaveDisabled] = useState(false);
  const [isUpdateDisabled, setIsUpdateDisabled] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const { toast } = useToast();
  const rows = [
    { srNo: 1, particular: "Insurance Payable A/C" },
    { srNo: 2, particular: "Extended Warranty Payable A/C" },
    { srNo: 3, particular: "RTO Payable A/C (Permanent)" },
    { srNo: 4, particular: "RTO Payable A/C (Temp)" },
    { srNo: 5, particular: "Fastag Payable A/C" },
    { srNo: 6, particular: "HP Payable A/C" },
    { srNo: 7, particular: "DIMS Changes" },
    { srNo: 8, particular: "Parking Tax Payable A/C" },
    { srNo: 9, particular: "Non MGA Gearbox Payable A/C" },
    { srNo: 10, particular: "Non MGA Other Payable A/C" },
    { srNo: 11, particular: "Nexa/Auto Card" },
    { srNo: 12, particular: "CNG Kit Payable A/C" },
    { srNo: 13, particular: "Meter/ Patti" },
    { srNo: 14, particular: "TCS Payable A/C" },
    { srNo: 15, particular: "Credit Card Charges Payable A/C" },
    { srNo: 16, particular: "RC Card Charges Payable A/C" },
    { srNo: 17, particular: "Choice No. Charges Payable A/C" },
    { srNo: 18, particular: "PAN Card Charges Payable A/C" },
    { srNo: 19, particular: "CCP Charges Payable A/C" },
    { srNo: 20, particular: "C/Off Charges Payable A/C" },
    { srNo: 21, particular: "Facilation Posting A/C" },
    { srNo: 22, particular: "Teflon Chrgs Posting A/C" },
    { srNo: 23, particular: "Other Charges Posting A/C" },
    { srNo: 24, particular: "Fastag Commission A/C" },
    { srNo: 25, particular: "HSRP Charges Posting A/C" },
    { srNo: 26, particular: "Eaching Charges Posting A/C" },
    // Add more rows as needed
  ];

  const VoucherName = [
    { value: "0", label: "Journal Voucher" },
    { value: "1", label: "Sale Voucher" },
    { value: "2", label: "Payment Voucher" },
  ]; // Sample dropdown options

  const handleinput = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleInputChange = (
    name: keyof ICMMapper,
    value: string | null,
    index: number
  ) => {
    setFormData((prev) =>
      prev.map((item, i) => {
        return i == index ? { ...item, [name]: value } : item;
      })
    );
    if (name === "Voucher_Type") {
      MasterData(value, index);
    }
  };

  const masterdataItems = async (inputValue) => {
    try {
      if (!inputValue) {
        return;
      }
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/findMastersLedger`,
        { search: inputValue, Loc_Code: user?.branch },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      return result.data.LedgerNames;
    } catch (error) {
      console.error("Error fetching data:", error);
      return [];
    }
  };
  const masterdataItemsselected = async (inputValue) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/findMastersLedgerselected`,
        { search: inputValue, Loc_Code: user?.branch },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      return result.data.LedgerNames;
    } catch (error) {
      console.error("Error fetching data:", error);
      return [];
    }
  };


  const MasterData = async (Voucher_Type: string | null, index: number) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/VoucherCodeData`,
        {
          Location: user?.branch,
          Status: Voucher_Type,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setVoucherCodes((prevState) => {
        const updatedVoucherCodes = [...prevState];
        updatedVoucherCodes[index] = result.data.Result;
        return updatedVoucherCodes;
      });

    } catch (err) {
      console.log(err);
    }
  };
  const MasterDataSearch = async (Voucher_Type: string | null, index: number) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/VoucherCodeData`,
        {
          Location: user?.branch,
          Status: Voucher_Type,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      return result.data.Result;
    } catch (err) {
      console.log(err);
    }
  };

  const isFormDataEmpty = () => {
    return formData.every((item) =>
      Object?.values(item)?.every((value) => value === null)
    );
  };

  // const ShowData = async () => {
  //   try {
  //     setIsLoading(true);
  //     const result = await axios.post(
  //       `${process.env.NEXT_PUBLIC_URL}/icm/ShowData`,
  //       { Loc_Code: user?.branch },
  //       { headers: { compcode: user?.Comp_Code,name:user?.name} }
  //     );

  //     if (
  //       result.data.success === false &&
  //       result.data.message === "No data found for the given location."
  //     ) {
  //       setIsLoading(false);
  //       return;
  //     }
  //     const resultData = result.data.Result;
  //     setGpPrefix(resultData[0].GP_Prefix)
  //     setIsSaveDisabled(true);
  //     setIsUpdateDisabled(false);

  //     // Fetch Payable Account values
  //     const itemValues = [
  //       ...new Set(
  //         resultData
  //           .map((item) => item.Payable_Ac)
  //           .filter((value) => value !== null)
  //       ),
  //     ];

  //     const fetchedItems = await masterdataItemsselected(itemValues);
  //     const labels = fetchedItems.reduce((acc, item) => {
  //       acc[item.value] = item;
  //       return acc;
  //     }, {});

  //     const newSelectedItems = resultData?.map(
  //       (item) => labels[item.Payable_Ac]?.value || null
  //     );
  //     setselectedItem(newSelectedItems);

  //     const voucherCodePromises = resultData
  //       ?.map((item, index) => item.Voucher_Type !== -1 && item.Voucher_Type !== null ? MasterDataSearch(item.Voucher_Type, index) : null)
  //       .filter(Boolean);

  //     const resolvedVoucherCodes = await Promise.all(voucherCodePromises);

  //     setVoucherCodes((prev) => {
  //       const updatedVoucherCodes = [...prev];
  //       resolvedVoucherCodes.forEach((voucherCode, idx) => {
  //         if (!updatedVoucherCodes[idx]) {
  //           // Initialize the row if it doesn't exist
  //           updatedVoucherCodes[idx] = null;
  //         }
  //         // Update the row with the voucherCode
  //         updatedVoucherCodes[idx] = voucherCode;
  //       });
  //       return updatedVoucherCodes;
  //     });

  //     setTimeout(() => {
  //       setFormData((prevFormData) => {
  //         const updatedFormData = [...prevFormData];
  //         resultData.forEach((item) => {
  //           const index = item.Seq_No - 1; // Calculate the correct index
  //           if (!updatedFormData[index]) {
  //             // Initialize the row if it doesn't exist
  //             updatedFormData[index] = {
  //               Payable_Ac: null,
  //               Voucher_Type: null,
  //               Voucher_Code: null,
  //               Loc_Code: null,
  //             };
  //           }
  //           // Update the row with the data from resultData
  //           updatedFormData[index] = {
  //             ...updatedFormData[index], // Preserve existing data (if any)
  //             Payable_Ac: item.Payable_Ac,
  //             Voucher_Type: item.Voucher_Type,
  //             Voucher_Code: item.Voucher_Code,
  //             Loc_Code: item.Loc_Code,
  //           };
  //         });
  //         return updatedFormData;
  //       });
  //     }, 100);
  //     setIsLoading(false);

  //   } catch (error) {
  //     console.error("Error fetching sequence number:", error);
  //   }
  // };

  const ShowData = async () => {
    try {
      setIsLoading(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/ShowData`,
        { Loc_Code: user?.branch },
        { headers: { compcode: user?.Comp_Code,name:user?.name} }
      );

      if (result.data.success === false) {
        setIsLoading(false);
        return;
      }

      const resultData = result.data.Result;
      console.log(resultData)
      setGpPrefix(resultData[0]?.GP_Prefix || null);
      setIsSaveDisabled(true);
      setIsUpdateDisabled(false);

      const fetchedItems = await masterdataItemsselected(
        [...new Set(resultData.map((item) => item.Payable_Ac).filter(Boolean))]
      );

      const labels = fetchedItems.reduce((acc, item) => {
        acc[item.value] = item;
        return acc;
      }, {});

      const newSelectedItems = resultData.map(
        (item) => labels[item.Payable_Ac]?.value || null
      );
      setselectedItem(newSelectedItems);

      const resolvedVoucherCodes = await Promise.all(
        resultData.map((item) =>
          item.Voucher_Type ? MasterDataSearch(item.Voucher_Type) : Promise.resolve(null)
        )
      );

      setVoucherCodes(resolvedVoucherCodes);

      setFormData((prevFormData) => {
        const updatedFormData = [...prevFormData];
        resultData.forEach((item) => {
          const index = item.Seq_No - 1;
          if (!updatedFormData[index]) {
            updatedFormData[index] = {};
          }
          updatedFormData[index] = {
            Payable_Ac: item.Payable_Ac,
            Voucher_Type: item.Voucher_Type,
            Voucher_Code: item.Voucher_Code,
            Loc_Code: item.Loc_Code,
          };
        });
        return updatedFormData;
      });

      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching sequence number:", error);
      setIsLoading(false);
    }
  };

  const ViewAllData = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/ViewAllData`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setPayable(result.data.Result);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    ShowData();
  }, []);

  const savedata = async () => {
    if (isFormDataEmpty()) {
      Swal.fire({
        icon: "warning",
        title: "No Data to Save",
        text: "Please fill out the form before submitting.",
      });
      return;
    }

    // Set Seq_No as index + 1
    const updatedFormData = formData.map((item, index) => ({
      ...item,
      Seq_No: (index + 1).toString(), // Set Seq_No as index + 1
    }));
    setIsLoading(true);

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/savedata`,
        {
          formData: updatedFormData, // Use updated formData
          gpPrefix,
          Location: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setIsLoading(false);

      ShowData();
      Swal.fire({
        icon: "success",
        title: `Data Saved Successfully`,
        text: " ...",
      });
      setIsSaveDisabled(true);
      setIsUpdateDisabled(false);
    } catch (err) {
      toast({
        title: `${err.response?.data.message}`,
        variant: "destructive",
      });
      console.log(err);
    }
  };

  const updatedata = async () => {
    try {
      // Update formData to set Seq_No as index + 1
      const updatedFormData = formData.map((item, index) => ({
        ...item,
        Seq_No: (index + 1).toString(), // Set Seq_No to index + 1
      }));
      setIsLoading(true);

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/updatedata`,
        {
          formData: updatedFormData, // Send updated formData
          gpPrefix,
          Location: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setIsLoading(false);
      ShowData();

      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Your request is submitted successfully.",
      });
    } catch (error) {
      setIsLoading(false);
      toast({
        title: `${error.response?.data.message}`,
        variant: "destructive",
      });
      console.error("Error occurred while making the request:", error);
    }
  };

  useEffect(() => {
    if (isFormDataEmpty()) {
      setIsSaveDisabled(false);
      setIsUpdateDisabled(true);
    }
  }, [formData]);

  return (
    <div>
      <div className="rounded-t bg-white dark:bg-dark">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="px-1 py-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
            ICM Payable Ledger Mapper
          </div>
          <div className="mt-1">
            <EButton
              className="mr-1 mb-1"
              variant={"save"}
              onClick={savedata}
              disabled={isSaveDisabled}
            >
              Save
            </EButton>
            <EButton
              className="mr-1 mb-1"
              variant={"update"}
              onClick={updatedata}
              disabled={isUpdateDisabled}
            >
              Update
            </EButton>
            <EButton
              className="mr-1 mb-1"
              variant={"print"}
              onClick={() => console.log(formData, "lalalalala")}
            >
              Exit
            </EButton>
          </div>
        </div>
      </div>

      <div className="rounded-t bg-white dark:bg-dark mt-2">
        {/* Header Row */}
        <div className="grid grid-cols-12 bg-white dark:bg-dark rounded-t">
          <div className="px-2 py-1 font-semibold text-sm lg:text-base col-span-1">
            SRNo.
          </div>
          <div className="px-2 py-1 font-semibold text-sm lg:text-base col-span-3">
            Particular
          </div>
          <div className="px-2 py-1 font-semibold text-sm lg:text-base col-span-3">
            Payable A/C
          </div>
          <div className="px-2 py-1 font-semibold text-sm lg:text-base col-span-2">
            Voucher Name
          </div>
          <div className="px-2 py-1 font-semibold text-sm lg:text-base col-span-3">
            Voucher Type
          </div>
        </div>
      </div>

      {/* Scrollable Data Rows */}
      <div className="h-[600px] overflow-y-auto">
        {rows.map((row, index) => (
          <div
            key={index}
            className="grid grid-cols-12 border-b border-body-color"
          >
            <div className="px-2 py-1 flex items-center col-span-1">
              {row.srNo}
            </div>
            <div className="px-2 py-1 flex items-center col-span-3">
              {row.particular}
            </div>

            <div className="px-2 py-1 col-span-3">
              <InventorySelect1
                name={"Payable_Ac"}
                option={Payable}
                // widthdiv={72}
                handleInputChange={handleInputChange}
                initialValue={formData[index]?.Payable_Ac}
                fetchOptions={masterdataItems}
                index={index}
                selectedItem={selectedItem[index]}
              />
            </div>

            <div className="px-2 py-1 col-span-2">
              <Iselect
                name={`Voucher_Type`}
                handleInputChange={handleInputChange}
                option={VoucherName}
                index={index}
                initialValue={formData[index]?.Voucher_Type}
                className="w-[150px]"
              />
            </div>
            <div className="px-2 py-1 col-span-3 flex items-center">
              <Iselect
                name="Voucher_Code"
                handleInputChange={(name, value) =>
                  handleInputChange(name, value, index)
                }
                option={voucherCodes[index] || []}
                index={index}
                initialValue={formData[index]?.Voucher_Code?.toString()}
                className="w-[150px]"
              />
              {/* Checkbox after Voucher Type */}
              {index === 2 && (
                <div className="flex items-center ml-2 whitespace-nowrap text-ellipsis">
                  <Acheckbox
                    name={`Voucher_Checkbox1`}
                    label="Bank Ref."
                    // value={formData.Voucher_Checkbox1}
                    handleInputChange={handleinput}
                  />
                </div>
              )}
              {index === 3 && (
                <div className="flex items-center ml-2 whitespace-nowrap text-ellipsis">
                  <Acheckbox
                    name={`Voucher_Checkbox2`}
                    label="Bank Ref."
                    // value={formData.Voucher_Checkbox2}
                    handleInputChange={handleinput}
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="w-[600px] mt-4">
        <Einput
          type="text"
          title="ICM GatePass Prefix"
          name="GP_Prefix"
          value={gpPrefix}
          handleInputChange={(name, value) => setGpPrefix(value)}
        />
      </div>
       {/* <div className="w-[600px] py-3">
        <Acheckbox
          name={"Parking_Dev_Fees"}
          label={"Print Vehicle Parking Development Fees"}
          value={formData.Parking_Dev_Fees}
          handleInputChange={handleinput}
        />
      </div> */}
      <HashloaderComponent isLoading={isLoading} />

    </div>
  );
};

export default ICMMapper;
