"use client";
import DataTable from "@/components/Templates/reactTable";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import { useFormData } from "../Context/FormDataContext";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function page() {
  const [tabledata, setTabledata] = useState([]);
  const { formData, setFormData } = useFormData();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [rowata, setRowdata] = useState({
    color_name: "",
  });
  const columns = [
    { Header: "Quotation No.", accessor: "Enq_id" },
    { Header: "Quotation Date", accessor: "quotation_date" },
    { Header: "Party Name", accessor: "party_name" },
    { Header: "Address", accessor: "address" },
    { Header: "WhatsApp No.", accessor: "whatsApp_no" },
    { Header: "Email", accessor: "email" },
    { Header: "Model Name", accessor: "Model_Name" },
    { Header: "Variant", accessor: "variant_name" },
    {
      Header: "Total Price",
      accessor: "total_price",
      align: "right",
      Cell: ({ value }) => (value ? value.toFixed(2) : "0.00"),
    },
  ];

  function getCurrentDate(monthsBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = today.getDate();
    if (month < 10) {
      month = "0" + month;
    }
    if (day < 10) {
      day = "0" + day;
    }
    return `${year}-${month}-${day}`;
  }

  const [isLoading, setIsLoading] = useState(false);
  const [tableCount, setTableCount] = useState(0);
  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
  });

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    showapi();
  }, []);
  const user = useCurrentUser();

  const showapi = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/getInsertedData`,
        {
          loc_code: user?.branch,
          dateFrom: dates?.DATE_FROM,
          dateTo: dates?.DATE_TO,
           Login_Empcode: user?.EMPCODE
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      console.log(result, "rrrrrrr");
      setTabledata(result.data.Result[0]);
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const router = useRouter();

  const handleBack = () => {
    history.back();
  };

  const extractDatePart = (dateTime) => {
    if (dateTime === "1900-01-01T00:00:00.000Z") {
      return "";
    }
    const date = new Date(dateTime);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const onRowDoubleClick = async (row: any) => {
    console.log(row, "row");
    setIsDialogOpen(true);
    setRowdata(row);
  };
  useEffect(() => {
    setFormData((prevData) => ({
      ...prevData,
      enq_id: "",
    }));
  }, []);

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                <div className="ml-2">Quotation Report</div>
              </div>
              <div className="mt-2 sm:mt-0">
                <Button variant="print" onClick={handleBack}>
                  back
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">
          <div className="md:col-span-4 lg:col-span-2 col-span-12">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-4 lg:col-span-2 col-span-12">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="md:col-span-2 lg:col-span-2 col-span-2 lg:mt-5 md:mt-5 mt-2">
            <Button
              variant={"save"}
              className="mt-1"
              color="primary"
              onClick={showapi}
            >
              show
            </Button>
          </div>
          <div className="col-span-12 lg:col-span-6 md:col-span-6 sm:col-span-6 font-bold px-4"></div>
          <div className="col-span-12 lg:col-span-2 md:col-span-6 sm:col-span-6 font-bold px-4 mt-7">
            Total Rows :- {tableCount}
          </div>

          <div className="col-span-12 -mt-10">
            <DataTable
              columns={columns}
              data={tabledata}
              onRowDoubleClick={onRowDoubleClick}
              filterPosition="FilterData"
              numericFilterColumns={[]}
              onRowCountChange={setTableCount}
            />
          </div>
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-full dark:bg-primaryop bg-off  max-w-screen-md xs:h-auto  overflow-y-scroll">
          <DialogHeader>
            <DialogTitle className="mt-2 ml-3 flex ">
              {" "}
              <DialogTitle>Quotation Details</DialogTitle>
            </DialogTitle>
            <hr className="bg-body-color mx-2" />
            <DialogDescription>
              <div
                style={{ maxHeight: "500px", overflowY: "scroll" }}
                className="grid grid-cols-12  gap-2 p-4"
              >
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Quotation No : {rowata?.tran_id}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Quotation Date : {extractDatePart(rowata?.quotation_date)}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Enquiry No : {rowata.enquiry_no}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Enquiry Date : {extractDatePart(rowata.date)}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Customer Name : {rowata?.party_name}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Customer Address : {rowata.address}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Mobile No. : {rowata?.whatsApp_no}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Email : {rowata.email}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Model : {rowata?.Model_Name}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Model variant : {rowata?.variant_name}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Color : {rowata?.color_name}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Dse : {rowata?.dse}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  TL : {rowata?.tl_name}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Created By : {rowata?.create_by}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  rate : {rowata?.rate?.toFixed(2)}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Consumer Offer :{" "}
                  {rowata?.consumer_offer?.toFixed(2) || "0.00"}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Corporate Offer :{" "}
                  {rowata?.corporate_offer?.toFixed(2) || "0.00"}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Exchange Offer :{" "}
                  {rowata?.exchange_offer?.toFixed(2) || "0.00"}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Additional Offer :{" "}
                  {rowata?.additional_offer?.toFixed(2) || "0.00"}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Insurance Amount :{" "}
                  {rowata?.insurance_amount?.toFixed(2) || "0.00"}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  RTO Amount : {rowata?.rto_amount?.toFixed(2) || "0.00"}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  MGA : {rowata?.mga?.toFixed(2) || "0.00"}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Fastag : {rowata?.fastag?.toFixed(2) || "0.00"}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  CCP : {rowata?.ccp?.toFixed(2) || "0.00"}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  EW : {rowata?.ew?.toFixed(2) || "0.00"}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Auto Card : {rowata?.Auto_card?.toFixed(2) || "0.00"}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Other Charges : {rowata?.other_charges?.toFixed(2) || "0.00"}
                </div>
                <div className="font-semibold uppercase lg:col-span-6 md:col-span-6 col-span-12">
                  Total Price : {rowata?.total_price?.toFixed(2) || "0.00"}
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}
