"use client";
import { useCurrentUser } from '@/app/hooks/use-current-user';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { MdAdd, MdRemove } from 'react-icons/md';
import { Button } from "@/components/ui/button";
import HashloaderComponent from '@/components/Templates/hashloader';
import Swal from "sweetalert2";
import AinputDate from '@/components/atoms/dateInput';
import AinputDateIndex from '@/components/atoms/dateInputindex';
import useExcelDownload from "@/app/hooks/excel-download";
import { CgSpinner } from 'react-icons/cg';
import FselectMulti from "@/components/atoms/Fselectmulti";
import Ainput from '@/components/atoms/Input';




function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3000,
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
function ModelForm() {
    const user = useCurrentUser();
    const [state, setState] = useState([]);
    const [Models, setModels] = useState([]);
    const [Branches, setBranches] = useState([]);
    const [Channel, setChannel] = useState([]);
    const [Year, setYear] = useState([
        { value: '2023', label: '2023' },
        { value: '2024', label: '2024' },
        { value: '2025', label: '2025' },
    ]);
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
        Valid_From: firstDayOfCurrentMonth,
        Valid_Upto: LastDayOfCurrentMonth,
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
            setChannel(response.data.Channel)
            setBranches(response.data.Branches1)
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
        // setFormData([])
        const State = other?.State?.map((Item) => Item.value)
        const Modl_Grp = other?.Modl_Grp?.map((Item) => Item.value)
        const Channel = other?.Channel?.map((Item) => Item.value)
        const Year = other?.Year?.map((Item) => Item.value)
        const Branch = other?.Branch?.map((Item) => Item.value)
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/discount/discountoffer`,
                {
                    State: State,
                    Valid_From: other.Valid_From,
                    Valid_Upto: other.Valid_Upto,
                    Modl_Grp: Modl_Grp,
                    Channel: Channel,
                    Year: Year,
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
        const confirmed = await Swal.fire({
            icon: "warning",
            title: `Save Discount Offer`,
            text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
            confirmButtonText: "OK",
            cancelButtonText: "Cancel",
            showCancelButton: true,
        });
    
        if (confirmed.isConfirmed) {
            if (other.State == null || other.State.length == 0) {
                Swal.fire({
                    icon: "warning",
                    title: `Select Region`,
                    text: " ...",
                });
                return;
            }
    
            if (other.Branch == null || other.State.Branch == 0) {
                Swal.fire({
                    icon: "warning",
                    title: `Select Branch`,
                    text: " ...",
                });
                return;
            }
            
            // setIsClicked(true);
            const State = other?.State?.map((Item) => Item.value);
            const Channel = other?.Channel?.map((Item) => Item.value);
            const Year = other?.Year?.map((Item) => Item.value);
            const Branch = other?.Branch?.map((Item) => Item.value);
    
            try {
                const result = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/discount/savediscountoffer`,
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
                            compcode: user?.Comp_Code,
                            name: user?.name,
                            token: user?.email
                        },
                    }
                );
    
                setIsClicked(false);
                setFormData([]);
                Swal.fire({
                    icon: "success",
                    title: "Saved Successfully",
                    text: "Discount offer saved successfully.",
                });
                await data();
                console.log(Model_Group, 'Model_Group');
    
                setExpandedGroups([Model_Group]);
            } catch (err) {
                console.log(err);
                setIsClicked(false);
            }
        }
    };
    


 const updatedata = async (group, Model_Group) => {
    const confirmed = await Swal.fire({
        icon: "warning",
        title: `Update Discount Offer`,
        text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
        confirmButtonText: "OK",
        cancelButtonText: "Cancel",
        showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
        if (!group) {
            showSideAlert("Please select a group", "error");
            return;
        }
        if (!formData || formData.length === 0) {
            showSideAlert("Form data is empty", "error");
            return;
        }
        if (!other?.State || other?.State.length === 0) {
            showSideAlert("Please select at least one state", "error");
            return;
        }

        setIsClicked(true);
        const State = other?.State?.map((Item) => Item.value);
        const Channel = other?.Channel?.map((Item) => Item.value);
        const Year = other?.Year?.map((Item) => Item.value);
        const Branch = other?.Branch?.map((Item) => Item.value);

        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/discount/updatediscountoffer`,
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
                        compcode: user?.Comp_Code,
                        name: user?.name,
                        token: user?.email
                    },
                }
            );

            
                Swal.fire({
                    icon: "success",
                    title: "Updated Successfully",
                    text: "Discount offer updated successfully.",
                });
            

            setFormData([]);
            setExpandedGroups([Model_Group]);
            await data();
        } catch (err) {
            console.error("Error:", err);
            showSideAlert("An error occurred while updating. Please try again.", "error");
        }
        setIsClicked(false);
    }
};



    useEffect(() => {
        const findModel = async () => {
            setIsClicked(true)
            const Region = other?.State?.map((Item) => Item.value)
            const Channel = other?.Channel?.map((Item) => Item.value)
            try {
                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/discount/findModelgroup`,
                    {
                        Channel: Channel,
                        Region: Region,
                    },
                    {
                        headers: {
                            compcode: user?.Comp_Code,name:user?.name,
                        },
                    }
                );
                setModels(response.data.Models);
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
    const copyFirstRowToAll = (groupIndex) => {
        setFormData((prevFormData) => {
            const updatedFormData = [...prevFormData];
            const firstRowData = updatedFormData[groupIndex].models[0];

            updatedFormData[groupIndex].models = updatedFormData[groupIndex].models.map((model, idx) => {
                // Only update rows after the first row
                if (idx !== 0) {
                    return {
                        ...model,
                        Consumer: firstRowData.Consumer,
                        Exch: firstRowData.Exch,
                        Mssf: firstRowData.Mssf,
                        Corporate1: firstRowData.Corporate1,
                        Corporate2: firstRowData.Corporate2,
                        MI_Date: firstRowData.MI_Date,
                        MI_Date_Upto: firstRowData.MI_Date_Upto,
                        Valid_From: firstRowData.Valid_From,
                        Valid_Upto: firstRowData.Valid_Upto,
                        MarutiEmp: firstRowData.MarutiEmp,
                        MeriMaruti: firstRowData.MeriMaruti,
                        scrappage: firstRowData.scrappage,
                        Rips: firstRowData.Rips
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
                        MI_Date: other.MI_Date,
                        MI_Date_Upto: other.MI_Date_Upto,
                        Valid_From: other.Valid_From,
                        Valid_Upto: other.Valid_Upto,
                    };
                });
            });

            return updatedFormData;
        });

    };
    const RemoveFilter = () => {
        setOther({
            State: null,
            Valid_From: "",
            Valid_Upto: null,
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
            accessor: 'Model_Code',  // Corresponds to `model.Model_Code`
        },
        {
            Header: 'Consumer',
            accessor: 'Consumer',    // Corresponds to `model.Consumer`
        },
        {
            Header: 'Rips Support',
            accessor: 'Rips',    // Corresponds to `model.Rips`
        },
        {
            Header: 'Mssf',
            accessor: 'Mssf',        // Corresponds to `model.Mssf`
        },
        {
            Header: 'ISL',
            accessor: 'Corporate1',  // Corresponds to `model.Corporate1`
        },
        {
            Header: 'Rmk',
            accessor: 'Corporate2',  // Corresponds to `model.Corporate2`
        },
        {
            Header: 'Exchange',
            accessor: 'Exch',        // Corresponds to `model.Exch`
        },
        {
            Header: 'Scrappage',
            accessor: 'scrappage',   // Corresponds to `model.scrappage`
        },
        {
            Header: 'Meri Maruti Meri Shaan',
            accessor: 'MeriMaruti',  // Corresponds to `model.MeriMaruti`
        },
        {
            Header: 'Maruti Employee Scheme',
            accessor: 'MarutiEmp',   // Corresponds to `model.MarutiEmp`
        },
        {
            Header: 'Retail From',
            accessor: 'Valid_From',  // Corresponds to `model.Valid_From`
        },
        {
            Header: 'Retail Upto',
            accessor: 'Valid_Upto',  // Corresponds to `model.Valid_Upto`
        },
        {
            Header: 'MI Date From',
            accessor: 'MI_Date',     // Corresponds to `model.MI_Date`
        },
        {
            Header: 'MI Date Upto',
            accessor: 'MI_Date_Upto', // Corresponds to `model.MI_Date_Upto`
        }
    ];

    const { handleExcelDownload, isLoading } = useExcelDownload();
    const onclickExceldownload = () => {
        handleExcelDownload(columns, result);
    }
    const [has, sethas] = useState(false)
    const handleclick = () => {
        sethas(!has)
    }

    return (//correct
        <div className="p-1"> 
            <div className="mb-2 grid grid-cols-12 gap-2 w-full  ">
                <div className="col-span-12  xl:col-span-2  md:gap-2 flex z-50">
                    <FselectMulti
                        initialValue={other.Year}
                        name={"Year"}
                        option={Year}
                        handleInputChange={handleInputChange1}
                        title="Manufacturing Year"
                        errorMsg={!Year.length ? "No options Found" : ""}
                        isMulti={true}
                        setFirst={true}
                    />
                </div>
                <div className="col-span-12  xl:col-span-10  md:gap-2 flex z-50">
                    <FselectMulti
                        initialValue={other.Channel}
                        name={"Channel"}
                        option={Channel}
                        handleInputChange={handleInputChange1}
                        title="Segment"
                        errorMsg={!Channel.length ? "No options Found" : ""}
                        isMulti={true}
                        setFirst={true}
                        
                    />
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
                        title="City"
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
                    {/* <SelectSearch
                        title={"State"}
                        name={"State"}
                        selectedValue={other.State}
                        options={state}
                        handleInputChange={handleInputChange1}
                    /> */}
                </div>
                <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex z-30">
                    <Ainput
                        title="Retail From"
                        type="date"
                        name='Valid_From'
                        value={other.Valid_From}
                        handleInputChange={handleInputChange1}
                    />
                    <Ainput
                        title="Retail Upto"
                        type="date"
                        name='Valid_Upto'
                        value={other.Valid_Upto}
                        handleInputChange={handleInputChange1}
                    />
                    <Ainput
                        title="Mi From"
                        type="date"
                        name='MI_Date'
                        value={other.MI_Date}
                        handleInputChange={handleInputChange1}
                    />
                    <Ainput
                        title="Mi Upto"
                        type="date"
                        name='MI_Date_Upto'
                        value={other.MI_Date_Upto}
                        handleInputChange={handleInputChange1}
                    />
                    <Button variant={"outline"} className='mt-6' onClick={data} >
                        Show
                    </Button>
                </div>
            </div>
            <div className="mb-2 grid grid-cols-12 gap-2 w-full sticky top-0 bg-white dark:bg-input rounded-lg shadow-md h-fit z-20">
                <div className="col-span-4 md:gap-2"></div>
                <div className="col-span-8 flex flex-wrap justify-end md:gap-1">
                    <Button variant={"print"} className='mt-3 ' onClick={copyToAll} size={"sm"}>
                        Copy Dates  to All
                    </Button>
                    <Button variant={"save"} className='mt-3' onClick={expandAll} size={"sm"}>
                        Expand All
                    </Button>
                    <Button variant={"update"} className='mt-3' onClick={collapseAll} size={"sm"}>
                        Collapse All
                    </Button>
                    <Button variant={"print"} className='mt-3' onClick={RemoveFilter} size={"sm"}>
                        Remove Filter
                    </Button>
                    <Button className=" mt-3" onClick={onclickExceldownload} variant={"print"}
                        size={"sm"}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <CgSpinner className="animate-spin text-xl mx-auto text-white" /> // Spinner icon
                        ) : (
                            'Export to Excel'
                        )}
                    </Button>
                    {user?.role1.includes('7.1.1') && (
                        <Button variant={"save"} className='mt-3 mx-2 mb-2' onClick={handleclick} size={"sm"}>
                            click to Update Offers
                        </Button>
                    )}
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
                        {has && (
                            <>
                                {group?.models[0]?.UTD && (
                                    <Button variant={"update"} className='' size={"sm"} onClick={() => updatedata(group, group.Model_Group)} >
                                        Update
                                    </Button>
                                )}
                                {!group?.models[0]?.UTD && (
                                    <Button variant={"save"} className='' size={"sm"} onClick={() => savedata(group, group.Model_Group)} >
                                        Save
                                    </Button>
                                )}
                            </>
                        )
                        }
                    </div>
                    {expandedGroups.includes(group.Model_Group) && (
                        <div className={`p-1 bg-gray-100 border border-gray-300 rounded-b w-full overflow-x-scroll overflow-y-hidden`}>
                            <Button variant={"outline"} onClick={() => copyFirstRowToAll(index)} size={"sm"}>
                                Copy First Row to All
                            </Button>
                            {group?.models?.sort((a, b) => a.Seq_No - b.Seq_No).map((model, idx) => (
                                <div key={idx} className="grid grid-cols-12 gap-2 w-full ">
                                    <div className="col-span-1">
                            <label className='whitespace-nowrap text-ellipsis text-xs'>
                                Model Code
                            </label>
                            <input
                                className="flex h-8 w-full text-xs rounded-md dark:bg-input bg-white px-3 py-1  shadow-sm transition-colors file:border-0 
                                file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500
                                 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950
                                  disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 
                                  dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                type='text' value={model.Model_Code} readOnly />
                        </div>
                                    <div className='col-span-3'>
                                        <label className='whitespace-nowrap text-ellipsis text-xs'>
                                            Model Name
                                        </label>
                                        <input
                                            className="flex h-8 w-full text-xs rounded-md dark:bg-input
                                             bg-white px-3 py-1  shadow-sm transition-colors file:border-0 file:bg-transparent
                                              file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none 
                                              focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed
                                               disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 
                                               
                                               dark:focus-visible:ring-slate-300 hover:bg-white dark:hover:bg-gray-700
                                               hover:shadow-lg hover:scale-110 "
                                            type='text' value={model.Model_Name} readOnly   />
                                    </div>

                                    

                        
                                    <div className='col-span-5 gap-x-2 flex'>

                                    
                                        <div className="">
                                            <label className='whitespace-nowrap text-ellipsis text-xs'>Consumer </label>
                                            <input type='number' className="flex h-8 w-full text-xs rounded-md dark:bg-input bg-white px-3 py-1  shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                                value={model.Consumer || ''}
                                                onChange={(e) =>
                                                    handleInputChange(index, idx, 'Consumer', e.target.value)
                                                }
                                            />
                                        </div>
                                        <div className="">
                                            <label className='whitespace-nowrap text-ellipsis text-xs'>Rips Support </label>
                                            <input type='number' className="flex h-8 w-full text-xs rounded-md dark:bg-input bg-white px-3 py-1  shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                                value={model.Rips || ''}
                                                onChange={(e) =>
                                                    handleInputChange(index, idx, 'Rips', e.target.value)
                                                }
                                            />
                                        </div>
                                        <div className="">
                                            <label className='whitespace-nowrap text-ellipsis text-xs'>Mssf </label>
                                            <input type='number' className="flex h-8 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-xs shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300" value={model.Mssf || ''}
                                                onChange={(e) =>
                                                    handleInputChange(index, idx, 'Mssf', e.target.value)
                                                }
                                            />
                                        </div>
                                        <div className="">
                                            <label className='whitespace-nowrap text-ellipsis text-xs'>ISL</label>
                                            <input type='number' className="flex h-8 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-xs shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300" value={model.Corporate1 || ''}
                                                onChange={(e) =>
                                                    handleInputChange(index, idx, 'Corporate1', e.target.value)
                                                }
                                            />
                                        </div>
                                        <div className="">
                                            <label className='whitespace-nowrap text-ellipsis text-xs'>Rmk</label>
                                            <input type='number' className="flex h-8 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-xs shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300" value={model.Corporate2 || ''}
                                                onChange={(e) =>
                                                    handleInputChange(index, idx, 'Corporate2', e.target.value)
                                                } />
                                        </div>
                                        <div className="">
                                            <label className='whitespace-nowrap text-ellipsis text-xs'>Exchange </label>
                                            <input type='number' className="flex h-8 w-full text-xs  rounded-md dark:bg-input bg-white px-3 py-1  shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300" value={model.Exch || ''}
                                                onChange={(e) =>
                                                    handleInputChange(index, idx, 'Exch', e.target.value)
                                                }
                                            />
                                        </div>

                                        <div className="">
                                            <label className='whitespace-nowrap text-ellipsis text-xs'>Scrappage</label>
                                            <input type='number' className="flex h-8 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-xs shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                                value={model.scrappage || ''}
                                                onChange={(e) =>
                                                    handleInputChange(index, idx, 'scrappage', e.target.value)
                                                } />
                                        </div>
                                        {/* <div className="">
                                            <label className='whitespace-nowrap text-ellipsis text-xs'>Meri Maruti Meri Shaan</label>
                                            <input type='number' className="flex h-8 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-xs shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                                value={model.MeriMaruti || ''}
                                                onChange={(e) =>
                                                    handleInputChange(index, idx, 'MeriMaruti', e.target.value)
                                                } />
                                        </div>
                                        <div className="">
                                            <label className='whitespace-nowrap text-ellipsis text-xs'>Maruti Employee Scheme</label>
                                            <input type='number' className="flex h-8 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-xs shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                                value={model.MarutiEmp || ''}
                                                onChange={(e) =>
                                                    handleInputChange(index, idx, 'MarutiEmp', e.target.value)
                                                } />
                                        </div> */}
                                    </div>
                                    <div className='col-span-3 gap-x-2 flex '>
                                        <AinputDateIndex
                                            title="Retail From"
                                            type="date"
                                            name='Valid_From'
                                            value={model.Valid_From}
                                            handleInputChange={handleInputChange}
                                            index={index}
                                            idx={idx}
                                        />
                                        <AinputDateIndex
                                            title="Retail Upto"
                                            type="date"
                                            name='Valid_Upto'
                                            value={model.Valid_Upto}
                                            handleInputChange={handleInputChange}
                                            index={index}
                                            idx={idx}
                                        />
                                        <AinputDateIndex
                                            title="MI Date From"
                                            type="date"
                                            name='MI_Date'
                                            value={model.MI_Date}
                                            handleInputChange={handleInputChange}
                                            index={index}
                                            idx={idx}
                                        />
                                        <AinputDateIndex
                                            title="MI Date Upto"
                                            type="date"
                                            name='MI_Date_Upto'
                                            value={model.MI_Date_Upto}
                                            handleInputChange={handleInputChange}
                                            index={index}
                                            idx={idx}
                                        />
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
