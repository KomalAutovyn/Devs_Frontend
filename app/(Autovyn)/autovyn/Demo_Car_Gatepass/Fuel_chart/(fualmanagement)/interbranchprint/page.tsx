"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import DataTable from "@/components/Templates/reactTable";
import ImageA from "@/components/atoms/Image";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { Car } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { MdAccountCircle } from "react-icons/md";
import { useReactToPrint } from "react-to-print";

const columns = [
  { Header: "fuel slip No.", accessor: "TRAN_ID" },
  { Header: "Chassis No.", accessor: "CHAS_NO" },
  { Header: "Engine No.", accessor: "ENGINE_NO" },
  {
    Header: "creation date",
    accessor: "Created_At",
    Cell: ({ value }) => new Date(value).toLocaleDateString(),
  },
  { Header: "location from", accessor: "LOC_FROM1" },
  { Header: "location to", accessor: "LOC_TO1" },
  { Header: "model name", accessor: "ModelName" },
  { Header: "driver name ", accessor: "DRIVER_NAME" },
  { Header: "total km's", accessor: "DISTANCE_BET" },
  { Header: "requested quantity", accessor: "QUANTITY" },
];

const Interbranchfuelslipprint = () => {
  function getCurrentDate(dateString = "", monthsBack = 0) {
    const date = dateString ? new Date(dateString) : new Date();
    date.setMonth(date.getMonth() - monthsBack);
    const year = date.getFullYear();
    let month = date.getMonth() + 1;
    let day = date.getDate();
    if (month < 10) {
      month = "0" + month;
    }
    if (day < 10) {
      day = "0" + day;
    }
    return `${day}-${month}-${year}`;
  }
  const [currentTime, setCurrentTime] = useState();
  const [tabledata, setTabledata] = useState([]);
  const [company, setCompany] = useState({});
  const [democarfatch, setDemocarfatch] = useState({});
  const [image, setImage] = useState();
  const user = useCurrentUser();

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setCurrentTime(new Date());
  //   }, 1000);

  //   return () => clearInterval(interval);
  // }, []);

  useEffect(() => {
    tabledataapi();
  }, []);

  const tabledataapi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/DemoCarDataView`,
        {
          multi_loc: user?.branch,
          TRAN_TYPE: 3,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setTabledata(result.data.DemoCarData);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const ondoubleclicked = (row) => {
    printapi(row);
    setCurrentTime(new Date().toLocaleTimeString());
    tabledataapi();
  };

  const printapi = async (row) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/PrintDemoCar`,
        {
          UTD: row.UTD,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setCompany(result.data.company[0]);
      setDemocarfatch(result.data.DemoCarFetch[0]);
      setImage(result.data.image);
      tabledataapi();
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    if (
      democarfatch &&
      Object.keys(democarfatch).length > 0 &&
      company &&
      Object.keys(company).length > 0
    ) {
      handlePrint();
    }
  }, [democarfatch, company]);

  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const handleBack = () => {
    history.back();
  };

  return (
    <div className="dark:bg-primary dark:bg-opacity-10">
     <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
  
    <div className="flex items-center gap-2 px-1 font-semibold text-xs lg:text-xl text-pretty uppercase">
      <Car size={28} /> {/* Example icon for slip/receipt */}
      Inter Branch Fuel Slip Print
    </div>
    <div className="flex">
      <Button className="ml-1" variant="print" onClick={handleBack}>
        Back
      </Button>
    </div>
  </div>
</div>

      <div className="grid grid-cols-12 gap-2   shadow-signUp mt-3 dark:bg-primary dark:bg-opacity-10">
        <div className="col-span-12  pb-4 mb-4">
          <DataTable
            columns={columns}
            data={tabledata}
            onRowDoubleClick={ondoubleclicked}
            filterPosition="FilterData"
            numericFilterColumns={[]}
          />
        </div>
      </div>

      <div className="flex flex-col items-center justify-center min-h-screen p-4 hidden print:block">
        <div ref={componentRef}>
          <div className="grid grid-cols-1 sm:grid-cols-2 p-1 gap-3 mt-1">
            {[1, 2].map((value, index) => (
              <div key={index} className="relative w-full h-full border">
                <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                  <p className="text-[30px] font-bold text-gray-500 ml-6">
                    {company.Comp_Name}
                  </p>
                </div>
                <div className="uppercase flex justify-between p-1 text-[12px]">
                  {/* <p className="underline">satija's</p> */}
                  <p className="underline">{company?.Comp_Name}</p>
                  <p className="underline">
                    Credit memo{" "}
                    {value === 1 ? "Vendor's copy" : "Dealer's copy"}
                  </p>
                </div>
                {/* <div className="uppercase flex justify-center p-1 text-[12px] mt-1">
                  <h1 className="font-bold mt-3">{democarfatch?.FuelVendor}</h1>
                </div> */}
                <hr className="w-full" />
                <div className="justify-center mt-1 text-center">
                  <p>{company?.Godw_Add1}</p>
                  <p className="text-7xl underline font-serif">I</p>
                  {/* <p>{company?.Godw_Add3}</p> */}
                </div>
                <div className=" flex justify-between pl-1 text-[12px]">
                  <p>Inter - Branch Fuel Slip</p>
                </div>
                <div className=" flex justify-between pl-1 pr-1 text-[12px]">
                  <p>Fuel Slip Seq - {democarfatch.TRAN_ID}</p>
                  <p>Date: {getCurrentDate(democarfatch?.Created_At)}</p>
                </div>
                <hr className="w-full" />
                <div className="mt-1 flex justify-center text-center p-1">
                  <p>Please issue following Product & Charge in our account</p>
                </div>
                <div className="mt-1 flex justify-center text-center">
                  <p>{company?.Godw_Name}</p>
                </div>
                <hr className="w-full" />
                <div className="mt-2 p-1 text-[12px]">
                  <p className="w-52">Vehicle : {democarfatch?.ModelName}</p>
                  <p>Vendor: {democarfatch?.FuelVendor}</p>
                  <p>
                    {democarfatch?.TYPE_OF_FUEL} :{" "}
                    {democarfatch?.QUANTITY != "999"
                      ? democarfatch?.QUANTITY
                      : ""}{" "}
                    L
                  </p>
                  <div className="flex justify-end -mt-10">
                    <img
                      src={image}
                      alt={`Image ${index}`}
                      className="h-24 w-32 rounded-lg shadow-sm border-grey object-contain"
                    />
                  </div>
                </div>
                <div className="mt-1 flex justify-start text-center p-1">
                  <p>Remark: {democarfatch?.REMARK}</p>
                </div>
                <hr className="w-full" />
                <div className="flex justify-between mt-3 p-1 text-[12px] py-3">
                  <div>
                    <p>QCM Signature</p>
                  </div>
                  <div>
                    <p>SM/GM Signature</p>
                  </div>
                  <div>
                    <p>BM Signature</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Interbranchfuelslipprint;
