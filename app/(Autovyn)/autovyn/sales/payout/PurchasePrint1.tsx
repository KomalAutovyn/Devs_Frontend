
"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import Image from "next/image";

const Printpage = ({
  MstData,
  BranchData,
  BankDeta,
  Qr,
  MarutiLogo,
  compLogo ,
}) => {
  const user = useCurrentUser();
  function numberToWords(num) {
    if (isNaN(num)) {
      return 'Invalid amount';
    }
    const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
    const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

    function convertToWords(n) {
      if (n < 20) {
        return ones[n];
      }
      if (n < 100) {
        return tens[Math.floor(n / 10)] + (n % 10 > 0 ? '-' + ones[n % 10] : '');
      }
      if (n < 1000) {
        return ones[Math.floor(n / 100)] + ' hundred' + (n % 100 > 0 ? ' and ' + convertToWords(n % 100) : '');
      }
      return ''; // Return an empty string for unsupported values, not undefined
    }

    function convertIndianNumber(n) {
      let output = '';

      if (n >= 10000000) {
        output += convertToWords(Math.floor(n / 10000000)) + ' crore ';
        n = n % 10000000;
      }
      if (n >= 100000) {
        output += convertToWords(Math.floor(n / 100000)) + ' lakh ';
        n = n % 100000;
      }
      if (n >= 1000) {
        output += convertToWords(Math.floor(n / 1000)) + ' thousand ';
        n = n % 1000;
      }
      if (n >= 100) {
        output += convertToWords(Math.floor(n / 100)) + ' hundred ';
        n = n % 100;
      }
      if (n > 0) {
        output += 'and ' + convertToWords(n); // Add "and" before the final small number
      }

      return output.trim();
    }

    return num === 0 ? 'zero' : 'RUPEES ' + convertIndianNumber(num).toUpperCase() + ' ONLY';
  }


  return (
    <div>
        <div className="min-w-full justify-between flex items-center gap-x-4 px-8 font-custom">
        <div className="items-center justify-center ml-6 font-custom">
          <Image src={compLogo || "/logo.png"} alt="logo" height={100} width={100} />
        </div>
        <div className="capitalize text-[10px] px-4 items-start justify-start text-start mt-4 text-[#10027e] font-semibold text-ellipsis whitespace-nowrap font-custom">
          <span className="font-bold text-lg font-custom">{BranchData?.Comp_Name}</span>{" "}
          &nbsp;
          <br />
          (AUTHORISED DEALER : MARUTI SUZUKI INDIA LTD.)
          &nbsp;
          <br className="mt-0.5" />
          {BranchData?.Godw_Add1}
          <br />
          {BranchData?.Godw_Add2}
          <br />
          {BranchData?.Godw_Add3}
          <br />
        </div>
        <div>
          <Image src={MarutiLogo || "/maruti.png"} alt="logo" height={400} width={400} />
        </div>
      </div>

      <div className="lg:col-span-12 md:col-span-12 col-span-12 mt-1.5 font-custom">
        <hr className="  my-1 mx-8 font-custom" />
      </div>
      <div className="grid grid-cols-12 justify-between items-center  ml-8 mr-8 text-[#10027e] font-semibold ">
        <div className="col-span-1"></div>
        <div className="col-span-3 flex justify-center items-center text-center">
          <p className="flex  uppercase text-[9px] font-semibold font-custom">
            ● GST No.:-{BranchData.GST_No}
          </p>
        </div>
        <div className="col-span-3 flex justify-center items-center text-center">
          <p className="flex  uppercase text-[10px] font-semibold font-custom">
            ● CIN No.:-{BranchData.Right_Head2}
          </p>
        </div>
        <div className="col-span-3 flex justify-center items-center text-center">
          <p className="flex  uppercase text-[10px] font-semibold -mt-1 font-custom">
            ● PAN No.:-{BranchData.PAN_No}
          </p>
        </div>
      </div>
      <div className=" lg:col-span-12 md:col-span-12 col-span-12">
        <hr className=" my-1 mx-8" />
      </div>
      <div className="capitalize text-center  font-semibold text-xs font-custom">
        Original For Receipient / Duplicate For Transporter / Triplicate For Supplier
      </div>
      <div className=" text-center  font-bold text-base mt-2 font-custom">
        Tax / Vehicle Invoice
      </div>
      <div className="grid grid-cols-12 mt-4 mx-8">
        <div className="col-span-7">
          <div className="grid grid-cols-12 font-semibold text-xs capitalize ">
            <div className="col-span-3 items-end text-start whitespace-nowrap text-ellipsis font-custom">Customer Name</div>
            <div className="col-span-1">:</div>
            <div className="col-span-8 items-start text-start font-custom">{MstData.Ledger_Name}</div>
            <div className="col-span-3 items-end text-start font-custom">Customer Address</div>
            <div className="col-span-1">:</div>
            <div className="col-span-8 items-start text-start">{MstData.Param_Address}</div>
            <div className="col-span-12 items-start text-start">
              &nbsp;
            </div>
            <div className="col-span-3 items-end text-start font-custom">Pin Code</div>
            <div className="col-span-1">:</div>
            <div className="col-span-8 items-start text-start">{MstData.Pincode}</div>
            <div className="col-span-3 items-end text-start font-custom">State Code</div>
            <div className="col-span-1">:</div>
            <div className="col-span-8 items-start text-start">{MstData.Statecode}</div>
            <div className="col-span-3 items-end text-start font-custom">Place of Supply</div>
            <div className="col-span-1">:</div>
            <div className="col-span-8 items-start text-start">{MstData.Place_of_Supply}</div>
            <div className="col-span-3 items-end text-start font-custom">GSTIN</div>
            <div className="col-span-1">:</div>
            <div className="col-span-8 items-start text-start">{MstData.GST_No}</div>
            <div className="col-span-3 items-end text-start font-custom">Model Description</div>
            <div className="col-span-1">:</div>
            <div className="col-span-8 items-start text-start">{MstData.Modl_Desc}</div>
            <div className="col-span-3 items-end text-start font-custom">Model Code</div>
            <div className="col-span-1">:</div>
            <div className="col-span-8 items-start text-start">{MstData.MODEL_INV}</div>
            <div className="col-span-3 items-end text-start font-custom">HSN Code</div>
            <div className="col-span-1">:</div>
            <div className="col-span-8 items-start text-start">{MstData.HSN_No}</div>
            <div className="col-span-3 items-end text-start font-custom">Hypo/Finance By</div>
            <div className="col-span-1">:</div>
            <div className="col-span-8 items-start text-start font-custom">{MstData.Financier}</div>
          </div>
        </div>
        <div className="col-span-5">
          <div className="grid grid-cols-12 font-semibold text-xs capitalize whitespace-nowrap text-ellipsis">
            <div className="col-span-4 items-end text-start font-custom">Invoice No.</div>
            <div className="col-span-1">:</div>
            <div className="col-span-7 items-start text-start font-custom">{MstData.SALE_INV_PREFIX}{MstData.Invoice_No}</div>
            <div className="col-span-4 items-end text-start font-custom">Invoice Date</div>
            <div className="col-span-1">:</div>
            <div className="col-span-7 items-start text-start font-custom">
              {new Date(MstData.Invoice_Date).toLocaleDateString('en-GB', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
              })}
            </div>
            <div className="col-span-12 items-start text-start">
              &nbsp;
            </div>
            <div className="col-span-4 items-end text-start font-custom">Chassis No.</div>
            <div className="col-span-1">:</div>
            <div className="col-span-7 items-start text-start font-custom">{MstData.VIN_INV}</div>
            <div className="col-span-4 items-end text-start font-custom">Engine No.</div>
            <div className="col-span-1">:</div>
            <div className="col-span-7 items-start text-start font-custom">
              {`${MstData?.ENG_PreFix?.trim()}${MstData?.Engn?.trim()}`}
            </div>
            <div className="col-span-4 items-end text-start font-custom">Colour</div>
            <div className="col-span-1">:</div>
            <div className="col-span-7 items-start text-start font-custom">{MstData.COLOR_INV}</div>
            <div className="col-span-4 items-end text-start font-custom">Key No.</div>
            <div className="col-span-1">:</div>
            <div className="col-span-7 items-start text-start font-custom">{MstData.Key_No}</div>
            <div className="col-span-4 items-end text-start font-custom">Mobile No.</div>
            <div className="col-span-1">:</div>
            <div className="col-span-7 items-start text-start font-custom">{MstData.Mobile_no}</div>
            <div className="col-span-4 items-end text-start font-custom">PAN</div>
            <div className="col-span-1">:</div>
            <div className="col-span-7 items-start text-start font-custom">{MstData.PAN_NO}</div>
            <div className="col-span-4 items-end text-start font-custom">Aadhar No</div>
            <div className="col-span-1">:</div>
            <div className="col-span-7 items-start text-start font-custom">{MstData.Aadhar_no}</div>
            <div className="col-span-4 items-end text-start font-custom">RM Name</div>
            <div className="col-span-1">:</div>
            <div className="col-span-7 items-start text-start font-custom">{MstData.ERP_DSE_NAME}</div>
            <div className="col-span-4 items-end text-start font-custom">SRM Name</div>
            <div className="col-span-1">:</div>
            <div className="col-span-7 items-start text-start font-custom">{MstData.ERP_TL_NAME}</div>
          </div>
        </div>
      </div>

      <div className="ml-8 mr-8 mt-5">
        <table className="table-auto w-full">
          <thead className="border border-t border-b py-1 capitalize">
            <tr>
              <td className="border py-1">
                <div className="text-left text-[10px] w-40 font-semibold px-1 font-custom">
                  Particulars
                </div>
                <div className="">
                  &nbsp;
                </div>
              </td>
              <td className="border py-1">
                <div className="text-center text-[10px] font-semibold px-1 font-custom">
                  <div className="">
                    Value
                  </div>
                  <div className="">
                    &nbsp;
                  </div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-[10px] font-semibold px-1 font-custom">
                  <div className="">
                    IGST
                  </div>
                  <div className="">
                    ({MstData.IGST_Perc} %)
                  </div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-[10px] font-semibold px-1 font-custom">
                  <div className="">
                    CGST
                  </div>
                  <div className="">
                    ({MstData.CGST_Perc} %)
                  </div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-[10px]  font-semibold px-1 font-custom">
                  <div className="">
                    SGST
                  </div>
                  <div className="">
                    ({MstData.SGST_Perc} %)
                  </div>

                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-[10px] font-semibold px-1 font-custom">
                  <div className="">
                    Cess
                  </div>
                  <div className="">
                    ({MstData.Cess_Perc} %)
                  </div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-[10px] font-semibold px-1 font-custom">
                  <div className="">
                    Amount
                  </div>
                  <div className="capitalize">
                    ( In Rs.)
                  </div>

                </div>
              </td>
            </tr>
          </thead>
          <tbody className="border py-2">
            <tr className="text-ellipsis whitespace-nowrap py-2">
              <td className="border py-1">
                <div className="text-left text-[9px] px-1 w-40 font-custom">
                  <div className="">
                    Ex-Showroom Price Of One -
                  </div>
                  <div className="">
                    {MstData.Modl_Desc}
                  </div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-nowrap text-[9px] px-1 font-custom">
                  <div className="">
                    &nbsp;
                  </div>
                  <div className="">
                    {MstData.Assessable_Value}
                  </div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-[9px] px-1">
                  <div className="text-right text-nowrap text-[9px] px-1 font-custom">
                    <div className="">
                      &nbsp;
                    </div>
                    <div className="">
                      {MstData.IGST_Amt}
                    </div>
                  </div>
                </div>
              </td>

              <td className="border py-1">
                <div className="text-right text-[9px] px-1">
                  <div className="text-right text-nowrap text-[9px] px-1 font-custom">
                    <div className="">
                      &nbsp;
                    </div>
                    <div className="">
                      {MstData.CGST_Amt}
                    </div>
                  </div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-[9px] px-1">
                  <div className="text-right text-nowrap text-[9px] px-1 font-custom">
                    <div className="">
                      &nbsp;
                    </div>
                    <div className="">
                      {MstData.SGST_Amt}
                    </div>
                  </div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-[9px] px-1">
                  <div className="text-right text-nowrap text-[9px] px-1 font-custom">
                    <div className="">
                      &nbsp;
                    </div>
                    <div className="">
                      {MstData.Cess_Amt}
                    </div>
                  </div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-[9px] px-1">
                  <div className="text-right text-nowrap text-[9px] px-1 font-custom">
                    <div className="">
                      &nbsp;
                    </div>
                    <div className="">
                      {MstData.Net_Amt}
                    </div>
                  </div>
                </div>
              </td>
            </tr>
            <tr className="font-bold text-ellipsis whitespace-nowrap py-2 font-custom">
              <td className="border py-1">
                <div className="text-left text-[9px] px-1 w-40">
                  <div className="">
                    Net Amount Payable Including Taxes
                  </div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-nowrap text-[9px] px-1 font-custom">
                  <div className="">
                    {MstData.Assessable_Value}
                  </div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-[9px] px-1">
                  <div className="text-right text-nowrap text-[9px] px-1 font-custom">
                    <div className="">
                      {MstData.IGST_Amt}
                    </div>
                  </div>
                </div>
              </td>

              <td className="border py-1">
                <div className="text-right text-[9px] px-1">
                  <div className="text-right text-nowrap text-[9px] px-1 font-custom">
                    <div className="">
                      {MstData.CGST_Amt}
                    </div>
                  </div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-[9px] px-1">
                  <div className="text-right text-nowrap text-[9px] px-1 font-custom">
                    <div className="">
                      {MstData.SGST_Amt}
                    </div>
                  </div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-[9px] px-1">
                  <div className="text-right text-nowrap text-[9px] px-1 font-custom">
                    <div className="">
                      {MstData.Cess_Amt}
                    </div>
                  </div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-[9px] px-1">
                  <div className="text-right text-nowrap text-[9px] px-1 font-custom">
                    <div className="">
                      {MstData.Net_Amt}
                    </div>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        {(MstData.TCS_PERC > 0 && MstData.TCS_AMT > 0) && (
          <div className="w-full justify-between flex  font-bold text-[9px] px-1 mt-1 font-custom">
            <div className="">
              TCS @ {MstData.TCS_PERC} %
            </div>
            <div className="">
              {MstData.TCS_AMT.toFixed(2)}
            </div>
          </div>
        )}
        {(MstData.Net_Amt - Math.floor(MstData.Net_Amt)) > 0 &&
          <div className="w-full justify-between flex  font-bold text-[9px] px-1 mt-1 font-custom">
            <div className="">
              Round off Amount
            </div>
            <div className="">
              {
                (MstData.Net_Amt - Math.floor(MstData.Net_Amt)) < 0.5
                  ? (MstData.Net_Amt - Math.floor(MstData.Net_Amt)).toFixed(2)
                  : (1 - (MstData.Net_Amt - Math.floor(MstData.Net_Amt))).toFixed(2)
              }
            </div>
          </div>
        }
        <div className="w-full justify-start flex font-bold text-[12px] px-1 mt-2 font-custom">
          <div className="">
            In Words Rs.:-  &nbsp;  &nbsp;   &nbsp;
          </div>
          <div className="">
            {isNaN(Math.round(MstData.Net_Amt)) ? 'Invalid amount' : numberToWords(Math.round(MstData.Net_Amt))}
          </div>

        </div>
      </div>
      <hr className="ml-8 mr-8 px-2 mt-32 mb-1" />
      <div className="w-full  ml-8 mr-8 px-2  py-1">
        <div className="grid grid-cols-12">
          <div className="col-span-9">
            <div className="grid grid-cols-12 font-semibold text-[9px]">
              <div className="col-span-12 text-[9px] font-bold w-fit border-b my-1 mb-2 font-custom">
                Company Bank Details
              </div>
              <div className="col-span-3 font-custom">
                Account Name
              </div>
              <div className="col-span-1 font-custom">
                :
              </div>
              <div className="col-span-8 font-custom">
                {BankDeta.TRADE_NAME}
              </div>
              <div className="col-span-3 font-custom">
                Bank Name
              </div>
              <div className="col-span-1 font-custom">
                :
              </div>
              <div className="col-span-8 font-custom">
                {BankDeta.Bank_Name}
              </div>
              <div className="col-span-3 font-custom">
                Branch
              </div>
              <div className="col-span-1 font-custom">
                :
              </div>
              <div className="col-span-8 font-custom">
                {BankDeta.Bank_Branch}
              </div>
              <div className="col-span-3 font-custom">
                Account No.
              </div>
              <div className="col-span-1 font-custom">
                :
              </div>
              <div className="col-span-8 font-custom">
                {BankDeta.Bank_Ac}
              </div>
              <div className="col-span-3 font-custom">
                IFSC Code
              </div>
              <div className="col-span-1 font-custom">
                :
              </div>
              <div className="col-span-8 font-custom">
                {BankDeta.Bank_IFSC}
              </div>
            </div>
          </div>
          <div className="col-span-3 items-center justify-center text-center">
            {/* <img src={Qr} alt="QR Code" width={100} height={100} /> */}
            <Image src={Qr} alt="logo" width={100} height={100} />
          </div>
        </div>
      </div>
      <hr className="ml-8 mr-8 px-2 mt-1" />
      <div className="w-full  ml-8 mr-8 px-2 ">
        <div className="text-[9px] font-bold w-fit mt-3 font-custom">
          Terms & Conditions :-
        </div>
        <div className=" text-[8px] mt-1">
          <div className="w-full text-ellipsis font-custom">
            1) The sale of the Vehicle is governed by the Warranty as MSIL Term and Conditions .
          </div>
          <div className="w-full text-ellipsis font-custom">
            2)The Demand Draft/ Pay Order should be issued in favour of Seva Automotive Pvt.Ltd. Payable at {BranchData.city}.
          </div>
          <div className="w-full text-ellipsis font-custom">
            3) Force Majeurre clause will be applicable to all deliveries.
          </div>
          <div className="w-full text-ellipsis font-custom">
            4) All Price are Ex-Showroom at {BranchData.city}.
          </div>
          <div className="w-full text-ellipsis font-custom">
            5) All disputes will be Subject to {BranchData.city} Jurisdiction only.
          </div>
          <div className="w-full text-ellipsis font-custom">
            6) Issued Under Section 31 of Central Goods & Service Tax Act 2017 and Maharashtra State Goods & Service Tax Act 2017.
          </div>
        </div>
      </div>
      <hr className="mt-3 ml-8 mr-8 px-2 " />
      <div className="flex font-bold text-xs ml-8 mr-8 px-2  mt-3">
        <div className="w-full  mr-8">
          <div className="text-ellipsis whitespace-nowrap font-custom">
            Customer Name & Signature
          </div>
        </div>
        <div className="text-ellipsis whitespace-nowrap font-custom">
          For SEVA AUTOMOTIVE PVT. LTD.
        </div>
      </div>
      <div className="flex font-bold text-xs ml-8 mr-8 px-2 mt-14">
        <div className="w-full  mr-6">
          <div className="text-ellipsis whitespace-nowrap font-custom">
            ({MstData.Ledger_Name})
          </div>
        </div>
        <div className="text-ellipsis whitespace-nowrap font-custom">
          Authorised Signatory
        </div>
      </div>
      {/* <hr className="border mt-3 ml-8 mr-8 px-2 " />
      <div className="text-[#10027e] text-xs items-center text-center justify-center font-custom">
        | &nbsp; NAGPUR&nbsp;  | &nbsp; NASHIK&nbsp;  | &nbsp; NANDED &nbsp; | &nbsp; DHULE &nbsp; | &nbsp; WARDHA &nbsp; | &nbsp; NANDURBAR &nbsp; | &nbsp; YEOLA &nbsp; | &nbsp; HINGANGHAT &nbsp; |
      </div> */}
    </div >
  );
};
export default Printpage;
