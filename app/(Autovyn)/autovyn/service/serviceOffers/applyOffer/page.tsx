"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import AButton from "@/components/atoms/Buttton";
import DataTable from "./OfferTable";
import DataTable1 from "./CustomerTable";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import Swal from "sweetalert2";
import { useToast } from "@/components/ui/use-toast";
import SelectSearch from "@/components/atoms/Select";
import { FaTools } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";

const columns1 = [
  { Header: "id", accessor: "UTD" },
  { Header: "Offer Name", accessor: "OfferName" },
  {
    Header: "Offer Description",
    accessor: "OfferLabel",
  },
  {
    Header: "Weightage(%)",
    accessor: "Weightage",
  },
];
const columns2 = [
  { Header: "Customer Name", accessor: "CUSTOMER_NAME" },
  { Header: "Reg. No.", accessor: "VEH_REG_NO" },
  { Header: "Model Name", accessor: "MODEL" },
  { Header: "VIN No.", accessor: "VIN_NO" },
  {
    Header: "Mobile",
    accessor: "MOBILE",
  },
  {
    Header: "E-Mail",
    accessor: "EMAIL",
  },
  {
    Header: "BATCH",
    accessor: "BATCH_NAME",
  },
];
const monthsArray = [
  { label: "Apr", value: 4 },
  { label: "May", value: 5 },
  { label: "Jun", value: 6 },
  { label: "Jul", value: 7 },
  { label: "Aug", value: 8 },
  { label: "Sep", value: 9 },
  { label: "Oct", value: 10 },
  { label: "Nov", value: 11 },
  { label: "Dec", value: 12 },
  { label: "Jan", value: 1 },
  { label: "Feb", value: 2 },
  { label: "Mar", value: 3 },
];
const Discountreport = ({ back }) => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<number>(1);

  const [isClicked, setIsClicked] = useState(false);
  const [check, setCheck] = useState(true);
  const [selectedrowdata, setsellectedrowdata] = useState([]);

  const [formData1, setFormData1] = useState({
    Month: "",
  });
  const [OffersData, setOffersData] = useState([]);
  const [CustomersData, setCustomersData] = useState([]);

  const data = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/ViewOfferCustomer`,
        {
          multi_loc: user?.branch,
          Month: formData1.Month,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data, "ssk");

      setOffersData(result.data.Offers);
      setCustomersData(result.data.Customers);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };

  const approver = async () => {
    const OfferData = selectedrowdata?.map((item) => item?.rowData);
    const CustUtd = CustomersData?.map((item) => item?.UTD);
    console.log(OfferData.length, "OfferData.length");
    if (CustUtd && CustUtd.length <= 0) {
      Swal.fire({
        icon: "warning",
        title: "Customers List Empty",
        text: "Please Import The Customer For Applying Offer...!",
      });
    } else if (OfferData && OfferData.length <= 0) {
      Swal.fire({
        icon: "warning",
        title: "Offer Not Selected",
        text: "Please Select the Offer or Create a New Offer For the Month...!",
      });
    } else {
      const confirmed = await Swal.fire({
        icon: "warning",
        title: `${selectedrowdata.length} Offers Are Selected To Apply`,
        text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
        confirmButtonText: "OK",
        cancelButtonText: "Cancel",
        showCancelButton: true,
      });
      if (confirmed.isConfirmed) {
        setIsClicked(true);
        try {
          await axios.post(
            `${process.env.NEXT_PUBLIC_URL}/Service/ApplyOffer`,
            {
              OfferData: OfferData,
              CustUtd: CustUtd,
              Created_by: user?.name,
              User_Code: user?.id,
            },
            {
              headers: {
                compcode: user?.Comp_Code,
                name: user?.name,
              },
            }
          );
          toast({
            title: "Checked Successfully",
            variant: "default",
          });
          setsellectedrowdata([]);
          setCheck(false);
          setIsClicked(true);
          await data();
        } catch (err) {
          setsellectedrowdata([]);
          setCheck(false);
        }
        setIsClicked(false);
      }
    }
  };
  const handleTabClick: MouseEventHandler<HTMLButtonElement> = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    // Extract the tab number from the dataset if available, otherwise default to  1
    const tabNumber = parseInt(event.currentTarget.dataset.tabNumber || "1");
    setActiveTab(tabNumber);
  };
  const handleInputChange = (name: any, value: any) => {
    setFormData1((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-3 py-0">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {" "}
              <div className="flex">
                <FaTools size={34} className="mt-1" title="Payroll" />
                <MediumTitle text=" Apply Offer" />
              </div>
              <div className="flex gap-2 ">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Back
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-3">
            <SelectSearch
              title="Month"
              options={monthsArray}
              name="Month"
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="md:col-span-2 mt-6">
            <Button onClick={data} variant={"update"}>
              show
            </Button>
          </div>
        </div>
        <div className="flex justify-start w-fit bg-white rounded-lg dark:bg-primary mt-2 px-1 py-0.5">
          <button
            className={`px-4 py-2 text-sm font-bold rounded uppercase ${
              activeTab === 1 ? "bg-primary  text-white" : "bg-off dark:bg-dark"
            }`}
            data-tab-number="1"
            onClick={handleTabClick}
          >
            Offers
          </button>
          <button
            className={`px-4 py-2 text-sm font-bold rounded uppercase ml-2 ${
              activeTab === 2
                ? "bg-primary   text-white"
                : "bg-off dark:bg-dark"
            }`}
            data-tab-number="2"
            onClick={handleTabClick}
          >
            Customers
          </button>
        </div>

        <div className="">
          {activeTab === 1 && (
            <DataTable
              status={1}
              columns={columns1}
              data={OffersData}
              selectValue="UTD"
              onRowDoubleClick={() => {
                console.log("okk");
              }}
              check={check}
              setsellectedrowdata={setsellectedrowdata}
              height="280px"
              texta="Apply Offer"
              handleapprove={approver}
            />
          )}
          {activeTab === 2 && (
            <DataTable1
              columns={columns2}
              data={CustomersData}
              height="200px"
            />
          )}
        </div>
      </div>
      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};
export default Discountreport;
