"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import Image from "next/image";

const Printpage2 = ({
  selectedrowdata11,
  selectedrowdata,
  BranchData,
  invoice,
  Qr,
  inv_no,
  companylogo,
  Marutilogo,
}) => {
  const user = useCurrentUser();
  function numberToWords(num) {
    if (isNaN(num)) {
      return "Invalid amount";
    }
    const ones = [
      "",
      "one",
      "two",
      "three",
      "four",
      "five",
      "six",
      "seven",
      "eight",
      "nine",
      "ten",
      "eleven",
      "twelve",
      "thirteen",
      "fourteen",
      "fifteen",
      "sixteen",
      "seventeen",
      "eighteen",
      "nineteen",
    ];
    const tens = [
      "",
      "",
      "twenty",
      "thirty",
      "forty",
      "fifty",
      "sixty",
      "seventy",
      "eighty",
      "ninety",
    ];

    function convertToWords(n) {
      if (n < 20) {
        return ones[n];
      }
      if (n < 100) {
        return (
          tens[Math.floor(n / 10)] + (n % 10 > 0 ? "-" + ones[n % 10] : "")
        );
      }
      if (n < 1000) {
        return (
          ones[Math.floor(n / 100)] +
          " hundred" +
          (n % 100 > 0 ? " and " + convertToWords(n % 100) : "")
        );
      }
      return ""; // Return an empty string for unsupported values, not undefined
    }

    function convertIndianNumber(n) {
      let output = "";

      if (n >= 10000000) {
        output += convertToWords(Math.floor(n / 10000000)) + " crore ";
        n = n % 10000000;
      }
      if (n >= 100000) {
        output += convertToWords(Math.floor(n / 100000)) + " lakh ";
        n = n % 100000;
      }
      if (n >= 1000) {
        output += convertToWords(Math.floor(n / 1000)) + " thousand ";
        n = n % 1000;
      }
      if (n >= 100) {
        output += convertToWords(Math.floor(n / 100)) + " hundred ";
        n = n % 100;
      }
      if (n > 0) {
        output += "and " + convertToWords(n); // Add "and" before the final small number
      }

      return output.trim();
    }

    return num === 0
      ? "zero"
      : "RUPEES " + convertIndianNumber(num).toUpperCase() + " ONLY";
  }
  const calculateGST = (totalFin) => {
    const gstAmount = totalFin * (18 / 118); // 18% inclusive GST
    const taxableAmount = totalFin - gstAmount; // Taxable amount
    return { gstAmount, taxableAmount };
  };

  const Total_Amount = selectedrowdata11[0]?.rowData.Total_totalfin;

  return (
    <div>
      <div className="min-w-full justify-between flex items-center gap-x-4 px-8 font-custom">
        <div className="items-center justify-center ml-6 font-custom">
          <img
            src={companylogo}
            alt="Company Logo"
            className="h-[98px] w-[200px] object-contain"
            onError={(e) => (e.target.style.display = "none")}
          />
          {/* <Image src={"/seva.png"} alt="logo" height={100} width={100} /> */}
        </div>
        <div className="capitalize text-[10px] px-4 items-start justify-start text-start mt-4 text-[#10027e] font-semibold text-ellipsis whitespace-nowrap font-custom">
          <span className="font-bold text-lg font-custom">
            {BranchData?.Comp_Name}
          </span>{" "}
          &nbsp;
          <br />
          (AUTHORISED DEALER : MARUTI SUZUKI INDIA LTD.) &nbsp;
          <br className="mt-0.5" />
          {BranchData?.Godw_Add1}
          <br />
          {BranchData?.Godw_Add2}
          <br />
          {BranchData?.Godw_Add3}
          <br />
        </div>
        <div>
          <img
            src={Marutilogo}
            alt="Maruti Logo"
            className="h-24 w-[250px] object-contain"
            onError={(e) => (e.target.style.display = "none")}
          />
          {/* <Image src={"/maruti.png"} alt="logo" height={400} width={400} /> */}
        </div>
      </div>

      <div className="lg:col-span-12 md:col-span-12 col-span-12 mt-1.5 font-custom">
        <hr className="  my-1 mx-8 font-custom" />
      </div>
      <div className="grid grid-cols-12 justify-between items-center  ml-8 mr-8 text-[#10027e] font-semibold ">
        <div className="col-span-1"></div>
        <div className="col-span-3 flex justify-center items-center text-center">
          <p className="flex  uppercase text-[9px] font-semibold font-custom">
            ● GST No.:-{BranchData?.GST_No}
          </p>
        </div>
        <div className="col-span-3 flex justify-center items-center text-center">
          <p className="flex  uppercase text-[10px] font-semibold font-custom">
            ● CIN No.:-{BranchData?.Right_Head2}
          </p>
        </div>
        <div className="col-span-3 flex justify-center items-center text-center">
          <p className="flex  uppercase text-[10px] font-semibold -mt-1 font-custom">
            ● PAN No.:-{BranchData?.PAN_No}
          </p>
        </div>
      </div>
      <div className=" lg:col-span-12 md:col-span-12 col-span-12">
        <hr className=" my-1 mx-8" />
      </div>
      {/* <div className="capitalize text-center  font-semibold text-xs font-custom">
        Original For Receipient / Duplicate For Transporter / Triplicate For Supplier
      </div> */}
      <div className=" text-center  font-bold text-base mt-2 font-custom">
        Financer Invoice
      </div>
      <div className="grid grid-cols-12 mt-4 mx-8">
        <div className="col-span-7">
          <div className="grid grid-cols-12 font-semibold text-xs capitalize ">
            <div className="col-span-3 items-end text-start whitespace-nowrap text-ellipsis font-custom">
              Invoice Number
            </div>
            <div className="col-span-1">:</div>
            <div className="col-span-8 items-start text-start font-custom">
              {inv_no}
            </div>
            <div className="col-span-3 items-end text-start whitespace-nowrap text-ellipsis font-custom">
              Financer Name
            </div>
            <div className="col-span-1">:</div>
            <div className="col-span-8 items-start text-start font-custom">
              {selectedrowdata[0]?.rowData.Financer_name}
            </div>
            {/* <div className="col-span-3 items-end text-start font-custom">Description</div>
            <div className="col-span-1">:</div>
            <div className="col-span-8 items-start text-start font-custom">
              {selectedrowdata[0]?.rowData.Description}
            </div> */}
          </div>
        </div>
        <div className="col-span-5">
          <div className="grid grid-cols-12 font-semibold text-xs capitalize whitespace-nowrap text-ellipsis">
            <div className="col-span-4 items-end text-start font-custom">
              Invoice Date
            </div>
            <div className="col-span-1">:</div>
            <div className="col-span-7 items-start text-start font-custom">
              {selectedrowdata11[0]?.rowData.invoice_date
                        ? new Date(selectedrowdata11[0]?.rowData.invoice_date).toLocaleDateString(
                            "en-GB"
                          )
                        : ""}
            </div>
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
                <div className="">&nbsp;</div>
              </td>
              <td className="border py-1">
                <div className="text-center text-[10px] font-semibold px-1 font-custom">
                  <div className="">Taxable</div>
                  <div className="">&nbsp;</div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-[10px] font-semibold px-1 font-custom">
                  <div className="">GST</div>
                  <div className="">(18 %)</div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-[10px] font-semibold px-1 font-custom">
                  <div className="">Amount</div>
                  <div className="capitalize">( In Rs.)</div>
                </div>
              </td>
            </tr>
          </thead>
          <tbody className="border py-2">
            <tr className="text-ellipsis whitespace-nowrap py-2">
              <td className="border py-1">
                <div className="text-left text-[9px] px-1 w-40 font-custom">
                  <div className="">
                    {selectedrowdata11[0]?.rowData.Financer_name}
                  </div>
                  <div className=""></div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-nowrap text-[9px] px-1 font-custom">
                  <div className="">&nbsp;</div>
                  <div className="">
                    {selectedrowdata11[0]?.rowData.Total_Taxable_Amt}
                  </div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-[9px] px-1">
                  <div className="text-right text-nowrap text-[9px] px-1 font-custom">
                    <div className="">&nbsp;</div>
                    <div className="">
                      {selectedrowdata11[0]?.rowData.Total_gstAmount1.toFixed()}
                    </div>
                  </div>
                </div>
              </td>

              <td className="border py-1">
                <div className="text-right text-[9px] px-1">
                  <div className="text-right text-nowrap text-[9px] px-1 font-custom">
                    <div className="">&nbsp;</div>
                    <div className="">
                      {selectedrowdata11[0]?.rowData.Total_totalfin}
                    </div>
                  </div>
                </div>
              </td>
            </tr>
            <tr className="font-bold text-ellipsis whitespace-nowrap py-2 font-custom">
              <td className="border py-1">
                <div className="text-left text-[9px] px-1 w-40">
                  <div className="">Net Amount Payable Including Taxes</div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-nowrap text-[9px] px-1 font-custom">
                  <div className="">
                    {selectedrowdata11[0]?.rowData.Total_Taxable_Amt}
                  </div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-[9px] px-1">
                  <div className="text-right text-nowrap text-[9px] px-1 font-custom">
                    <div className="">
                      {selectedrowdata11[0]?.rowData.Total_gstAmount1.toFixed()}
                    </div>
                  </div>
                </div>
              </td>
              <td className="border py-1">
                <div className="text-right text-[9px] px-1">
                  <div className="text-right text-nowrap text-[9px] px-1 font-custom">
                    <div className="">
                      {selectedrowdata11[0]?.rowData.Total_totalfin}
                    </div>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        {Total_Amount - Math.floor(Total_Amount) > 0 && (
          <div className="w-full justify-between flex  font-bold text-[9px] px-1 mt-1 font-custom">
            <div className="">Round off Amount</div>
            <div className="">
              {Total_Amount - Math.floor(Total_Amount) < 0.5
                ? (Total_Amount - Math.floor(Total_Amount)).toFixed(2)
                : (1 - (Total_Amount - Math.floor(Total_Amount))).toFixed(2)}
            </div>
          </div>
        )}
        <div className="w-full justify-start flex font-bold text-[12px] px-1 mt-2 font-custom">
          <div className="">In Words Rs.:- &nbsp; &nbsp; &nbsp;</div>
          <div className="">
            {isNaN(Math.round(Total_Amount))
              ? "Invalid amount"
              : numberToWords(Math.round(Total_Amount))}
          </div>
        </div>
      </div>
      {/* <hr className="ml-8 mr-8 px-2 mt-32 mb-1" /> */}

      <div className="flex font-bold text-xs ml-8 mr-8 px-2 mt-[500px]">
        <div className="w-full  mr-6">
          <div className="text-ellipsis whitespace-nowrap font-custom">
            {/* ({MstData.Ledger_Name}) */}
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

      {/* nextpage */}
      <div className="grid grid-cols-12 mt-[400px] mx-8">
        <div className="col-span-12">
          <div className="grid grid-cols-12 font-semibold text-sm mt-10 capitalize ">
            <div className="col-span-12 items-center text-center font-custom border-b">
              {selectedrowdata[0]?.rowData.Financer_name}
            </div>
          </div>
        </div>
        <div className="mt-5 col-span-12">
          <table className="table-auto w-full">
            <thead className="border border-t border-b py-1 capitalize w-full">
              <tr>
                <td className="border py-1">
                  <div className="text-left text-[10px] w-40 font-semibold px-1 font-custom whitespace-nowrap text-ellipsis">
                    Customer Name
                  </div>
                </td>
                <td className="border py-1">
                  <div className="text-center text-[10px] font-semibold px-1 font-custom whitespace-nowrap text-ellipsis">
                    <div className="">Customer Id</div>
                  </div>
                </td>
                <td className="border py-1">
                  <div className="text-right text-[10px] font-semibold px-1 font-custom whitespace-nowrap text-ellipsis">
                    <div className="">Invoice Number</div>
                  </div>
                </td>
                <td className="border py-1">
                  <div className="text-right text-[10px] font-semibold px-1 font-custom whitespace-nowrap text-ellipsis">
                    <div className="">Invoice Date</div>
                  </div>
                </td>
                <td className="border py-1">
                  <div className="text-right text-[10px] font-semibold px-1 font-custom whitespace-nowrap text-ellipsis">
                    <div className="">Chassis</div>
                  </div>
                </td>
                <td className="border py-1">
                  <div className="text-right text-[10px] font-semibold px-1 font-custom whitespace-nowrap text-ellipsis">
                    <div className="">Taxable</div>
                  </div>
                </td>
                <td className="border py-1">
                  <div className="text-right text-[10px] font-semibold px-1 font-custom whitespace-nowrap text-ellipsis">
                    <div className="">Gst (18%)</div>
                  </div>
                </td>
                <td className="border py-1">
                  <div className="text-right text-[10px] font-semibold px-1 font-custom whitespace-nowrap text-ellipsis">
                    <div className="">Amount ( In Rs.)</div>
                  </div>
                </td>
              </tr>
            </thead>
            <tbody className="w-full">
              {selectedrowdata?.map((row, index) => {
                // Calculate GST and taxable amount
                const { gstAmount, taxableAmount } = calculateGST(
                  row.rowData.totalfin
                );
                return (
                  <tr key={index}>
                    <td className="border py-1 text-left text-[10px] w-40 px-1 font-custom">
                      {row.rowData?.Ledg_Name}
                    </td>
                    <td className="border py-1 text-center text-[10px] px-1 font-custom">
                      {row.rowData?.Cust_Id}
                    </td>
                    <td className="border py-1 text-right text-[10px] px-1 font-custom">
                      {row.rowData?.invoice_num}
                    </td>
                    <td className="border py-1 text-right text-[10px] px-1 font-custom">
                      {selectedrowdata11[0]?.rowData.invoice_date
                        ? new Date(selectedrowdata11[0]?.rowData.invoice_date).toLocaleDateString(
                            "en-GB"
                          )
                        : ""}
                    </td>
                    <td className="border py-1 text-right text-[10px] px-1 font-custom">
                      {row.rowData?.Chas_No}
                    </td>
                    <td className="border py-1 text-right text-[10px] px-1 font-custom">
                      {row.rowData.Taxable_Amt?.toFixed(2)}
                    </td>
                    <td className="border py-1 text-right text-[10px] px-1 font-custom">
                      {row?.rowData.gstAmount1?.toFixed(2)}
                    </td>
                    <td className="border py-1 text-right text-[10px] px-1 font-custom">
                      {row?.rowData.totalfin?.toFixed(2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {/* {invoice?.otherpayout &&
            (<div className="w-full justify-between flex  font-bold text-[9px] px-1 mt-1 font-custom col-span-12">
              <div className="">
                Other Payout
              </div>
              <div className="">
                {invoice?.otherpayout}
              </div>
            </div>)
          } */}
          {invoice?.Remark && invoice?.Remark != "undefined" && (
            <div className="w-full justify-between flex  font-bold text-[9px] px-1 mt-1 font-custom col-span-12">
              <div className="">Remark</div>
              <div className="">{invoice?.Remark}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default Printpage2;
