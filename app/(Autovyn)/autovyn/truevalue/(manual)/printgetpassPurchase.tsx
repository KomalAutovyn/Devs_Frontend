"use client";
import MarutiLogoSVG from "@/components/atoms/MarutiLogoSVG";

const Printgetpasspurchase = ({
  data1,
  data2,
  data3,
  companyLogo,
  Marutilogo,
}) => {
  //    console.log(GetPassFlage,"GetPassFlage")

  const currentDate = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  return (
    <>
      <div>
        <div className="grid grid-cols-12   ml-8 mr-8 mt-6">
          <div className="col-span-2  flex justify-center">
            {" "}
            <img
              src={companyLogo || "/logo.png"}
              alt="Company Logo"
              className="h-20"
              onError={(e) => (e.target.style.display = "none")}
            />
          </div>
          <div className="col-span-7 ml-4 ">
            <p className=" ml-28 uppercase text-base font-bold">
              {data1.Comp_Name}
            </p>
            <p className=" ml-28 uppercase text-xs font-bold mt-1">
              {data1.Godw_Add1}
            </p>
            <p className=" ml-28 uppercase text-xs font-bold -mt-1">
              {data1.Godw_Add2}
            </p>
            <p className=" ml-28 uppercase text-xs font-bold -mt-1">
              {data1.Godw_Add3}
            </p>
          </div>

          <div className="col-span-2  flex justify-center">
            {" "}
            <img
              src={Marutilogo || "/maruti.png"}
              alt="Company Logo"
              className="h-[50px] w-[400px]"
              onError={(e) => (e.target.style.display = "none")}
            />
          </div>
        </div>
        <hr className="ml-8 mr-8  mt-5 "></hr>
        <div className="grid grid-cols-12 mt-1 -mb-[6px] ml-28  ">
          <div className="col-span-4   text-xs font-bold mt-2 ">
            GST : {data1.GST_No}
          </div>
          <div className="col-span-4 -ml-10   text-xs font-bold mt-2 ">
            CIN NO. : {data1.Right_head2}
          </div>
          <div className="col-span-4 -ml-8  text-xs font-bold mt-2 ">
            PAN NO. : {data1.PAN_No}
          </div>
          <div className="col-span-12 "></div>
        </div>
        <hr className="  ml-8 mr-8 mt-2"></hr>
        <div className="text-center text-sm font-bold">
          GATE PASS FOR TRUE VALUE
        </div>

        <div className="grid grid-cols-12  border ml-8 mr-8 ">
          <div className="col-span-6 p-2">
            <p className=" text-[10px] font-bold uppercase ">
              CUSTOMER NAME : {data2.Customer}
            </p>
            <p className=" text-[10px] font-bold uppercase">
              ADDRESS : {data2?.SALE_CUST_ADD}{" "}
            </p>
            <p className=" text-[10px] font-bold uppercase">
              Vehicle Model : {data2.MODEL_VARIANT}
            </p>
            <p className=" text-[10px] font-bold uppercase">
              Regn. NO. : {data2.VEHREGNO}
            </p>
          </div>
          <div className="col-span-6 p-2 border-l ">
            <div className=" grid grid-cols-12  uppercase">
              <div className="col-span-8 text-[10px] font-bold ">
                Gatepass No. : {data2.GPSeq}
              </div>
              <div className="col-span-4 text-[10px]  font-bold">
                date: {currentDate}
              </div>
            </div>
            <div className="grid grid-cols-12   uppercase">
              <div className="col-span-8 text-[10px] font-bold   ">
                Invoice No : {data2.TV_PUR_INV}
              </div>
              {/* <div className=" col-span-4 text-[10px] font-bold ">date: 10-jun-2024</div> */}
            </div>
            <p className=" text-[10px] font-bold uppercase">
              Chassis No. : {data2.CHAS_NO}
            </p>
            <p className=" text-[10px] font-bold uppercase">
              {" "}
              Engine No. : {data2.ENGINE_NO}
            </p>
          </div>
          <div className="col-span-12 "> </div>
        </div>

        <div className="grid grid-cols-12 ">
          <div className="col-span-12">
            <div className=" text-left text-xs font-bold ml-24  mt-24">
              Customer Signature
            </div>
            <div className=" text-right text-xs font-bold mr-24  -mt-4">
              Authorised Signatory
            </div>
            <hr className="ml-8 mr-8 mt-2 "></hr>
          </div>
        </div>
      </div>
    </>
  );
};

export default Printgetpasspurchase;
