"use client";
import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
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
    Header: "Save Date",
    accessor: "ICM_SAVE_NEWDATE",
  },
  { Header: "Model Variant", accessor: "MODEL_VARIANT" },
  { Header: "Chassis No.", accessor: "CHAS_NO" },
  { Header: "Engine No.", accessor: "ENGINE_NO" },
  { Header: "Registration No.", accessor: "VEHREGNO" },
  { Header: "Seller", accessor: "SELLER_NAME" },
  {
    Header: "Purchase ",
    accessor: "PURCHASE_COST",
    Cell: ({ value }) => parseFloat(value).toFixed(2),
    align: "right",
  },
];

const Table3 = () => {
  const user = useCurrentUser();
  const [tabledata, setTabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { formData, setFormData } = useFormData();

  const nonDelivereddata = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/nonDeliveredDms`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setTabledata(result.data.data);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    nonDelivereddata();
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

      const updatedFormData = {
        ...result.data,
        TvIcmMst: {
          ...result.data.TvIcmMst,
          LOC_CODE: user?.branch,
        },
        TvIcmDtl: {
          ...result.data.TvIcmDtl,
          PURCHASE_COST: result.data.TvIcmMst?.PURCHASE_COST,
        },
      };
      if (
        updatedFormData?.TvIcmMst?.TV_SALE_INV != null &&
        updatedFormData?.TvIcmMst?.SALE_CUST_CODE != null &&
        updatedFormData?.TvIcmDtl?.SALE_INV_AMT != null &&
        updatedFormData?.TvIcmMst?.SALE_DATE != null
      ) {
        updatedFormData.verify = true;
      }
      updatedFormData.valueforsave = true;
      updatedFormData.valueforupdate = false;
      updatedFormData.printvalue = true;
      updatedFormData.clickedonthenondelivered = true;
      updatedFormData.clickedondelivered = false;
      updatedFormData.clickedonPurchase = false;
      updatedFormData.clickedonSale = true;
      setFormData(updatedFormData);
      back();
      setIsLoading(false);
    } catch (error) {
      console.error("Error occurred:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const router = useRouter();

 

  return (
    <div className="relative">
      <div className={`${isLoading ? "blur-[1px]" : ""}`}>
        <div className="relative">
          <div className="rounded-t bg-white dark:bg-dark   px-3 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaBalanceScale size={28} className="dark:text-white" />
                non delivered tv cars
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

export default Table3;
