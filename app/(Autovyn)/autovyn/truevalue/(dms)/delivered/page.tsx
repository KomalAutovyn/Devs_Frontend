"use client";

import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useEffect, useState } from "react";
import { useFormData } from "../Context/FormDataContext";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { Dialog, DialogContent } from "@radix-ui/react-dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { HashLoader } from "react-spinners";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { FaBalanceScale } from "react-icons/fa";
const columns = [
  {
    Header: "delivery date",
    accessor: "DeliveryDate",
  },
  { Header: "model variant", accessor: "MODEL_VARIANT" },
  { Header: "Chassis No.", accessor: "CHAS_NO" },
  { Header: "Engine No.", accessor: "ENGINE_NO" },
  { Header: "Registration no.", accessor: "VEHREGNO" },
  { Header: "customer name", accessor: "CUSTOMERNAME" },
  {
    Header: "Purchase price ",
    accessor: "PURCHASE_COST",
    Cell: ({ value }) => parseFloat(value).toFixed(2),
    align: "right",
  },
  {
    Header: "sale price ",
    accessor: "TTL_CTC",
    Cell: ({ value }) => parseFloat(value).toFixed(2),
    align: "right",
  },
];
const Table4 = () => {
  const { formData, setFormData } = useFormData();
  const [tabledata, setTabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const user = useCurrentUser();

  const Delivereddata = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/DeliveredDMs`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
      setTabledata(result.data);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    Delivereddata();
  }, []);

  const onDoubleClick = async (row) => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/TvView`,
        {
          multi_loc: user?.branch,
          UTD: row.UTD,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      const updatedFormData = { ...result.data };
      updatedFormData.valueforsave = true;
      updatedFormData.valueforupdate = true;
      updatedFormData.printvalue = false;
      updatedFormData.clickedondelivered = true;
      (updatedFormData.clickedonthenondelivered = false),
        (updatedFormData.clickedonPurchase = false),
        (updatedFormData.clickedonSale = true),
        setFormData(updatedFormData);
      back();
      setIsLoading(false);
      // console.log(formData,"forma")
    } catch (error) {
      console.error("An error occurred:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const router = useRouter();

  const back = () => {
    router.replace("/autovyn/truevalue/dmsmain");
  };

  return (
    <div className="relative">
      <div className={`${isLoading ? "blur-[1px]" : ""}`}>
        <div className="relative">
          <div className="rounded-t bg-white dark:bg-dark   px-3 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaBalanceScale size={28} className="dark:text-white" />
                delivered tv cars
              </div>
              <div className="flex">
                <Button size={"default"} variant={"print"} onClick={()=>history.back()}>
                  back
                </Button>
              </div>
            </div>
          </div>
          <DataTable
            columns={columns}
            data={tabledata}
            onRowDoubleClick={onDoubleClick}
            filterPosition="FilterData"
            numericFilterColumns={[]}
          />
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Table4;
