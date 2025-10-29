"use client"
import { useCurrentUser } from '@/app/hooks/use-current-user';
import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react';
import { useFormData } from "./Context/FormDataContext";
import Image from 'next/image';



export default function Printout() {
    const user = useCurrentUser();
    const [company, setCompany] = useState({});
    const [democarfatch, setDemocarfatch] = useState({});
    const [age, setAge] = useState(null);

    const { formData1, setFormData1 } = useFormData()
    const [empName, setEmpName] = useState([])




    useEffect(() => {
        fetchDataEmpName();
    }, []);

    const fetchDataEmpName = async () => {
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/allemployee`,
                {},
                {
                    headers: {
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            // console.log(response.data.data,"response.data.data")
            setEmpName(response.data.data);
        } catch (error) {
            console.error("Error:", error);
        }
    };

    function getLabelByValue(targetValue) {
        const foundObject = empName.find(item => item.value === targetValue);
        return foundObject ? foundObject.label : '';
    }

    useEffect(() => {
        if (formData1?.DOB1) {
            const ageValue = calculateAge(formData1?.DOB1);
            setAge(ageValue);
        }
    }, [formData1?.DOB1]);

    const calculateAge = (dob: any) => {
        const [day, month, year] = dob.split('-').map(Number);
        const birthDate = new Date(year, month - 1, day);
        const today = new Date();
        let calculatedAge = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            calculatedAge--;
        }
        return calculatedAge;
    };


    const CATEGORYS = (categoryValue: any) => {
        switch (categoryValue?.trim()) {
            case "1":
                return "GEN.";
            case "2":
                return "OBC";
            case "3":
                return "SC";
            case "4":
                return "ST";
            default:
                return "Unknown";
        }

    }


    const DRIVE = formData1.DRIVE?.trim();



    useEffect(() => {
        printapi()
    }, []) 
    const [Marutilogo, setMarutilogo] = useState();
    const printapi = async () => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/PrintHeader`,
                {
                    multi_loc: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            console.log(result, "/interview/PrintHeader`");
            setCompany(result.data.company[0]);
            setDemocarfatch(result.data.DemoCarFetch[0]);
            setMarutilogo(result.data.MarutilogoImg);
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
        const formattedDiff = parts.length > 0 ? parts.join(' ') : '0 days';
        return formattedDiff;
    }
    function processEmployeeDates(employeeExperiences) {
        return employeeExperiences?.map(employee => {
            const { Emp_From_Date, Emp_To_Date } = employee;
            const diff = calculateDateDifference(Emp_From_Date, Emp_To_Date);
            return {
                ...employee,
                DateDifference: diff
            };
        });
    }
    const employeeExperiences = formData1?.EmpExperience;
    const updatedEmployeeExperiences = processEmployeeDates(employeeExperiences);
    // console.log(updatedEmployeeExperiences, "return");
    const padArray = (array = [], length) => {
        if (!Array.isArray(array)) {
            throw new TypeError('Expected an array');
        }
        return [...array, ...Array(length - array.length).fill({})];
    };

    const rows = padArray(updatedEmployeeExperiences, 10);






    const languages = formData1?.EmpLang || [];
    const headers = languages.length > 0 ? Object.keys(languages[0]).filter(key => key !== 'Emp_Language') : [];


    console.log(formData1, "formdata1hhhhhhhhhhhhh");






    return (
        <>
            <div className='grid grid-cols-12'>
                <div className='h-[1035px] border-4  p-2 col-span-12 mt-10 ml-4 mr-4'>
                    <div className="grid grid-cols-12 ">
                        <div className='col-span-2'>
                            <Image
                                src={company?.Comp_Logo ? `${process.env.NEXT_PUBLIC_imagepath}${company?.Comp_Logo}` : "/logo.png"}
                                alt="company logo"
                                className="h-16 w-full"
                                width={500}
                                height={64}
                                layout="responsive"
                            />

                        </div>
                        <div className='col-span-6'>
                            <p className='text-b600 uppercase text-center font-bold text-xl'>{company.spl_rem}</p>
                            <p className='text-blue uppercase mt-1 font-semibold pl-2 text-center  text-[15px]'>
                                A Unit Of {company.Comp_Name}
                            </p>
                            <p className=' font-bold mt-1 text-center'>{company?.Right_Head1}</p>
                        </div>
                        <div className='col-span-4 '>
                            <p className='font-bold text-b600 text-end uppercase text-base'>
                                <img
                                    src={Marutilogo || "/maruti.png"}
                                    alt="Company Logo"
                                    className="h-10 w-auto"
                                    onError={(e) => (e.target.style.display = "none")}
                                />
                            </p>
                            <div className="bg-blue-100  border border-blue-500 mt-2 text-blue-700 dark:bg-primary dark:bg-opacity-10  px-2 rounded relative  ml-14">
                                <span className="flex items-center mt-1 justify-center text-[12px] font-medium">For office Use</span>
                                <p className="font-medium mt-1 mb-2 text-[12px]">Serial No. : </p>
                            </div>
                        </div>
                        <div className='col-span-12 mt-2  max-h-32 bg-black text-white font-semibold px-6 text-base '>{company?.Godw_Add1} {company?.Godw_Add2}</div>
                    </div>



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
                                        <div className='col-span-12 text-[14px] font-medium flex'>Name : <p className='underline ml-2'>{formData1?.NAME}</p></div>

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
                    </div>

                    <div className='grid grid-cols-12 -mt-8'>
                        <div className='col-span-12   font-medium text-[14px] mt-2 flex'>Father's Name/Husband: <p className='underline ml-2'>{formData1?.FATHERS_NAME}</p></div>
                        <div className='col-span-12 font-medium mt-2 text-[14px] flex'>City :  <p className='underline ml-2'>{formData1?.CITY1}</p></div>
                        <div className='col-span-12 font-medium mt-1 text-[14px] flex'>Address  : <p className='underline ml-2'>{formData1?.ADDRESS}</p></div>
                        <div className='col-span-6 font-medium mt-1 text-[14px] flex'>Pincode :  <p className='underline ml-2'>{formData1?.PINCODE}</p></div>
                        <div className='col-span-6 font-medium mt-1 text-[14px] flex'>Gender :  <p className='underline ml-2'>{formData1?.GENDER}</p></div>
                        <div className='col-span-6 font-medium mt-1 text-[14px] flex'>Contact No :- <p className='underline ml-2'>{formData1?.MOB_NO}</p></div>
                        <div className='col-span-6 font-medium mt-1 text-[14px] '>Emergency Number</div>
                        <div className='col-span-6 font-medium mt-1 text-[14px]'>DOB :  {formData1?.DOB1}</div>
                        <div className='col-span-6 font-medium mt-1 text-[14px]'>{formData1?.Emgy_No} : {formData1?.Emgy_Mob_No}</div>
                        {/* <div className='col-span-6 font-medium mt-1 text-[14px]'>Marital Status : </div> */}
                        {/* <div className='col-span-6 font-medium mt-1 text-[14px]'>Husbend Number: </div> */}
                        <div className='col-span-6 font-medium mt-1 text-[14px] flex'>Email : <p className='underline ml-2'>{formData1?.EMAIL} </p> </div>
                        {/* <div className='col-span-6 font-medium mt-1 text-[14px]'>Mother Number:</div> */}
                        <div className='col-span-6 font-medium mt-1 text-[14px]'>Age : {age !== null ? age : ''}</div>
                        {/* <div className='col-span-6 font-medium mt-1 text-[14px]'>Wife Number:</div> */}
                        <div className='col-span-6 font-medium mt-1 text-[14px]'>Date of Marriage : {formData1?.DOM} </div>
                        <div className='col-span-6 font-medium mt-1 text-[14px] flex'>Category : <p className='underline ml-2'> {CATEGORYS(formData1.CATEGORY)}</p></div>
                        <div className='col-span-6 font-medium mt-1 text-[14px] flex'>Subcaste : <p className='underline ml-2'>{formData1?.CASTE}</p></div>
                        <div className='col-span-6 font-medium  text-[12px]'>
                            Driving Skill :
                            <div className='flex flex-col mt-1'>
                                <label>
                                    <input
                                        type="checkbox"
                                        value="Two Wheeler"
                                        className='text-[12px]'
                                        checked={DRIVE === "2"}
                                        readOnly
                                    />{" "}
                                    Two Wheeler
                                </label>
                                <label>
                                    <input
                                        type="checkbox"
                                        value="Four Wheeler"
                                        className='text-[12px]'
                                        checked={DRIVE === "4"}
                                        readOnly
                                    />{" "}
                                    Four Wheeler
                                </label>
                                <label>
                                    <input
                                        type="checkbox"
                                        value="Two Wheeler & Four Wheeler"
                                        className='text-[12px]'
                                        checked={DRIVE === "1"}
                                        readOnly
                                    />{" "}
                                    Two Wheeler & Four Wheeler
                                </label>
                                {/* <label>
                                    <input
                                        type="checkbox"
                                        value="Unknown"
                                        className='text-[12px]'
                                        checked={!["2", "4", "1", "0"].includes(DRIVE)} // Check if value is Unknown
                                        readOnly
                                    />{" "}
                                    Unknown
                                </label> */}
                            </div>
                        </div>
                        <div className='col-span-6 font-medium mt-1 text-[14px] flex'>Highest Qualification : <p className='underline ml-2'> {formData1?.HIGH_QUAL}</p></div>

                    </div>

                    <div className='col-span-12 mt-1'>
                        <div className='grid grid-cols-12'>
                            <div className='col-span-12   bg-black text-white font-semibold px-6 text-lg uppercase'>Academic Qualification</div>
                            <div className="col-span-12 font-bold text-lg">
                                <table className="table-auto w-full border border-black">
                                    <thead className="">
                                        <tr>
                                            <th className="border border-black text-[14px] text-wrap whitespace-nowrap px-1 py-1">Grade</th>
                                            <th className="border border-black text-[14px] text-wrap whitespace-nowrap px-1 py-1">Board / University</th>
                                            <th className="border border-black text-[14px] text-wrap whitespace-nowrap ">School / College</th>
                                            <th className="border border-black text-[14px] text-wrap whitespace-nowrap px-1 py-1"> Year Of Passing</th>
                                            <th className="border border-black text-[14px] text-wrap whitespace-nowrap px-1 py-1">Percentage</th>
                                        </tr>
                                    </thead>
                                    <tbody>

                                        {formData1?.EmpEdu && formData1?.EmpEdu.map((item: any, index: any) => (
                                            <tr key={index}>
                                                <td className="border border-black text-[14px] px-1 py-1">{item.Emp_Degree}</td>
                                                <td className="border border-black text-[14px] px-1 py-1">{item.Emp_Board}</td>
                                                <td className="border border-black text-[14px] px-1 py-1">{item.Emp_College}</td>
                                                <td className="border border-black text-[14px] px-1 py-1">{item.Emp_Passing_year}</td>
                                                <td className="border border-black text-[14px] px-1 py-1">{item.Emp_Percentage}</td>

                                            </tr>
                                        ))}

                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                </div>



                <div className='col-span-12'>

                    <div className='h-[1035px] border-4  p-2 col-span-12 mt-10 ml-4 mr-4'>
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

                <div className='h-[1000px] col-span-12 mt-4 ml-4 mr-14 p-2 border-4'>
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
                    <div className="col-span-12 text-lg ">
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
                                {formData1?.EmpNominee && formData1?.EmpNominee.map((item, index) => (
                                    <tr key={index}>
                                        <td className="border border-gray-300 text-[14px]  px-4">{item.Relation}</td>
                                        <td className="border border-gray-300 text-[14px] text-center">{item.Nominee_Name}</td>
                                        <td className="border border-gray-300 text-[14px] text-center">{item.Member_Name}</td>
                                        <td className="border border-gray-300 text-[14px] text-center">{item.Percentage}</td>
                                        <td className="border border-gray-300 text-[14px] text-center">{item.Is_Minor}</td>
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

                <div className='h-[1000px] col-span-12 mt-14 ml-4 mr-4 p-2 border-4'>
                    <div className='col-span-12 mt-2'>
                        <div className="bg-blue-100 border border-blue-500 text-blue-700 dark:bg-primary dark:bg-opacity-10   px-3 py-3 rounded relative w-full ">
                            <div className='grid grid-cols-12'>
                                <div className='col-span-6 text-[12px] font-medium flex gap-x-1'>
                                    <p>Any Type of Disease / Disability : </p>
                                    <label> <input type="checkbox" value="yes" className='text-[12px]' /> YES </label>
                                    <label> <input type="checkbox" value="yes" className='text-[12px]' /> NO </label>
                                </div>
                                <div className='col-span-6 text-[14px] font-medium flex gap-x-1'>
                                    <p>Any Legal Case : </p>
                                    <label> <input type="checkbox" value="yes" className='text-[12px]' /> YES </label>
                                    <label> <input type="checkbox" value="yes" className='text-[12px]' /> NO </label>
                                </div>
                                <div className='col-span-12 mt-1 mb-1' ><hr></hr></div>
                                <div className='col-span-12 text-[14px] mt-1  font-medium flex gap-x-1'>
                                    <p>Any Relation acquaintance With current / Ex - employee of our Company : </p>
                                    <label> <input type="checkbox" value="yes" className='text-[12px]' /> YES </label>
                                    <label> <input type="checkbox" value="yes" className='text-[12px]' /> NO </label>
                                </div>
                                <div className='col-span-12 text-[14px] mt-1 font-medium'>
                                    <p>If yes please Mention Name, Relation & Cont. No. . . . . . . . .  . .  . </p>
                                </div>
                                <div className='col-span-4 text-[14px] mt-1 font-medium'>
                                    <p>Salary Expected : . .  . . . . . . .  </p>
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
                </div>

                <div className='col-span-12' >
                    <div className=' p-3 pl-6 ml-4 border-4 mt-[70px] h-[1000px]  mr-4 grid grid-cols-12'>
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
                        <div className='mt-[150px] uppercase font-bold col-span-12'>
                            Fourth round of interview :
                        </div>
                        <div className='col-span-12  '>
                            <span className='font-bold'>Interviewer Name : </span><span>{getLabelByValue(formData1?.INTR4BY)}</span>
                        </div>
                        <div className='col-span-12   '>
                            <span className='font-bold'>Remark : </span><span>{formData1?.INTR4REMARK}</span>
                        </div>

                        <div className='col-span-12 mt-16'><span className='font-bold'>Designation : </span> </div>
                        <div className='col-span-12 '><span className='font-bold'>Department : </span> </div>
                        <div className='col-span-12 '><span className='font-bold'>Joining Location : </span> </div>
                        <div className='col-span-12 '><span className='font-bold'>Salary : </span> </div>

                        <div className='col-span-2 mb-20 mt-[260px] font-bold'> Status : </div>
                        <div className='col-span-10 mb-20  mt-[260px] font-semibold flex justify-between'>S (select) / P (Pending) / NS (Not Selected) / BGC (Guarantors Verification) </div>
                    </div>
                </div>
            </div>

        </>
    )
}


