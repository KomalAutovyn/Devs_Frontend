"use client";

import MarutiLogoSVG from "@/components/atoms/MarutiLogoSVG";

const PrintPagePurchase = ({
  data1,
  data2,
  data3,
  PurchaseDms,
  PurAmtInWords,
  companyLogo,
  Marutilogo,
}) => {
  return (
    <div className="">
      <div className="grid grid-cols-12   ml-8 mr-8 mt-6">
        <div className="col-span-2  flex justify-center">
          {" "}
          <img
            src={companyLogo}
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
          <p className=" ml-28 uppercase text-xs font-bold -mt-1">
            {data1?.Godw_Name}
          </p>
        </div>

        <div className="col-span-2  flex justify-center">
          {" "}
          <img
            src={Marutilogo}
            alt="Company Logo"
            className="h-[50px] w-[400px]"
            onError={(e) => (e.target.style.display = "none")}
          />
        </div>
      </div>
      <div className="grid grid-cols-12 mt-5 justify-between ml-8 mr-8">
        <div className="col-span-3 flex align-text-bottom justify-center">
          <p className="flex  uppercase text-xs ">cin:{data1?.Right_head2}</p>
        </div>
        <div className="col-span-6 ">
          <p className="flex justify-center uppercase text-xs -mt-1">{}</p>
        </div>
        <div className="col-span-3  justify-center">
          <p className="flex justify-center uppercase  text-xs -mt-1">
            {" "}
            pan:-{data1.PAN_No}
          </p>
          <p className="flex justify-center uppercase text-xs  -mt-1 ml-2">
            gstin:-{data1?.GST_No}
          </p>
        </div>
      </div>

      <div className="uppercase text-center mt-2 text-base font-bold">
        PURCHASE/EXPENSE VOUCHER
      </div>
      <div className="ml-8 mr-8 border mx-auto mt-3 ">
        <table className="table-auto  w-full">
          <thead>
            <tr>
              <th className=" border-r ">
                <div className="flex  text-[10px] ml-2 -mt-6 w-full text-nowrap">
                  Party's Name & Billing Address
                </div>
              </th>
              <th className=" ">
                <div className="flex text-[10px] ml-2  w-full -mt-6 text-nowrap">
                  Consignee
                </div>{" "}
              </th>
              <th className="border-s">
                <div className="flex justify-between">
                  <div className="text-left px-4 text-nowrap text-[10px]  ">
                    Bill No
                  </div>
                  <div className="text-left px-4 text-nowrap text-[10px] ">
                    Date
                  </div>
                </div>
                <div className="">
                  <hr className="border-dotted" />
                  <div className="flex justify-between text-[10px] ml-4 mr-4">
                    <p>{PurchaseDms?.Bill_No}</p>
                    <p>{PurchaseDms?.Bill_Date} </p>
                  </div>
                </div>
                <p className="flex justify-start text-[10px] px-4">Ref.No.: </p>
                <hr></hr>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border-r relative  text-left px-2">
                <p className="-mt-12 text-[10px] max-w-72   break-words">
                  {PurchaseDms?.Ledger_Name}
                </p>
                {/* <p className=" text-[10px]">{PurchaseDms?.Ledger_Name}asdasdasjdfajsdfasdfasjdfasjdafddasda</p> */}
                <p className="  text-[10px]">Phone No. :123456722</p>
                <p className="font-semibold absolute  text-[9px] bottom-1 ">
                  Place of Supply:{PurchaseDms?.State_Code}{" "}
                </p>
              </td>
              <td className="border-r relative text-left px-2">
                <p className="-mt-12 text-[10px]">{PurchaseDms?.Ledger_Name}</p>
                <p className="  text-[10px]">Phone No. :123456778</p>
                <p className="font-semibold  text-[9px] absolute bottom-1 ">
                  Place of Supply:{PurchaseDms?.State_Code}
                </p>
              </td>

              <td className="">
                <div>
                  <p className="font-bold text-[9px] px-4">
                    {" "}
                    GSTIN :{PurchaseDms?.GST}
                  </p>
                </div>
                <div>
                  <p className="font-bold text-[9px] px-4">
                    PAN No:{PurchaseDms?.PAN_NO}
                  </p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="ml-8 mr-8  mt-1 ">
        <table className="table-auto  w-full ">
          <thead className="border">
            <tr>
              <td className="border">
                <div className="text-left text-[10px] w-2 text font-semibold px-1">
                  SrNo
                </div>
              </td>
              <td className="border">
                <div className="text-left text-[10px] text font-semibold px-1">
                  Item Code / Description
                </div>
              </td>
              <td className="border">
                <div className="text-left text-[10px] text font-semibold px-1">
                  HSN/SAC
                </div>
              </td>
              <td className="border">
                <div className="text-left text-[10px] text font-semibold px-1">
                  QTY
                </div>
              </td>
              <td className="border">
                <div className="text-left text-[10px] w-4 text font-semibold px-1">
                  Rate
                </div>
              </td>
              <td className="border">
                <div className="text-left text-[10px] font-semibold px-1">
                  Discount Amt
                </div>
              </td>
              <td className="border">
                <div className="text-left text-[10px] font-semibold px-1">
                  Amount
                </div>
              </td>
            </tr>
          </thead>
          <tbody className="border">
            <tr>
              <td className="border">
                <div className="text-left -mt-10   text-[9px] px-1 w-2">1</div>
              </td>
              <td className="border">
                <div className="text-left text-nowrap text-[9px] px-1">
                  {" "}
                  TRUE VALUE CAR |
                </div>
                <div className="text-left text-nowrap text-[9px] ml-4 px-1">
                  Regn No : {data2?.VEHREGNO}
                </div>
                <div className="text-left text-nowrap text-[9px] ml-4 px-1">
                  Chassis No : {PurchaseDms?.Chassis}
                </div>
                <div className="text-left text-nowrap text-[9px] ml-4 px-1">
                  Engn No : {PurchaseDms?.Engine}
                </div>
                <div className="text-left text-nowrap text-[9px] ml-4 px-1">
                  Model : {data2?.MODEL_VARIANT}
                </div>
                <div className="text-left text-nowrap text-[9px] ml-4 px-1">
                  Manufacturing Year : {data2?.REG_YEAR}{" "}
                </div>
              </td>
              <td className="border">
                <div className="text-left text-[9px] -mt-10 px-1">
                  {PurchaseDms?.HSN}
                </div>
              </td>
              <td className="border">
                <div className="text-left text-[9px] -mt-10 px-1">
                  {PurchaseDms?.Sup_Qty}
                </div>
              </td>
              <td className="border">
                <div className="text-right  text-[9px] -mt-10 px-1">
                  {data2?.PURCHASE_COST?.toFixed(2)}
                </div>
              </td>
              <td className="border">
                <div className="text-right text-[9px] -mt-10 px-1">0.00</div>
              </td>
              <td className="border">
                <div className="text-right text-[9px] -mt-10 px-1">
                  {data2?.PURCHASE_COST?.toFixed(2)}
                </div>
              </td>
            </tr>
          </tbody>
          <tbody>
            <tr>
              <td className="">
                <div className="text-left text-[9px] px-4 w-6"></div>
              </td>
              <td className="">
                <div className="text-left text-[9px] px-4"></div>
              </td>
              <td className="">
                <div className="text-left text-[9px] uppercase ">TOTAL</div>
              </td>
              <td className="">
                <div className="text-left text-[9px] px-4">
                  {PurchaseDms?.Sup_Qty}
                </div>
              </td>
              <td className="">
                <div className="text-right text-[9px] px-4">
                  {data2?.PURCHASE_COST?.toFixed(2)}
                </div>
              </td>
              <td className="">
                <div className="text-right text-[9px] px-4"> 0.00</div>
              </td>
              <td className="">
                <div className="text-right text-[9px] px-4">
                  {data2?.PURCHASE_COST?.toFixed(2)}
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <hr className="ml-8 mr-8" />
      <div className="grid grid-cols-12 ml-8 mb-2 mr-8">
        <div className="col-span-7 font-bold text-[10px]">
          {/* Reverse Charge Applicable (Y/N) : N */}
        </div>
        <div className="col-span-5 flex   text-[10px] justify-between  ml-2">
          <p className="">Item Total</p>
          <p className="mr-4">0.00</p>
        </div>
      </div>
      <hr className="ml-8 mr-8" />
      <div className="grid grid-cols-12 mt-1 mb-1 ml-8 mr-8">
        <div className="col-span-7 text-[10px]">{PurAmtInWords} only</div>
        <div className="col-span-5 flex font-bold  text-[10px] justify-between  ml-2">
          <p className="">TOTAL AMOUNT</p>
          <p className="mr-4">{data2?.PURCHASE_COST?.toFixed(2)}</p>
        </div>
      </div>
      <hr className="ml-8 mr-8" />
      <div className=" mt-2 text-[10px] ml-8">
        <p>Narration :-{PurchaseDms?.Narration}</p>
      </div>
      <hr className="ml-8 mr-8 bottom-2"></hr>
      <div className="ml-8 mt-1 text-[10px] font-bold flex justify-between">
        <p>Terms & Conditions</p>
        <p className=" mr-8 mt-1 text-[10px] font-bold">
          For {data1.Comp_Name}
        </p>
      </div>
      <div className="grid grid-cols-12 mt-3">
        <div className="col-span-4 p-2">
          <p className="ml-14 text-[10px] mt-10">Customer Signature</p>
        </div>
        <div className="col-span-4 mt-8">
          <div>
            {/* <div className="justify-center text-xs   mr-auto w-[18%]">  {user?.name}</div> */}
            <div>
              <p className="flex text-[10px] -mb-8 justify-center">
                {data2?.Created_by}
              </p>
            </div>
            <hr className="justify-center  mt-8 ml-auto mr-auto w-[18%] "></hr>
          </div>
          <div>
            <p className="flex text-[10px] justify-center">Prepared By</p>
          </div>
        </div>
        <div className="col-span-4 flex text-[10px] justify-end mr-14 mt-10 p-2">
          Authorised Signatory
        </div>
      </div>
      <hr className="border-dotted ml-8 mr-8 mt-3" />
    </div>
  );
};

export default PrintPagePurchase;
