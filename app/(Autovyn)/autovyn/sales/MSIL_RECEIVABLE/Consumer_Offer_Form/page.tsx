"use client";
import { useCurrentUser } from '@/app/hooks/use-current-user';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { MdAdd, MdRemove } from 'react-icons/md';
import { Button } from "@/components/ui/button";
import HashloaderComponent from '@/components/Templates/hashloader';
import Swal from 'sweetalert2';
import AinputDate from '@/components/atoms/dateInput';
import AinputDateIndex from '@/components/atoms/dateInputindex';
import useExcelDownload from "@/app/hooks/excel-download";
import { CgSpinner } from 'react-icons/cg';
import FselectMulti from "@/components/atoms/Fselectmulti";

function ModelForm() {
  const user = useCurrentUser();
  const [state, setState] = useState([]);
  const [Models, setModels] = useState([]);
  const [Branches, setBranches] = useState([]);
  const [isClicked, setIsClicked] = useState(false)
  const [formData, setFormData] = useState([]);
  const [result, setresult] = useState([]);
  function getCurrentMonthFirstDate() {
    const today = new Date();
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = 1; // First day of the current month

    // Ensure two-digit formatting for month and day
    if (month < 10) month = "0" + month;
    if (day < 10) day = "0" + day;
    return `${year}-${month}-${day}`;
  }
  function getCurrentMonthLastDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth(); // Current month (0-indexed)

    // Create a date object for the first day of the next month
    const firstDayOfNextMonth = new Date(year, month + 1, 1);

    // Subtract one day to get the last day of the current month
    const lastDate = new Date(firstDayOfNextMonth - 1);

    // Get the day, month, and year
    const lastDay = lastDate.getDate();
    const lastMonth = lastDate.getMonth() + 1; // Months are 0-indexed
    const lastYear = lastDate.getFullYear();

    // Ensure two-digit formatting for month and day
    const formattedMonth = lastMonth < 10 ? '0' + lastMonth : lastMonth;
    const formattedDay = lastDay < 10 ? '0' + lastDay : lastDay;

    return `${lastYear}-${formattedMonth}-${formattedDay}`;
  }
  const firstDayOfCurrentMonth = getCurrentMonthFirstDate();
  const LastDayOfCurrentMonth = getCurrentMonthLastDate();

  const [other, setOther] = useState({
    State: null,
    Date_From: firstDayOfCurrentMonth,
    Date_Upto: LastDayOfCurrentMonth,
    Created_by: user?.name
  })
  useEffect(() => {
    findMaster();
  }, []);

  const findMaster = async () => {
    setIsClicked(true)
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/findMasters`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setModels(response.data.Models);
      setState(response.data.STATE);
      setBranches(response.data.Branches)
      setIsClicked(false)
    } catch (err) {
      console.log(err);
      setIsClicked(false)
    }
  };
  const data = async () => {
    if (other.State == null || other.State == '') {
      Swal.fire({
        icon: "warning",
        title: `Select State`,
        text: " ...",
      });
      return
    }
    setIsClicked(true)
    const State = other?.State?.map((Item) => Item.value)
    const Modl_Grp = other?.Modl_Grp?.map((Item) => Item.value)
    const Branch = other?.Branch?.map((Item) => Item.value)
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/msil_receivable/discountoffer`,
        {
          State: State,
          Date_From: other.Date_From,
          Date_Upto: other.Date_Upto,
          Modl_Grp: Modl_Grp,
          username: user?.name,
          Branch: Branch
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      setFormData(result.data.transformedData)
      setresult(result.data.result)
      setIsClicked(false)

    } catch (err) {
      console.log(err)
      setIsClicked(false)

    }
  };
  const [expandedGroups, setExpandedGroups] = useState([]);
  const toggleExpand = (group) => {
    if (expandedGroups.includes(group)) {
      setExpandedGroups(expandedGroups.filter(item => item !== group));
    } else {
      setExpandedGroups([...expandedGroups, group]);
    }
  };
  const expandAll = () => {
    const allGroups = formData.map(group => group.Model_Group);
    setExpandedGroups(allGroups);
  };
  const collapseAll = () => {
    setExpandedGroups([]);
  };
  const handleInputChange = (groupIndex, modelIndex, field, value) => {
    setFormData(prevData => {
      const updatedData = [...prevData];
      updatedData[groupIndex].models[modelIndex][field] = value;
      return updatedData;
    });
  };
  const handleInputChange1 = (name, value) => {
    setOther((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
  const savedata = async (group, Model_Group) => {
    if (other.State == null || other.State.length == 0) {
      Swal.fire({
        icon: "warning",
        title: `Select Region`,
        text: " ...",
      });
      return
    }

    if (other.Branch == null || other.State.Branch == 0) {
      Swal.fire({
        icon: "warning",
        title: `Select Branch`,
        text: " ...",
      });
      return
    }
    setIsClicked(true)
    const State = other?.State?.map((Item) => Item.value)
    const Branch = other?.Branch?.map((Item) => Item.value)
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/msil_receivable/savediscountoffer`,
        {
          other: other,
          formData: formData,
          group: group,
          State: State,
          Branch: Branch
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      setIsClicked(false)
      setFormData([])
      Swal.fire({
        icon: "success",
        title: `Saved Successfully`,
        text: " ...",
      });
      await data()
      console.log(Model_Group, 'Model_Group')

      setExpandedGroups([Model_Group])

    } catch (err) {
      console.log(err)
      setIsClicked(false)

    }
  };
  const updatedata = async (group, Model_Group) => {
    setIsClicked(true)
    const State = other?.State?.map((Item) => Item.value)
    const Channel = other?.Channel?.map((Item) => Item.value)
    const Year = other?.Year?.map((Item) => Item.value)
    const Branch = other?.Branch?.map((Item) => Item.value)
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/msil_receivable/updatediscountoffer`,
        {
          other: other,
          formData: formData,
          group: group,
          State: State,
          Channel: Channel,
          Year: Year,
          Branch: Branch
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      setFormData([])
      setIsClicked(false)
      Swal.fire({
        icon: "success",
        title: `Updated Successfully`,
        text: " ...",
      });
      await data()
      console.log(Model_Group, 'Model_Group')
      setExpandedGroups([Model_Group])



    } catch (err) {
      console.log(err)
      setIsClicked(false)
    }
  };
  const copyFirstRowToAll = (groupIndex) => {
    setFormData((prevFormData) => {
      const updatedFormData = [...prevFormData];
      const firstRowData = updatedFormData[groupIndex].models[0];
      updatedFormData[groupIndex].models = updatedFormData[groupIndex].models.map((model, idx) => {
        // Only update rows after the first row
        if (idx !== 0) {
          return {
            ...model,
            Offer:firstRowData.Offer,
            Dealer_Share:firstRowData.Dealer_Share,
            MSIL_Share:firstRowData.MSIL_Share,
            Date_From:firstRowData.Date_From,
            Date_Upto:firstRowData.Date_Upto,
            Offer_Type:firstRowData.Offer_Type,
          };
        }
        return model;
      });

      return updatedFormData;
    });
  };
  const copyToAll = () => {
    setFormData((prevFormData) => {
      const updatedFormData = [...prevFormData];
      updatedFormData.forEach(group => {
        group.models = group.models.map((model) => {
          return {
            ...model,
            Date_From: other.Date_From,
            Date_Upto: other.Date_Upto,
          };
        });
      });

      return updatedFormData;
    });

  };
  const RemoveFilter = () => {
    setOther({
      State: null,
      Date_From: "",
      Date_Upto: null,
      Created_by: user?.name
    });
  };
  const columns = [
    {
      Header: 'Model Name',
      accessor: 'Model_Name',  // Corresponds to `model.Model_Name`
    },
    {
      Header: 'Model Code',
      accessor: 'Model_Code',    // Corresponds to `model.Consumer`
    },
    {
      Header: 'Offer',
      accessor: 'Offer',        // Corresponds to `model.Mssf`
    },
    {
      Header: 'Dealer Share',
      accessor: 'Dealer_Share',  // Corresponds to `model.Corporate1`
    },
    {
      Header: 'MSIL Share',
      accessor: 'MSIL_Share',  // Corresponds to `model.Corporate2`
    },
    {
      Header: 'Offer Type',
      accessor: 'Offer_Type',        // Corresponds to `model.Exch`
    },
    {
      Header: 'Date From',
      accessor: 'Date_From',   // Corresponds to `model.scrappage`
    },
    {
      Header: 'Date Upto',
      accessor: 'Date_Upto',  // Corresponds to `model.MeriMaruti`
    },
  ];

  const { handleExcelDownload, isLoading } = useExcelDownload();
  const onclickExceldownload = () => {
    handleExcelDownload(columns, result);
  }


  useEffect(() => {
    const findModel = async () => {
      setIsClicked(true)
      const Region = other?.State?.map((Item) => Item.value)
      const Branch = other?.Branch?.map((Item) => Item.value)
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/msil_receivable/findModelgroup`,
          {
            Branch: Branch,
            Region: Region,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        // setModels(response.data.Models);
        setBranches(response.data.Branches)
        setIsClicked(false)

      } catch (err) {
        console.log(err);
        setIsClicked(false)
      }
    };
    if (other?.Channel) {
      findModel()
    }
  }, [other?.Channel, other?.State])





  return (
    <div className="p-1">
      <div className="mb-2 grid grid-cols-12 gap-2 w-full  ">

        <div className="col-span-12  xl:col-span-9  md:gap-2 flex">
          <FselectMulti
            initialValue={other.State}
            name={"State"}
            option={state}
            handleInputChange={handleInputChange1}
            title="Region"
            errorMsg={!state.length ? "No options Found" : ""}
            isMulti={true}
            setFirst={true}
          />
          <FselectMulti
            initialValue={other.Branch}
            name={"Branch"}
            option={Branches}
            handleInputChange={handleInputChange1}
            title="Branch"
            errorMsg={!Branches.length ? "No options Found" : ""}
            isMulti={true}
            setFirst={true}
          />
          <FselectMulti
            initialValue={other.Modl_Grp}
            name={"Modl_Grp"}
            option={Models}
            handleInputChange={handleInputChange1}
            title="Model Group"
            errorMsg={!Models.length ? "No options Found" : ""}
            isMulti={true}
            setFirst={true}
          />
        </div>
        <div className="col-span-12  xl:col-span-3 md:gap-2 flex">
          <AinputDate
            title="Date From"
            type="date"
            name='Date_From'
            value={other.Date_From}
            handleInputChange={handleInputChange1}
          />
          <AinputDate
            title="Date Upto"
            type="date"
            name='Date_Upto'
            value={other.Date_Upto}
            handleInputChange={handleInputChange1}
          />
          <Button variant={"outline"} className='mt-6' onClick={data} >
            Show
          </Button>
        </div>
      </div>
      <div className="mb-2 grid grid-cols-12 gap-2 w-full  ">
        <div className="col-span-4 md:gap-2"></div>
        <div className="col-span-8 md:gap-1 flex justify-end">
          <Button variant={"print"} className='mt-6' onClick={copyToAll} size={"sm"}>
            Copy Dates  to All
          </Button>
          <Button variant={"save"} className='mt-6 mx-4' onClick={expandAll} size={"sm"}>
            Expand All
          </Button>
          <Button variant={"update"} className='mt-6 mx-4' onClick={collapseAll} size={"sm"}>
            Collapse All
          </Button>
          <Button variant={"print"} className='mt-6 mx-4' onClick={RemoveFilter} size={"sm"}>
            Remove Filter
          </Button>
          <Button className=" mt-6 mx-4" onClick={onclickExceldownload} variant={"print"}
            size={"sm"}
            disabled={isLoading}
          >
            {isLoading ? (
              <CgSpinner className="animate-spin text-xl mx-auto text-white" /> // Spinner icon
            ) : (
              'Export to Excel'
            )}
          </Button>
        </div>
      </div>


      {/* Model Groups */}
      {formData.map((group, index) => (
        <div key={index} className="mb-4">
          {/* Collapsible Header */}
          <div
            onClick={() => toggleExpand(group.Model_Group)}
            className={`cursor-pointer bg-white dark:bg-input p-2 flex justify-between items-center ${expandedGroups.includes(group.Model_Group) ? 'rounded-t border-t border-l border-r' : 'rounded border'}`}
          >
            <h2 className="font-semibold flex">
              <span>{group.Model_Group_Name}</span>
              {expandedGroups.includes(group.Model_Group) ? (
                <MdRemove className="w-5 h-5 text-gray-600 mt-0.5" />
              ) : (
                <MdAdd className="w-5 h-5 text-gray-600 mt-0.5" />
              )}
            </h2>
            {group?.models[0]?.UTD && (
              <Button variant={"update"} className='' size={"sm"} onClick={() => updatedata(group, group.Model_Group)} >
                Update
              </Button>
            )}
          </div>
          {expandedGroups.includes(group.Model_Group) && (
            <div className={`p-3 bg-gray-100 border border-gray-300 rounded-b w-full overflow-x-scroll overflow-y-hidden`}>
              <Button variant={"outline"} onClick={() => copyFirstRowToAll(index)} size={"sm"}>
                Copy First Row to All
              </Button>
              {group?.models?.map((model, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 w-full ">
                  <div className='col-span-3'>
                    <label className='whitespace-nowrap text-ellipsis text-xs'>
                      Model Name
                    </label>
                    <input
                      className="flex h-8 w-full text-xs  rounded-md dark:bg-input  bg-white px-3 py-1  shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                      type='text' value={model.Model_Name} readOnly />
                  </div>
                  <div className='col-span-9 w-full gap-x-2 flex'>
                    <div className="">
                      <label className='whitespace-nowrap text-ellipsis text-xs'>Offer </label>
                      <input type='number' className="flex h-8 w-full text-xs rounded-md dark:bg-input bg-white px-3 py-1  shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        value={model.Offer || 0}
                        onChange={(e) =>
                          handleInputChange(index, idx, 'Offer', e.target.value)
                        }
                      />
                    </div>
                    <div className="">
                      <label className='whitespace-nowrap text-ellipsis text-xs'>Dealer Share </label>
                      <input type='number' className="flex h-8 w-full text-xs rounded-md dark:bg-input bg-white px-3 py-1  shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        value={model.Dealer_Share || 0}
                        onChange={(e) =>
                          handleInputChange(index, idx, 'Dealer_Share', e.target.value)
                        }
                      />
                    </div>
                    <div className="">
                      <label className='whitespace-nowrap text-ellipsis text-xs'>MSIL Share </label>
                      <input type='number' className="flex h-8 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-xs shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        value={model.MSIL_Share || 0}
                        onChange={(e) =>
                          handleInputChange(index, idx, 'MSIL_Share', e.target.value)
                        }
                      />
                    </div>
                    <div className="">
                      <label className='whitespace-nowrap text-ellipsis text-xs'>Offer_Type</label>
                      <input disabled type='text' className="flex h-8 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-xs shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        value={model.Offer_Type || ''}
                        onChange={(e) =>
                          handleInputChange(index, idx, 'Offer_Type', e.target.value)
                        }
                      />
                    </div>
                    <div className="">
                      <AinputDateIndex
                        title="Date From"
                        type="date"
                        name='Date_From'
                        value={model.Date_From}
                        handleInputChange={handleInputChange}
                        index={index}
                        idx={idx}
                      />
                    </div>
                    <div className="">
                      <AinputDateIndex
                        title="Date Upto"
                        type="date"
                        name='Date_Upto'
                        value={model.Date_Upto}
                        handleInputChange={handleInputChange}
                        index={index}
                        idx={idx}
                      />
                    </div>

                  </div>
                </div>
              ))}
              <div className="py-2"></div>
            </div>
          )}
        </div>
      ))}
      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
}

export default ModelForm;
