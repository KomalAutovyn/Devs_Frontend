"use client"
import { useCurrentUser } from '@/app/hooks/use-current-user';
import HashloaderComponent from '@/components/Templates/hashloader';
import MediumTitle from '@/components/atoms/MediumTitle';
import { Button } from '@/components/ui/button';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { FaUsers } from 'react-icons/fa';
import { MdDelete, MdEditDocument, MdNoteAdd } from 'react-icons/md';
import Swal from 'sweetalert2';

import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectItem } from "@/components/ui/select";
import Eselect from '@/components/atoms/Eselect';
import { Wallet } from 'lucide-react';

export default function Home() {
  const user = useCurrentUser();
  function showSideAlert(message, type) {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 5000,
      timerProgressBar: true,
      customClass: {
        container: "side-alert-container",
        popup: `side-alert-${type}`,
        title: "side-alert-title",
        icon: "side-alert-icon",
      },
    });

    Toast.fire({
      icon: type,
      title: message,
    });
  }
  const maindata = [
    { Field_Name: 'DESCRIPTION', Field_Type: 'TEXT', Field_Req: 1, Field_Attr: 1 },
    { Field_Name: 'LOCATION', Field_Type: 'TEXT', Field_Req: 1, Field_Attr: 1 },
    { Field_Name: 'RATE', Field_Type: 'NUMBER', Field_Req: 1, Field_Attr: null },
    { Field_Name: 'QTY', Field_Type: 'NUMBER', Field_Req: 1, Field_Attr: null },
    { Field_Name: 'AMOUNT', Field_Type: 'NUMBER', Field_Req: 1, Field_Attr: 1 },
  ];
  const [TemplateName, setTemplateName] = useState();
  const [btnBlock, setbtnBlock] = useState(true);
  const [editTemp, seteditTemp] = useState({});
  const [templates, setTemplates] = useState([]);
  const [loader, setloader] = useState(false);
  const [budgetData, setBudgetData] = useState({
    templateName: "",
    YearlyBudget: 0.00,
    budgets: Array.from({ length: 12 }, () => 0),
  });

  useEffect(() => {
    tabledataapi();
  }, [])
  const tabledataapi = async () => {
    setloader(true);
    try {
      const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/Alltemplates`,
        {
          EMPCODE: user?.EMPCODE
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data.data)
      setTemplates(result.data.data)
      setTimeout(() => {
        setloader(false);
      }, 700);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }
  const saveExpenseTemplate = async () => {
    setloader(true);

    // if (TemplateName?.trim() == '' || TemplateName == undefined) {
    //   showSideAlert("Template Name can not be Empty", 'warning');
    //   setTimeout(() => {
    //     setloader(false);
    //   }, 700);
    //   return;
    // }
    // if (validation) {
    //   showSideAlert(validation, 'warning');
    //   setTimeout(() => {
    //     setloader(false);
    //   }, 700);
    //   return;
    // }
    try {
      const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/SaveBudget`,
        { ...budgetData, Year_: dates.YEAR, templateName: editTemp.id, CreatedBy: user?.id },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      cretaeNew();
      setTimeout(() => {
        setloader(false);
      }, 700);
      showSideAlert("Template saved", 'success');
      setBudgetData({
        templateName: "",
        YearlyBudget: 0.00,
        budgets: Array.from({ length: 12 }, () => null)
      });
    } catch (error) {
      setTimeout(() => {
        setloader(false);
      }, 700);

      showSideAlert(error?.response?.data?.Message || "Error Saving data", 'warning');
      console.error("Error fetching data:", error);
    }
  }


  const handleEditClick = async (template, Year_) => {
    setloader(true);
    console.log(template)
    if(!template?.id)return
    try {
      const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/EditTemplateBudget`,
        {
          template, Created_By: user?.id, EMPCODE: user?.EMPCODE, Year_
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      const templateBudget = result.data.data[0];

      setBudgetData({
        templateName: templateBudget?.template_id || "",
        budgets: [
          templateBudget?.AprilBudget || 0,
          templateBudget?.MayBudget || 0,
          templateBudget?.JuneBudget || 0,
          templateBudget?.JulyBudget || 0,
          templateBudget?.AugustBudget || 0,
          templateBudget?.SeptemberBudget || 0,
          templateBudget?.OctoberBudget || 0,
          templateBudget?.NovemberBudget || 0,
          templateBudget?.DecemberBudget || 0,
          templateBudget?.JanuaryBudget || 0,
          templateBudget?.FebruaryBudget || 0,
          templateBudget?.MarchBudget || 0,
        ],
        YearlyBudget: templateBudget?.YearlyBudget ? templateBudget?.YearlyBudget : 0
      });
      console.log(result.data.data)
      console.log(result.data.temlatename)
      setbtnBlock(false)
      setTemplateName(result.data.temlatename);

      seteditTemp(template)
      setTimeout(() => {
        setloader(false);
      }, 700);
      // setTemplates(result.data.data)
    } catch (error) {
      setTimeout(() => {
        setloader(false);
      }, 700);
      console.error("Error fetching data:", error);
    }
  };

  const cretaeNew = () => {
    setloader(true);
    seteditTemp({})
    setTemplateName('')
    setbtnBlock(true);
    setTimeout(() => {
      setloader(false);
    }, 700);
  };


  const getCurrentFinancialYear = () => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const financialYearStartMonth = 3; // April (0-indexed)
    if (currentDate.getMonth() < financialYearStartMonth) {
      return currentYear - 1;
    }
    return currentYear;
  };
  const generateFinancialYearsArray = () => {
    const currentYear = getCurrentFinancialYear();
    const financialYears = [];

    for (let i = 0; i < 5; i++) {
      const startYear = currentYear - i;
      const endYear = startYear + 1;
      financialYears.push({
        value: `${startYear}`,
        label: `${startYear}-${endYear}`,
      });
    }

    return financialYears;
  };
  const yearoptions = generateFinancialYearsArray();

  const months = [
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
    "January",
    "February",
    "March",
  ];
  const [dates, setDates] = useState({
    MONTH: new Date().getMonth() + 1,
    YEAR: new Date().getFullYear() - 1,
    region: null,
    location: null,
    department: null,
    budgets: null
  });
  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const calculateYearlyBudget = (budgets) => {
    return budgets.reduce((total, monthBudget) => total + monthBudget, 0);
  };
  const handleBudgetChange = (index, value) => {
    let newBudgets = [...budgetData.budgets];
    console.log('asdklsdjlaksdj',index)
    if (index == 'YearlyBudget') {
      newBudgets = Array.from({ length: 12 }, () => value / 12)
    }
    newBudgets[index] = parseFloat(value) || 0;
    const yearlyBudget = calculateYearlyBudget(newBudgets);
    setBudgetData({ ...budgetData, budgets: newBudgets, YearlyBudget: yearlyBudget });
    handleDateChange("budgets", yearlyBudget);
  };
  useEffect(() => {
    handleEditClick(editTemp, dates.YEAR)
  }, [dates.YEAR])
  return (
    <div className="w-full">
      <div className="rounded-lg bg-white shadow-md dark:bg-dark px-6 py-2">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className={`flex animate-fade-right animate-once animate-ease-linear`}>
            <Wallet className="w-8 h-8 text-green-500 mt-1" size={30} title="Expense Management" />
            <MediumTitle text="Expense Budget" />

          </div>
          <div className='gap-x-2'>
            <Button
              disabled={btnBlock ? true : false}
              type="button"
              variant={"save"}
              onClick={cretaeNew}
            >
              Create New
            </Button>

            <Button variant={"print"} onClick={() => history.back()} className='ml-2'>
              Back
            </Button>
          </div>
        </div>
      </div>
      <div className='grid grid-cols-12 relative'>
        <div className="mt-1 col-span-12 w-full md:flex justify-start gap-4">
          <div className='md:w-1/2 h-[560px] rounded-lg mt-3 dark:bg-primary dark:bg-opacity-10 shadow-xl p-3 flex flex-col'>
            <div className='rounded-lg bg-white shadow-md dark:bg-dark px-6 py-2'>
              <MediumTitle text="Existing template list" />
            </div>
            <div className='flex-1 overflow-y-auto'>
              <ul>
                {templates.map((template, index) => (
                  <li
                    key={template.id}
                    className={`flex mt-2 justify-between items-center p-2 w-full px-3 py-1 text-sm shadow-md transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300 
                  ${editTemp?.id === template.id ? 'bg-[#fcd34d] dark:bg-[#fcd34d]' : 'dark:bg-input bg-white'}`}
                  >
                    <div>
                      <h6 className="text-lg font-semibold">{`${index + 1}. ${template.name}`}</h6>
                    </div>
                    <div className='flex justify-center w-2/12'>
                      <MdEditDocument onClick={() => handleEditClick(template, dates.YEAR)} className='cursor-pointer h-6 w-1/2 text-primary' />
                      {/* <MdDelete type="button" className='cursor-pointer h-6 w-1/2 text-exit' onClick={() => deleteTemplate(template)} /> */}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className='md:w-1/2  overflow-x-scroll mt-3  rounded-lg dark:bg-primary dark:bg-opacity-10 shadow-xl p-3'>
            <div className='w-full'>
              <div className='flex justify-between items-center rounded-lg bg-white shadow-md dark:bg-dark px-6 py-2'>
                <MediumTitle text="Monthly Budget Input" />
                <div className="flex gap-x-2 pr-4">
                  <Button
                    // disabled={btnBlock ? false : true}
                    type="button"
                    variant={"save"}
                    onClick={saveExpenseTemplate}
                  >
                    Save
                  </Button>
                </div>
              </div>


              <Card className="p-4 ">
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-1">
                    <div>
                      <Eselect
                        initialValue={dates.YEAR?.toString()}
                        option={yearoptions}
                        title={"YEAR"}
                        name={"YEAR"}
                        h={9}
                        handleInputChange={handleDateChange}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Yearly Budget
                      </label>
                      <input
                        type="number"
                        value={budgetData.YearlyBudget}
                        onChange={(e) => handleBudgetChange("YearlyBudget", e.target.value)}
                        placeholder='Yearly Budget'
                        required
                        className="flex h-9 w-full border-solid border-b-2 border-primary dark:bg-input bg-white px-3 text-sm shadow-md transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-x-2">
                    {months.map((month, index) => (
                      <div key={index}>
                        <label className="block text-sm font-medium mb-1">
                          {month} Budget
                        </label>
                        <input
                          type="number"
                          value={budgetData.budgets[index]}
                          onChange={(e) => handleBudgetChange(index, e.target.value)}
                          placeholder='Enter Template Name'
                          required
                          className="flex h-9 w-full border-solid border-b-2 border-primary dark:bg-input bg-white px-3 text-sm shadow-md transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* <input
                type="text"
                value={TemplateName}
                onChange={(e) => handleColumnChange2(e.target.value)}
                placeholder='Enter Template Name'
                required
                className="flex h-9 w-full mt-3 border-solid border-b-2 border-primary dark:bg-input bg-white px-3 py-1 text-sm shadow-md transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              />
              {columns.map((column, index) => (
                <div key={index} className={`flex justify-between gap-3 mt-2 ${animationClass}`}>

                  <input
                    type="text"
                    value={column.Field_Name}
                    onChange={(e) => handleColumnChange(index, 'Field_Name', e.target.value)}
                    placeholder={`Column ${index + 1}`}
                    required
                    className="flex h-9 w-full dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    disabled={column?.Field_Attr ? true : false}
                  />
                  <select
                    value={column.Field_Type}
                    onChange={(e) => handleColumnChange(index, 'Field_Type', e.target.value)}
                    disabled={column?.Field_Attr ? true : false}
                    className="flex h-9 w-full dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                  >
                    <option value="TEXT">Text</option>
                    <option value="NUMBER">Number</option>
                    <option value="DOC">Document</option>
                    <option value="DATE">Date</option>
                  </select>
                  <select
                    value={column.Field_Req}
                    onChange={(e) => handleColumnChange(index, 'Field_Req', e.target.value)}
                    disabled={column?.Field_Attr ? true : false}
                    className="flex h-9 w-full dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                  >
                    <option value={0}>Optional</option>
                    <option value={1}>Required</option>
                  </select>

                  <div className='flex justify-center w-full'>
                    <MdNoteAdd type="button" className='cursor-pointer h-6 w-full my-auto text-save' onClick={() => addColumn(index)} />
                    {column?.Field_Attr == 1 ? (
                      <MdDelete type="button" className='cursor-not-allowed  h-6 w-full my-auto ' />
                    ) : (
                      <MdDelete type="button" className='cursor-pointer h-6 w-full text-exit my-auto' onClick={() => deleteColumn(index)} />
                    )}

                  </div>

                </div>
              ))} */}
            </div>
            {/* <button onClick={() => console.log(columns)} className="bg-blue-500 text-white py-2 px-4 rounded">
              Log Data
            </button> */}
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={loader} />
    </div>
  );
}
