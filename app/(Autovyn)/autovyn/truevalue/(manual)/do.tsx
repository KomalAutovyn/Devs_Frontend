"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { useFormData } from "./Context/FormDataContext";
import Image from "next/image";
import MarutiLogoSVG from "@/components/atoms/MarutiLogoSVGDo";

export default function Printout({Financiers, MarutiLogo, compLogo }) {
  const user = useCurrentUser();
  const [company, setCompany] = useState({});
  const [democarfatch, setDemocarfatch] = useState({});
  const [age, setAge] = useState(null);

  const { formData, setFormData } = useFormData();
  {console.log(formData,'akaaka')}

  useEffect(() => {
    printapi();
  }, []);

  const printapi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/PrintHeader`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result, "hhh");
      setCompany(result.data.company[0]);
      setDemocarfatch(result.data.DemoCarFetch[0]);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  function calculateDateDifference(empFromDate, empToDate) {
    const fromDate = new Date(empFromDate);
    const toDate = new Date(empToDate);

    let years = toDate.getFullYear() - fromDate.getFullYear();
    let months = toDate.getMonth() - fromDate.getMonth();
    let days = toDate.getDate() - fromDate.getDate();

    if (days < 0) {
      months--;
      days += new Date(toDate.getFullYear(), toDate.getMonth(), 0).getDate(); // Days in previous month
    }
    if (months < 0) {
      years--;
      months += 12;
    }
    const parts = [];
    if (years > 0) parts.push(`${years} years`);
    if (months > 0) parts.push(`${months} months`);
    if (days > 0) parts.push(`${days} days`);
    const formattedDiff = parts.length > 0 ? parts.join(" ") : "0 days";
    return formattedDiff;
  }
  function processEmployeeDates(employeeExperiences) {
    return employeeExperiences?.map((employee) => {
      const { Emp_From_Date, Emp_To_Date } = employee;
      const diff = calculateDateDifference(Emp_From_Date, Emp_To_Date);
      return {
        ...employee,
        DateDifference: diff,
      };
    });
  }

  console.log(Financiers.find(item => item.value == formData?.TvIcmMst.FINANCIER_DO)?.label)

  return (
    <>
      <div className="grid grid-cols-12">
        <div className="h-[1035px] p-2 col-span-12 mt-2 ml-14 mr-14">
       
            <div className="grid grid-cols-12 justify-between ml-8 mr-8 mt-6">
              <div className="col-span-3 flex justify-center">
                <Image
                  src={compLogo || "/logo.png"}
                  alt="company logo"
                  className="object-contain"
                  width={40} // Increased the width
                  height={20} // Increased the height
                />
              </div>
              <div className="col-span-6 ">
                <p className="flex justify-center uppercase text-base font-bold text-center ">
                  {company?.Comp_Name}
                </p>
                <p className="flex justify-center uppercase text-base font-bold text-center -mt-1">
                  {company?.Godw_Name}
                </p>
                <p className="flex justify-center uppercase text-base font-bold text-center -mt-1">
                  {company?.Godw_Add1}
                </p>
                {/* <p className="flex justify-center uppercase text-base font-bold text-center -mt-1">{company.Godw_Add2}</p> */}
              </div>
              <div className="col-span-3 flex justify-center">
                <Image
                  src={MarutiLogo || "/maruti.png"}
                  alt="company logo"
                  className="object-contain"
                  width={180} // Increased the width
                  height={120} // Increased the height
                />
              </div>
            </div>

            <div className="flex justify-between col-span-12 ">
              <div className="col-span-6">
                <span className="flex mt-1 justify-center text-[14px] font-medium">
                  The Finance Manager
                </span>
                <span className="flex mt-1 justify-center text-[14px] font-medium">
                  _______________________
                </span>
                <span className="flex mt-1 justify-center text-[14px] font-medium">
                  _______________________
                </span>
              </div>
              <div className="text-center col-span-12 font-semibold px-6 text-lg uppercase underline">
                Purchase Agreement
              </div>
              <div className="col-span-6">
                <span className="flex mt-1 justify-center text-[14px] font-medium">
                  Purchase ID :{" "}
                  {formData?.TvIcmMst?.DoNo ? (
                    <span className="text-exit uppercase font-bold">
                      {" "}
                      {formData?.TvIcmMst?.DoNo}
                    </span>
                  ) : (
                    <span className="border-b border-black px-12 inline-block"></span>
                  )}
                </span>
                <span className="flex mt-1 justify-center text-[14px] font-medium">
                  Date. :{" "}
                  {formData?.TvIcmMst?.DoDate ? (
                    <span className="underline uppercase font-bold">
                      {" "}
                      {formData?.TvIcmMst?.DoDate}
                    </span>
                  ) : (
                    <span className="border-b border-black px-12 inline-block"></span>
                  )}
                </span>
              </div>
            </div>
          <div className="mt-1">
            {/* Intro Section */}
            <p className="mb-4">
              Sir, <br />
              I/We have sold our Maruti Car bearing Reg. No. -{" "}
              <span className="underline uppercase font-bold">
                {" "}
                {formData?.TvIcmMst?.VEHREGNO}
              </span>{" "}
              , Chassis No. -{" "}
              <span className="underline uppercase font-bold">
                {" "}
                {formData?.TvIcmMst?.CHAS_NO}
              </span>{" "}
              , Engine No. -{" "}
              <span className="underline uppercase font-bold">
                {" "}
                {formData?.TvIcmMst?.ENGINE_NO}
              </span>{" "}
              , to True Value on -{" "}
              {formData?.TvIcmMst?.PUR_DATE ? (
                <span className="underline uppercase font-bold">
                  {" "}
                  {formData?.TvIcmMst?.PUR_DATE}
                </span>
              ) : (
                <span className="border-b border-black px-12 inline-block"></span>
              )}
              , for Rs.{" "}
              {formData?.TvIcmMst?.PURCHASE_COST ? (
                <span className="underline uppercase font-bold">
                  {" "}
                  Rs. {formData?.TvIcmMst?.PURCHASE_COST} /-{" "}
                </span>
              ) : (
                <span className="border-b border-black px-12 inline-block"></span>
              )}{" "}
              . The car is financed with {Financiers.find(item => item.value == formData?.TvIcmMst.FINANCIER_DO)?.label}
              , and an amount of{" "}
              {formData?.TvIcmMst?.LOAN_AMT ? (
                <span className="underline uppercase font-bold">
                  {" "}
                  Rs. {formData?.TvIcmMst?.LOAN_AMT} /-{" "}
                </span>
              ) : (
                <span className="border-b border-black px-12 inline-block"></span>
              )}
              is pending as outstanding as on date.
            </p>
            <p className="mb-4">
              You are requested to kindly make the payments as per the following
              details on my/our behalf:
            </p>

            {/* Payment Details Table */}
            <table className="table-auto w-full border border-black">
              <thead>
                <tr>
                  <th className="border border-black px-4 py-2 text-center">
                    S. No.
                  </th>
                  <th className="border border-black px-4 py-2 text-center">
                    Description
                  </th>
                  <th className="border border-black px-4 py-2 text-center">
                    Amount (Rs.)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-black px-4 py-2 text-center">
                    1
                  </td>
                  <td className="border border-black px-4 py-2">
                    Cheque in the Name of:
                  </td>
                  <td className="border border-black px-4 py-2"></td>
                </tr>
                <tr>
                  <td className="border border-black px-4 py-2 text-center">
                    2
                  </td>
                  <td className="border border-black px-4 py-2">
                    Cheque in the Name of: <br /> Loan A/C No.:
                  </td>
                  <td className="border border-black px-4 py-2"></td>
                </tr>
                <tr>
                  <td className="border border-black px-4 py-2 text-center">
                    3
                  </td>
                  <td className="border border-black px-4 py-2">
                    To be Transferred in new car A/C of: <br /> Allotment No.:{" "}
                    <br />
                    Location:
                  </td>
                  <td className="border border-black px-4 py-2"></td>
                </tr>
                <tr>
                  <td className="border border-black px-4 py-2 text-center">
                    4
                  </td>
                  <td className="border border-black px-4 py-2">
                    Payment to be released after receiving the NOC
                  </td>
                  <td className="border border-black px-4 py-2"></td>
                </tr>
                <tr>
                  <td className="border border-black px-4 py-2 text-center">
                    5
                  </td>
                  <td className="border border-black px-4 py-2 font-bold text-center">
                    TOTAL
                  </td>
                  <td className="border border-black px-4 py-2"></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-8">
            {/* Final Statement Section */}
            <p className="mb-4">
              The above breakup is towards full and final settlement of the
              above-mentioned transaction. I have no objection to further
              disposal of my vehicle through third-party used car dealers. Copy
              of form 29, 30 to be provided by the dealership along with the
              delivery receipt.
            </p>
            <p className="mb-4">
              Further, I would like to state that I have not taken any overdraft
              facility or any other liability on this car. I/We would be fully
              responsible for getting the NOC from the Bank, and the same shall
              be submitted to True Value by
              <span className="border-b border-black px-16 inline-block"></span>
              , and I am selling my car with/without insurance.
            </p>

            <p className="mb-8">Thanking You,</p>

            {/* Signature Section */}
            <div className="flex justify-between items-center">
              <div className="flex flex-col">
                <p className="mb-2">(SIGNATURE)</p>
                <p className="mb-2">
                  CUSTOMER NAME
                  <span className="border-b border-black px-24 inline-block"></span>
                </p>
                <p>
                  ADDRESS
                  <span className="border-b border-black px-36 inline-block"></span>
                </p>
              </div>
              <div className="text-right">
                <p>AUTHORISED SIGNATORY</p>
              </div>
            </div>
          </div>

          {/* 
                    <div className="grid grid-cols-12  justify-center ">
                        <div className='col-span-9'>
                            <div className='grid grid-cols-12'>
                                <div className="col-span-6 text-[14px]  font-medium"> Form No : {formData1?.TRAN_ID}</div>
                                <div className="col-span-6 text-[14px] font-medium"> Date :  {formData1?.APPLICATION_DATE1}</div>
                            </div>
                            <div className='col-span-12 text-[14px] font-medium' >Applied For : {formData1?.DESIGNATION}</div>
                            <div className='col-span-12 mt-2  bg-black text-white uppercase px-6 text-lg font-semibold  '>Personal Information</div>
                            <div className='grid grid-cols-12 mt-2'>
                                <div className='col-span-7 mt-4'>
                                    <div className='grid grid-cols-12'>
                                        <div className='col-span-12 text-[14px] font-medium'>Name : {formData1?.NAME}</div>
                                    </div>

                                </div>
                                <div className='col-span-5 flex justify-end ml-4'>
                                    <div className="bg-blue-100 border border-blue-500 text-blue-700 dark:bg-primary dark:bg-opacity-10   px-4 rounded relative w-44  ">
                                        <span className="flex items-center justify-center font-medium">For office Use</span>
                                        <p className="font-medium">Ref................</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='col-span-3 ml-2 mr-2 mt-2'>
                            <div className="bg-blue-100 border border-blue-500 text-blue-700 dark:bg-primary dark:bg-opacity-10 rounded relative w-40 h-40  ">
                                <img src={`https://erp.autovyn.com/backend/fetch?filePath=${formData1?.IMAGES ? formData1?.IMAGES[0].path : ""}`} alt="image" className="h-40 p-1 w-40" />
                            </div>
                        </div>
                    </div> */}

          {/* <div className='grid grid-cols-12 -mt-8'>
                        <div className='col-span-12   font-medium text-[14px] mt-2'>Father's Name/Husband: {formData1?.FATHERS_NAME}</div>
                        <div className='col-span-12 font-medium mt-2 text-[14px]'>City :  {formData1?.CITY1}</div>
                        <div className='col-span-12 font-medium mt-1 text-[14px]'>Address  : {formData1?.ADDRESS}</div>
                        <div className='col-span-6 font-medium mt-1 text-[14px]'>Pincode :  {formData1?.PINCODE}</div>
                        <div className='col-span-6 font-medium mt-1 text-[14px]'>Gender :  {formData1?.GENDER}</div>
                        <div className='col-span-6 font-medium mt-1 text-[14px]'>Contact No :- {formData1?.MOB_NO}</div>
                        <div className='col-span-6 font-medium mt-1 text-[14px]'>Emergency Number</div>
                        <div className='col-span-6 font-medium mt-1 text-[14px]'>DOB :  {formData1?.DOB1}</div>
                        <div className='col-span-6 font-medium mt-1 text-[14px]'>{formData1?.Emgy_No} : {formData1?.Emgy_Mob_No}</div>
                        <div className='col-span-6 font-medium mt-1 text-[14px]'>Marital Status : </div>
                        <div className='col-span-6 font-medium mt-1 text-[14px]'>Email :  {formData1?.EMAIL} </div>
                        <div className='col-span-6 font-medium mt-1 text-[14px]'>Age : {age !== null ? age : ''}</div>
                        <div className='col-span-6 font-medium mt-1 text-[14px]'>Date of Marriage : {formData1?.DOM} </div>
                        <div className='col-span-6 font-medium mt-1 text-[14px]'>Category :  {CATEGORYS(formData1.CATEGORY)}</div>
                        <div className='col-span-6 font-medium mt-1 text-[14px]'>Subcaste : {formData1?.CASTE}</div>
                        <div className='col-span-6 font-medium mt-1 text-[14px]'>Driving Skill : {getDrivingSkill(formData1.DRIVE)}</div>

                    </div> */}
        </div>

        {/* <div className='col-span-12'>
                     
                    <div className='h-[1035px] border-4  p-2 col-span-12 mt-10 ml-14 mr-14'>
                        <div className='col-span-12 mt-4 font-semibold bg-black text-white text-center text-lg uppercase'>
                            Professional Experience (Starting from current to previous)
                        </div>
                        <div className='grid grid-cols-12'>
                            <div className='border-t border-l border-b border-black text-[14px] font-bold px-2 py-1 col-span-3'> Name & Address </div>
                            <div className='border-t border-l border-b border-black text-[14px] font-bold px-2 py-1 col-span-4 text-center'> Job Profile </div>
                            <div className='border-t border-l border-b border-black text-[14px] font-bold px-2 py-1 col-span-3'> Reason For Leaving </div>
                            <div className='border-t border-l border-b border-r border-black text-[14px] font-bold px-2 py-1 col-span-2'> Salary Drawn </div>
                            {rows.map((item, index) => (
                                <React.Fragment key={index}>
                                    <div className='border-l border-b border-black text-[14px] px-2 col-span-3 break-words pt-1'>
                                        <span className='font-semibold'>{`${index + 1})`}</span>
                                        <span className='ml-2'>{item?.Emp_Company || ''}</span>
                                    </div>
                                    <div className='border-l border-b border-black text-[14px] px-3 py-2 col-span-4'>
                                        <p className='mt-1'>
                                            <span className='font-semibold'>Designation : </span>
                                            <span> {item?.Emp_Designation || ''}</span>
                                        </p>
                                        <p className=''>
                                            <span className='font-semibold'>Duties : </span>
                                            <span>{item?.Emp_Responsibility || ''}</span>
                                        </p>
                                        <p className=''>
                                            <span className='font-semibold'>Tenure : </span>
                                            <span>{(item?.DateDifference)}</span>
                                        </p>
                                    </div>
                                    <div className='border-l border-b border-black text-[14px] pt-1 px-2 col-span-3 break-words'>
                                        {item?.Emp_Leaving_Reason || ''}
                                    </div>
                                    <div className='border-l border-r border-b border-black text-[14px] pt-1 px-2 col-span-2'>
                                        {item?.Emp_Drawn_Salary ? item?.Emp_Drawn_Salary?.toFixed(2) : ""}
                                    </div>
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </div>

                <div className='h-[1000px] col-span-12 mt-14 ml-14 mr-14 p-2 border-4'>
                    <div className='col-span-12'>
                        <div className='grid grid-cols-12'>
                            <div className='border-t border-l border-black text-[14px] font-bold px-2 mt-2 col-span-2 text-center'></div>
                            <div className='border-t border-l border-black text-[14px] font-bold px-2 mt-2 col-span-2 text-center'> 1 </div>
                            <div className='border-t border-l border-black text-[14px] font-bold px-2 mt-2 col-span-2 text-center'> 2 </div>
                            <div className='border-t border-l border-black text-[14px] font-bold px-2 mt-2 col-span-2 text-center'> 3 </div>
                            <div className='border-t border-l border-black text-[14px] font-bold px-2 mt-2 col-span-2 text-center'> 4 </div>
                            <div className='border-t border-l border-r border-black text-[14px] font-bold px-2 mt-2 col-span-2 text-center'> 5 </div>
                            <div className='border-t border-l border-black text-[14px] py-0.5 font-bold px-2 col-span-2'>Name of GM/Owner</div>
                            <div className='border-t border-l border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{""}</div>
                            <div className='border-t border-l border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{""}</div>
                            <div className='border-t border-l border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{""}</div>
                            <div className='border-t border-l border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{""}</div>
                            <div className='border-t border-l border-r border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{""}</div>
                            <div className='border-t border-l border-b border-black text-[14px] py-0.5 font-bold px-2 col-span-2'>Contact No.</div>
                            <div className='border-t border-l border-b border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{ }</div>
                            <div className='border-t border-l border-b border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{ }</div>
                            <div className='border-t border-l border-b border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{ }</div>
                            <div className='border-t border-l border-b border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{ }</div>
                            <div className='border-t border-l border-r border-b border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{ }</div>
                        </div>
                    </div>



                    <div className='col-span-12'>
                        <div className='grid grid-cols-12'>
                            <div className='border-t border-l border-black text-[14px] font-bold px-2 mt-2 col-span-2 text-center'></div>
                            <div className='border-t border-l border-black text-[14px] font-bold px-2 mt-2 col-span-2 text-center'> 6 </div>
                            <div className='border-t border-l border-black text-[14px] font-bold px-2 mt-2 col-span-2 text-center'> 7 </div>
                            <div className='border-t border-l border-black text-[14px] font-bold px-2 mt-2 col-span-2 text-center'> 8 </div>
                            <div className='border-t border-l border-black text-[14px] font-bold px-2 mt-2 col-span-2 text-center'> 9 </div>
                            <div className='border-t border-l border-r border-black text-[14px] font-bold px-2 mt-2 col-span-2 text-center'> 10 </div>
                            <div className='border-t border-l border-black text-[14px] py-0.5 font-bold px-2 col-span-2'>Name of GM/Owner</div>
                            <div className='border-t border-l border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{""}</div>
                            <div className='border-t border-l border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{""}</div>
                            <div className='border-t border-l border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{""}</div>
                            <div className='border-t border-l border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{""}</div>
                            <div className='border-t border-l border-r border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{""}</div>
                            <div className='border-t border-l border-b border-black text-[14px] py-0.5 font-bold px-2 col-span-2'>Contact No.</div>
                            <div className='border-t border-l border-b border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{ }</div>
                            <div className='border-t border-l border-b border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{ }</div>
                            <div className='border-t border-l border-b border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{ }</div>
                            <div className='border-t border-l border-b border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{ }</div>
                            <div className='border-t border-l border-r border-b border-black text-[14px] py-0.5 px-2 col-span-2 break-words'>{ }</div>
                        </div>
                    </div>



                    <div className='col-span-12 font-semibold mt-4 px-6 bg-black text-white text-lg uppercase'>
                        Family Background
                    </div>
                    <div className="col-span-12 font-bold text-lg ">
                        <table className="table-auto w-full border border-black">
                            <thead>
                                <tr>
                                    <th className="border border-black text-[14px] w-20 font-bold px-1 py-1">Relation</th>
                                    <th className="border border-black text-[14px] w-28 font-bold px-1 py-1">Name</th>
                                    <th className="border border-black text-[14px] font-bold px-1 py-1">Qualification</th>
                                    <th className="border border-black text-[14px] font-bold px-1 py-1">Occupation</th>
                                    <th className="border border-black text-[14px] font-bold px-1 py-1">Department</th>
                                </tr>
                            </thead>
                            <tbody>
                                {["Father/Husband", "Mother", "Brother", "Brother", "Sister", "Sister", "Spouse", "Children", "Children"].map((item, index) => (
                                    <tr key={index}>
                                        <td className="border border-black  text-[14px] font-bold px-1 ">{item}</td>
                                        <td className="border border-black px-1 text-[14px] py-1"> </td>
                                        <td className="border border-black px-1 text-[14px] py-1"> </td>
                                        <td className="border border-black px-1 text-[14px] py-1"> </td>
                                        <td className="border border-black px-1 text-[14px] py-1"> </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>



                    <div className='col-span-12  bg-black text-white font-semibold px-6 text-lg uppercase mt-4'>
                        Language / Computer Knowledge
                    </div>
                    <div className='col-span-12 h-[200px]'>
                        <table className='table-auto  w-full border border-black'>
                            <thead>
                                <tr>
                                    <th className="border border-gray-300 text-sm p-2">Language</th>
                                    <th className="border border-gray-300 text-sm p-2">Understand</th>
                                    <th className="border border-gray-300 text-sm p-2">Speak</th>
                                    <th className="border border-gray-300 text-sm p-2">Read</th>
                                    <th className="border border-gray-300 text-sm p-2">Write</th>
                                </tr>
                            </thead>
                            <tbody>
                                {formData1?.EmpLang && formData1?.EmpLang.map((item, index) => (
                                    <tr key={index}>
                                        <td className="border border-gray-300 text-[14px]  px-4">{item.Emp_Language}</td>
                                        <td className="border border-gray-300 text-[14px] text-center">{item.Emp_Language_Understand}</td>
                                        <td className="border border-gray-300 text-[14px] text-center">{item.Emp_Language_Speak}</td>
                                        <td className="border border-gray-300 text-[14px] text-center">{item.Emp_Language_Read}</td>
                                        <td className="border border-gray-300 text-[14px] text-center">{item.Emp_Language_Write}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>




                </div>

                <div className='h-[1000px] col-span-12 mt-14 ml-14 mr-14 p-2 border-4'>
                    <div className='col-span-12 mt-2'>
                        <div className="bg-blue-100 border border-blue-500 text-blue-700 dark:bg-primary dark:bg-opacity-10   px-3 py-3 rounded relative w-full ">
                            <div className='grid grid-cols-12'>
                                <div className='col-span-6 text-[14px] font-medium'>
                                    <p>Any Type of Disease / Disability : </p>
                                </div>
                                <div className='col-span-6 text-[14px] font-medium'>
                                    <p>Any Legal Case : </p>
                                </div>
                                <div className='col-span-12 mt-1 mb-1' ><hr></hr></div>
                                <div className='col-span-12 text-[14px] mt-1  font-medium'>
                                    <p>Any Relation acquaintance With current / Ex - employee of our Company : </p>
                                </div>
                                <div className='col-span-12 text-[14px] mt-1 font-medium'>
                                    <p>If yes please Mention Name, Relation & Cont. No. : </p>
                                </div>
                                <div className='col-span-4 text-[14px] mt-1 font-medium'>
                                    <p>Salary Expected : </p>
                                </div>
                                <div className='col-span-8 text-[14px] mt-1 font-medium'>
                                    <p>Required Time To Join : immediately / 07 Day / 15 Day / 01 Month</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='col-span-12  px-6 font-semibold text-lg bg-black text-white  uppercase mt-2'>
                        References: Personal Govt. / Business & Professional
                    </div>
                    <div className='col-span-12'>
                        <table className='table-auto w-full border border-black'>
                            <thead className=''>
                                <tr>
                                    <th className='border border-black text-[14px] font-bold px-2 py-1'>Name</th>
                                    <th className='border border-black text-[14px] font-bold px-2 py-1'>Occupation</th>
                                    <th className='border border-black text-[14px] font-bold px-2 py-1'>Full Address With Contact No.</th>
                                    <th className='border border-black text-[14px] font-bold px-2 py-1'>Relation</th>
                                </tr>
                            </thead>
                            <tbody>
                                {["1", "2"].map((action, index) => (
                                    <tr key={index}>
                                        <td className='border border-black text-center px-2 py-1'>{action}</td>
                                        <td className='border border-black text-[14px] px-2 py-1'></td>
                                        <td className='border border-black text-[14px] px-2 py-1'></td>
                                        <td className='border border-black text-[14px] px-2 py-1'></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className='col-span-12 mt-2'>
                        <div className="bg-blue-100 border border-blue-500 text-blue-700 dark:bg-primary dark:bg-opacity-10  px-3 py-2 relative w-full ">
                            <div className='grid grid-cols-12'>
                                <div className='col-span-12 font-medium flex'>
                                    * <p className='ml-1'> It is mandatory to fill complete details. (In case of any clarifications, please contact HR/Reception.)</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='col-span-12 px-6 font-semibold text-lg bg-black text-white uppercase mt-2'>
                        Declaration
                    </div>

                    <div className='col-span-12 '>
                        <div className="bg-blue-100 border border-blue-500 text-blue-700 dark:bg-primary dark:bg-opacity-10   px-3 py-2  relative w-full">
                            <div className='grid grid-cols-12'>
                                <div className='col-span-12 font-medium'>
                                    <p className='text-[16px] '> I hereby declare that all the information given in my application form is true and complete to the best of my knowledge and belief</p>
                                </div>
                                <div className='col-span-6 mt-14 font-medium '>
                                    <p>Date </p>
                                </div>
                                <div className='col-span-6 font-medium mt-14'>
                                    <p>Signature </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='col-span-12 mt-2'>
                        <div className="bg-blue-100 border border-blue-500 text-blue-700 dark:bg-primary dark:bg-opacity-10  rounded-b relative w-full h-auto ">
                            <div className='grid grid-cols-12'>
                                <div className='col-span-12 font-medium'>
                                    <p className='uppercase flex justify-center mt-2 text-base font-bold'>For Office Use only</p>
                                </div>
                                <div className='col-span-12 pl-2 font-medium mt-1'>
                                    <p>Ready For Bond And Security : </p>
                                </div>
                                <div className='col-span-12 mt-4 border w-full'></div>
                                <div className='col-span-6 font-medium h-auto '>
                                    <p className='flex  justify-center uppercase text-base font-bold'>Computer Test</p>
                                    <p className='pl-2' >Test Taken By :</p>
                                    <p className='pl-2 mt-3' >Remarks : </p>

                                    <div className='p-1'>
                                        <table className='table-auto w-full mt-1'>
                                            <tbody>
                                                <tr>
                                                    <td className='border px-1'>1</td>
                                                    <td className='border px-4 py-2 font-medium'>BASIC EXCEL(MARKS OUT OF 10)</td>
                                                    <td className='border px-3'></td>
                                                </tr>
                                                <tr>
                                                    <td className='border px-1'>2</td>
                                                    <td className='border px-4 py-1'>Advance Excel</td>
                                                    <td className='border px-3'></td>

                                                </tr>
                                                <tr>
                                                    <td className='border px-1'>3</td>
                                                    <td className='border px-4 py-1'>Vlookup</td>
                                                    <td className='border px-3'></td>

                                                </tr>
                                                <tr>
                                                    <td className='border px-1'>4</td>
                                                    <td className='border px-4 py-1'>Conditionl Formatting</td>
                                                    <td className='border px-3'></td>

                                                </tr>
                                                <tr>
                                                    <td className='border px-1'>5</td>
                                                    <td className='border px-4 py-1'>Pivot table</td>
                                                    <td className='border px-3'></td>

                                                </tr>
                                                <tr>
                                                    <td className='border px-1'>6</td>
                                                    <td className='border px-4 py-1'>Remove dublicate</td>
                                                    <td className='border px-3'></td>

                                                </tr>
                                                <tr>
                                                    <td className='border px-1'>7</td>
                                                    <td className='border px-4 py-1'>Filter & Short</td>
                                                    <td className='border px-3'></td>

                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>

                                </div>
                                <div className='col-span-6 font-medium h-auto border-l'>
                                    <p className='flex justify-center uppercase text-base font-bold'>Driving Test</p>
                                    <p className='pl-2' >Test Taken By :</p>
                                    <p className='pl-2 mt-3' >Remarks : </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div> */}

        {/* <div className='col-span-12' >
                    <div className=' p-3 pl-6 ml-14 border-4 mt-[70px] h-[1000px]  mr-14 grid grid-cols-12'>
                        <div className='  uppercase font-bold col-span-12'>
                            First round of interview :
                        </div>
                        <div className='col-span-12  '>
                            <span className='font-bold'>Interviewer Name : </span><span>{getLabelByValue(formData1?.INTR1BY)}</span>
                        </div>
                        <div className='col-span-12   '>
                            <span className='font-bold'>Remark :</span><span>{formData1?.INTR1REMARK}</span>
                        </div>
                        <div className='mt-[150px] uppercase font-bold col-span-12'>
                            Second round of interview :
                        </div>
                        <div className='col-span-12  '>
                            <span className='font-bold'>Interviewer Name : </span><span>{getLabelByValue(formData1?.INTR2BY)}</span>
                        </div>
                        <div className='col-span-12   '>
                            <span className='font-bold'>Remark :</span><span>{formData1?.INTR2REMARK}</span>
                        </div>
                        <div className='mt-[150px] uppercase font-bold col-span-12'>
                            Third round of interview :
                        </div>
                        <div className='col-span-12  '>
                            <span className='font-bold'>Interviewer Name : </span><span>{getLabelByValue(formData1?.INTR3BY)}</span>
                        </div>
                        <div className='col-span-12   '>
                            <span className='font-bold'>Remark :</span><span>{formData1?.INTR3REMARK}</span>
                        </div>


                        <div className='col-span-12 mt-16'><span className='font-bold'>Designation : </span> </div>
                        <div className='col-span-12 '><span className='font-bold'>Department : </span> </div>
                        <div className='col-span-12 '><span className='font-bold'>Joining Location : </span> </div>
                        <div className='col-span-12 '><span className='font-bold'>Salary : </span> </div>

                        <div className='col-span-2 mb-20 mt-[270px] font-bold'> Status : </div>
                        <div className='col-span-10 mb-20  mt-[270px] font-semibold flex justify-between'>S (select) / P (Pending) / NS (Not Selected) / BGC (Guarantors Verification) </div>
                    </div>
                </div> */}
      </div>
    </>
  );
}
