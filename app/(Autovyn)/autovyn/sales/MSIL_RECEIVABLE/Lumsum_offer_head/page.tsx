"use client";

import { FaTag, FaTools } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import Eselect from "@/components/atoms/Eselect";
import HashloaderComponent from "@/components/Templates/hashloader";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import SelectSearch from "@/components/atoms/Select";

export default function New_Car_Protitablity_Margin_Setup() {
    const user = useCurrentUser();
    function showSideAlert(message: any, type: any) {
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
    const [isLoading, setIsLoading] = useState(false);
    const [hasData, setHasData] = useState(false);
    const [formData, setFormData] = useState({
        Offer_Head_1: '',
        Offer_Head_2: '',
        Offer_Head_1Amt: null,
        Offer_Head_2Amt: null,
        SalMnth: '',
        SalYear: '',
    });



    const handleInputChange = (name: string, value: string) => {
        // Only limit these two fields
        if (name === "Offer_Head_1" || name === "Offer_Head_2") {
            if (value.length > 30) {
                showSideAlert(`${name} can only be 30 characters!`, "warning");
                return; // Do not update state if exceeded
            }
        }

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };



    useEffect(() => {
        const { SalMnth, SalYear } = formData;

        if (SalMnth && SalYear) {
            getOfferHeadData(SalMnth, SalYear);
        }
    }, [formData.SalMnth, formData.SalYear]);

    // const getOfferHeadData = async (SalMnth: number, SalYear: string) => {
    //     try {
    //         setIsLoading(true);
    //         const result = await axios.post(
    //             `${process.env.NEXT_PUBLIC_URL}/msil_receivable/getDataOfferHead`,

    //             {
    //                 SalMnth: SalMnth,
    //                 SalYear: SalYear,
    //             },
    //             {
    //                 headers: {
    //                     compcode: user?.Comp_Code,
    //                     name: user?.name,
    //                 },
    //             }
    //         );
    //         console.log(result.data, "result.data.")
    //         if (result.data.success && result.data.data) {
    //             const data = result.data.data;
    //             console.log(data, "da6alknjk")
    //             setFormData({
    //                 ...formData,
    //                 Offer_Head_1: data.Offer_Head_1,
    //                 Offer_Head_1Amt: data.Offer_Head_1Amt,
    //                 Offer_Head_2: data.Offer_Head_2,
    //                 Offer_Head_2Amt: data.Offer_Head_2Amt,
    //             });
    //             setHasData(true); // Show Update button
    //         } else {
    //             // No data found, clear fields
    //             setFormData( {
    //                Offer_Head_1: '',
    //     Offer_Head_2: '',
    //     Offer_Head_1Amt: null,
    //     Offer_Head_2Amt: null,
    //         });
    //             setHasData(false); // Show Save button
    //         }
    //     } catch (error: any) {
    //         console.error("Error fetching data:", error);
    //         showSideAlert("Error fetching data.", "error");
    //         setHasData(false);
    //     } finally {
    //         setIsLoading(false);
    //     }
    // };


    const initialFormData = {
  Offer_Head_1: '',
  Offer_Head_2: '',
  Offer_Head_1Amt: null,
  Offer_Head_2Amt: null,
  SalMnth: '',
  salyear: '',
};

const getOfferHeadData = async (SalMnth: number, SalYear: string) => {
  try {
    setIsLoading(true);
    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/msil_receivable/getDataOfferHead`,
      { SalMnth, SalYear },
      {
        headers: {
          compcode: user?.Comp_Code,
          name: user?.name,
        },
      }
    );

    console.log(result.data, "result.data.");

    if (result.data.success && result.data.data && result.data.data.length > 0) {
      const data = result.data.data[0]; // If your backend returns array
      setFormData({
        ...formData,
        Offer_Head_1: data.Offer_Head_1,
        Offer_Head_1Amt: data.Offer_Head_1Amt,
        Offer_Head_2: data.Offer_Head_2,
        Offer_Head_2Amt: data.Offer_Head_2Amt,
        SalMnth,
        SalYear,
      });
      setHasData(true); // Show Update button
    } else {
      // No data found, reset to initial form
      setFormData({
        ...initialFormData,
        SalMnth,
         SalYear,
      });
      setHasData(false); // Show Save button
    }
  } catch (error: any) {
    console.error("Error fetching data:", error);
    // Do NOT show alert if no data
    setFormData({
      ...initialFormData,
      SalMnth,
      SalYear,
    });
    setHasData(false);
  } finally {
    setIsLoading(false);
  }
};


    const saveData = async () => {
        try {
            setIsLoading(true);
            await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/msil_receivable/setDataOfferHead`,
                formData,
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );
            showSideAlert("Data saved successfully.", "success");
            setHasData(true); // Now update is available
        } catch (error: any) {
            console.error(error);
            showSideAlert("Error saving data.", "error");
        } finally {
            setIsLoading(false);
        }
    };

    const updateData = async () => {
        try {
            setIsLoading(true);
            await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/msil_receivable/updateDataOfferHead`,
                formData,
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );
            showSideAlert("Data updated successfully.", "success");
        } catch (error: any) {
            console.error(error);
            showSideAlert("Error updating data.", "error");
        } finally {
            setIsLoading(false);
        }
    };




    const getCurrentFinancialYear = () => {
        const currentDate = new Date();
        const currentYear = currentDate.getFullYear();
        const financialYearStartMonth = 3;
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
                value: `${startYear + 1}`,
                label: `${startYear + 1}`,
            });
        }
        return financialYears;
    };


    const monthsArray = [
        { label: "Jan", value: 1 },
        { label: "Feb", value: 2 },
        { label: "Mar", value: 3 },
        { label: "Apr", value: 4 },
        { label: "May", value: 5 },
        { label: "Jun", value: 6 },
        { label: "Jul", value: 7 },
        { label: "Aug", value: 8 },
        { label: "Sep", value: 9 },
        { label: "Oct", value: 10 },
        { label: "Nov", value: 11 },
        { label: "Dec", value: 12 },
    ];

    const yearoptions = generateFinancialYearsArray();



    return (
        <div className="animate-pulse-1s">
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
                <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                    <h1 className=" font-medium text-pretty sm:text-sm md:text-lg lg:text-xl uppercase flex gap-x-3">
                        <FaTag size={30} className="" title="Service" />
                        Monthly Lumsum Offer Record
                    </h1>
                    <div className="flex flex-wrap gap-x-2">
                        {!hasData && (
                            <Button className="ml-1" variant={"save"} onClick={saveData}>
                                Save
                            </Button>
                        )}

                        {hasData && (
                            <Button className="ml-1" variant={"update"} onClick={updateData}>
                                Update
                            </Button>
                        )}

                        <Button className="ml-1" variant={"print"} onClick={() => history?.back()}>
                            Back
                        </Button>
                    </div>

                </div>
            </div>
            <div className="grid grid-cols-12 ">
                <div className="col-span-12 md:col-span-3"></div>
                <div className="col-span-12 md:col-span-6">
                    <div className="grid grid-cols-12 shadow rounded dark:bg-primary dark:bg-opacity-10 gap-x-2   p-3">




                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <SelectSearch
                                selectedValue={formData?.SalYear?.toString()}
                                options={yearoptions}
                                title={"Year"}
                                name={"SalYear"}
                                handleInputChange={handleInputChange}

                            />
                        </div>
                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <SelectSearch
                                selectedValue={formData?.SalMnth?.toString()}
                                options={monthsArray}
                                title={"Month"}
                                name={"SalMnth"}
                                handleInputChange={handleInputChange}
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <Ainput
                                title="Offer Head 1"
                                type="text"
                                handleInputChange={handleInputChange}
                                name="Offer_Head_1"
                                value={formData?.Offer_Head_1}
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <Ainput
                                title="Amount"
                                type="number"
                                handleInputChange={handleInputChange}
                                name="Offer_Head_1Amt"
                                value={formData?.Offer_Head_1Amt}
                            />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <Ainput
                                title="Offer Head 2"
                                type="text"
                                handleInputChange={handleInputChange}
                                name="Offer_Head_2"
                                value={formData?.Offer_Head_2}
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <Ainput
                                title="Amount"
                                type="number"
                                handleInputChange={handleInputChange}
                                name="Offer_Head_2Amt"
                                value={formData?.Offer_Head_2Amt}
                            />
                        </div>

                    </div>
                </div>
            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    )
}