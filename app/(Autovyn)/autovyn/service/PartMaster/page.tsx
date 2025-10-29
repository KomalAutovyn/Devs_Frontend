"use client";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import Eselect from "@/components/atoms/Eselect";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Checkbox } from "antd";
import Swal from "sweetalert2";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { FaScrewdriverWrench } from "react-icons/fa6";
import { FaTools } from "react-icons/fa";
import CustomDatePicker from "./DateInput";


export default function JobCard() {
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

    const [formData, setFormData] = useState<any>({
        partNo: null,
        partName: null,
        partCategory: "1",
        binLocation: null,
        hsnSacCode: null,
        itemType: "1",
        gstRate: null,
        dealerPrice: null,
        purchasePrice: null,
        discount: null,
        mrpPrice: null,
        salePrice: null,
        oldPrice: null,
        productType: null,
        modelVariant: null,
        classification: null,
        itemTypeforDepreciation: null,

        // OtherInformation
        branchTransferAccount: null,
        purchasePostingAccount: null,
        salePostingAccount: null,
        openingStock: null,

        openingPrice: null,
        averagePrice: null,
        closingStock: null,
        closingPrice: null,
        alternativePartNo: null,
        orderType: null,
        abcFlag: null,
        minStock: null,
        days: null,
        backOrder: null,
        dsfFlag: null,
        maxStock: null,
        maxStockDays: null,
        priceDate: null,
        phyStockDate: null,
        acExpiryDate: null,

    });
    const [isLoading, setIsLoading] = useState(false);
    const [hsnSacCodeOptions, setHsnSacCodeOptions] = useState([]);

    const [gstRateOptions, setGstRateOptions] = useState([]);
    const [productTypeOptions, setProductTypeOptions] = useState([]);
    const [modelVariantOptions, setModelVariantOptions] = useState([]);
    const [classificationOptions, setClassificationOptions] = useState([]);
    const [orderTypeOptions, setOrderTypeOptions] = useState([]);
    const [BranchTrfAccounts, setBranchTrfAccounts] = useState([]);
    const [PurchasePostingAccounts, setPurchasePostingAccounts] = useState([]);
    const [SalePostingAccounts, setSalePostingAccounts] = useState([]);

    const itemTypeforDepreciation = [
        { label: "Metalic", value: "1" },
        { label: "Rubber/Plastic", value: "2" },
        { label: "Glass", value: "3" },
    ];
    const partCategory = [
        { label: "Taxable Sale", value: "1" },
    ]
    const itemTypeOptions = [
        { label: "Goods", value: "1" },

    ];



    useEffect(() => {
        DropDownData();
    }, []);

    const DropDownData = async () => {
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/getDropdownOptions`,
                {
                    loc_code: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );
            console.log(result, "getDropdownOptions");
            setHsnSacCodeOptions(
                (result.data.data?.HsnCodes || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );
            setGstRateOptions(
                (result.data.data?.GstRates || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );
            setProductTypeOptions(
                (result.data.data?.ProductTypes || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );
            setModelVariantOptions(
                (result.data.data?.ModelVariants || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );
            setClassificationOptions(
                (result.data.data?.Classifications || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );
            setOrderTypeOptions(
                (result.data.data?.OrderTypes || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );
            setBranchTrfAccounts((result.data.data?.BranchTrfAccounts || []).map((item: any) => ({
                label: item.label,
                value: String(item.value), // convert to string
            })));
            setPurchasePostingAccounts((result.data.data?.PurchasePostingAccounts || []).map((item: any) => ({
                label: item.label,
                value: String(item.value), // convert to string
            })));
            setSalePostingAccounts((result.data.data?.SalePostingAccounts || []).map((item: any) => ({
                label: item.label,
                value: String(item.value), // convert to string
            })));

        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setIsLoading(false);
        }
    };


    const saveData = async () => {

        console.log("formData", formData);
        if (!formData.partNo) {
            showSideAlert("Part No is required.", "error");
            return;
        }

        if (!formData.partName) {
            showSideAlert("Part Name is required.", "error");
            return;
        }

        if (!formData.partCategory) {
            showSideAlert("Part Category is required.", "error");
            return;
        }

        if (!formData.itemType) {
            showSideAlert("ItemType is required.", "error");
            return;
        }

        if (!formData?.gstRate) {
            showSideAlert("GST Rate (%) is required.", "error");
            return;
        }

        if (!formData?.gstRate) {
            showSideAlert("GST Rate (%) is required.", "error");
            return;
        }

        if (!formData?.branchTransferAccount) {
            showSideAlert("Branch Transfer Account is required.", "error");
            return;
        }

        // if (!formData?.purchasePostingAccount) {
        //     showSideAlert("Purchase Posting Account is required.", "error");
        //     return;
        // }

        // if (!formData?.salePostingAccount) {
        //     showSideAlert("Sale Posting Account is required.", "error");
        //     return;
        // }


        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/SaveItem`,
                { ...formData, Loc_Code: user?.branch },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );
            console.log(result, "SaveItem");
            showSideAlert("Part Master saved successfully.", "success");
            setFormData({
                partCategory: "1",
                itemType: "1",
            })
            setIsLoading(false);

        } catch (error) {
            console.error("Error saving data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while saving Part Master.";

            showSideAlert(errMessage, "error");
        } finally {
            setIsLoading(false);
        }
    };


    const UpDateData = async () => {

        console.log("formData", formData);
        if (!formData.partNo) {
            showSideAlert("Part No is required.", "error");
            return;
        }

        if (!formData.partName) {
            showSideAlert("Part Name is required.", "error");
            return;
        }

        if (!formData.partCategory) {
            showSideAlert("Part Category is required.", "error");
            return;
        }

        if (!formData.itemType) {
            showSideAlert("ItemType is required.", "error");
            return;
        }

        if (!formData?.gstRate) {
            showSideAlert("GST Rate (%) is required.", "error");
            return;
        }

        if (!formData?.gstRate) {
            showSideAlert("GST Rate (%) is required.", "error");
            return;
        }

        if (!formData?.branchTransferAccount) {
            showSideAlert("Branch Transfer Account is required.", "error");
            return;
        }

        // if (!formData?.purchasePostingAccount) {
        //     showSideAlert("Purchase Posting Account is required.", "error");
        //     return;
        // }

        // if (!formData?.salePostingAccount) {
        //     showSideAlert("Sale Posting Account is required.", "error");
        //     return;
        // }



        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/UpdateItem`,
                { ...formData, Loc_Code: user?.branch },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );
            console.log(result, "SaveItem");
            showSideAlert("Part Master Update successfully.", "success");
            router.push(`/autovyn/service/PartMaster/PartMasterView`);
            setIsLoading(false);

        } catch (error) {
            console.error("Error saving data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while saving Part Master.";

            showSideAlert(errMessage, "error");
        } finally {
            setIsLoading(false);
        }
    };




    const toInputDateFormat = (dateStr: string) => {
        if (!dateStr) return "";

        // Replace / with - if needed
        const cleanDateStr = dateStr.replaceAll("/", "-");

        const date = new Date(cleanDateStr);

        if (isNaN(date.getTime())) return ""; // invalid date check

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        return `${year}-${month}-${day}`; // yyyy-mm-dd
    };


    const searchParams = useSearchParams();
    const Item_Code = searchParams.get("Item_Code");
    const flag = searchParams.get("flag")
    const router = useRouter()

    useEffect(() => {
        if (Item_Code) {
            GetPartByNo()
        }
    }, [Item_Code])

    const GetPartByNo = async () => {
        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/GetPartByNo`,
                {
                    Item_Code: Item_Code
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );
            console.log(result, "GetPartByNo");
            showSideAlert("Data Fetch successfully.", "success");
            const data = result?.data?.data
            console.log(data, "data")
            setFormData((prev) => ({
                ...prev,
                ...result?.data?.data,
                partCategory: result?.data?.data?.partCategory?.toString(),
                itemType: result?.data?.data?.itemType?.toString(),
                orderType: result?.data?.data?.orderType?.toString(),
                itemTypeforDepreciation: result?.data?.data?.itemTypeforDepreciation?.toString(),
                productType: result?.data?.data?.productType?.toString(),
                modelVariant: result?.data?.data?.modelVariant?.toString(),
                gstRate: result?.data?.data?.gstRate?.toString(),
                classification: result?.data?.data?.classification?.toString(),
                branchTransferAccount: result?.data?.data?.branchTransferAccount?.toString(),
                purchasePostingAccount: result?.data?.data?.purchasePostingAccount?.toString(),
                salePostingAccount: result?.data?.data?.salePostingAccount?.toString(),
                priceDate: toInputDateFormat(result?.data?.data?.priceDate),
                acExpiryDate: toInputDateFormat(result?.data?.data?.acExpiryDate),
                phyStockDate: toInputDateFormat(result?.data?.data?.phyStockDate),
            }));
            setIsLoading(false);
        } catch (error) {
            console.error("Error saving data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while saving Part Master.";

            showSideAlert(errMessage, "error");
        } finally {
            setIsLoading(false);
        }
    };



    const CustomCheckbox = ({ id, label }: { id: string; label: string }) => (
        <label
            htmlFor={id}
            className={`hover:shadow-md w-full cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe] ${formData[id]
                ? "text-[#1e40af] dark:bg-[#dbeafe]"
                : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
                } h-8 mt-2 flex items-center rounded shadow-sm shadow-dark font-medium`}
        >
            <Checkbox
                id={id}
                checked={!!formData[id]}
                className="mr-2"
                name={id}
                onChange={() => handleInputChange(id, !formData[id])}
            />
            {label}
        </label>
    );




    const calculateSalePrice = (mrp: string, gstRateValue: string) => {
        if (!mrp || !gstRateValue) return "";

        const mrpNum = parseFloat(mrp);
        if (isNaN(mrpNum)) return "";

        // Find the GST rate percentage from the options
        const gstOption = gstRateOptions.find(option => option.value === gstRateValue);
        if (!gstOption) return "";

        // Extract the percentage value from the label (e.g., "GST 28 % - 28%" -> 28)
        const percentageMatch = gstOption.label.match(/(\d+)%/);
        if (!percentageMatch) return "";

        const gstPercentage = parseFloat(percentageMatch[1]);
        if (isNaN(gstPercentage)) return "";

        // Calculate sale price: MRP / (1 + GST%/100)
        const salePrice = mrpNum / (1 + gstPercentage / 100);
        return salePrice.toFixed(2);
    };




    const handleInputChange = (name: string, value: string) => {



        if ((name === "gstRate" || name === "mrpPrice") && formData.mrpPrice && formData.gstRate) {
            const newSalePrice = calculateSalePrice(
                name === "mrpPrice" ? value : formData.mrpPrice,
                name === "gstRate" ? value : formData.gstRate
            );

            console.log("New Sale Price:", newSalePrice);

            // Set the new sale price in formData
            setFormData((prevData) => ({
                ...prevData,
                [name]: value,
                salePrice: newSalePrice
            }));
            return;
        }

        if (name === "abcFlag") {
            const lowerValue = value;
            if (lowerValue === "" || ["a", "A", "b", "B", "c", "C"].includes(lowerValue)) {
                setFormData((prevData) => ({
                    ...prevData,
                    [name]: lowerValue,
                }));
            }
            return;
        }

        if (name === "dsfFlag") {
            const lowerValue = value;
            if (lowerValue === "" || ["d", "D", "s", "S", "f", "F"].includes(lowerValue)) {
                setFormData((prevData) => ({
                    ...prevData,
                    [name]: lowerValue,
                }));
            }
            return;
        }


        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };




    const handlePriceBlur = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (value === "" || isNaN(Number(value))) {
            handleInputChange(name, "");
            return;
        }
        const formattedValue = Number(value).toFixed(2);
        handleInputChange(name, formattedValue);
    };

    return (
        <div className="animate-pulse-1s">
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
                <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                    <h1 className=" font-medium text-pretty sm:text-sm md:text-lg lg:text-xl uppercase flex gap-x-3">
                        <FaTools size={30} className="" title="Service" />
                        Part Master
                    </h1>
                    <div className="flex  flex-wrap gap-x-2">
                        {!Item_Code && (
                            <Button className="ml-1" variant={"save"} onClick={saveData}>
                                Save
                            </Button>
                        )}
                        {Item_Code && (
                            <Button className="ml-1" variant={"update"} onClick={UpDateData}>
                                Update
                            </Button>
                        )}
                        <Button className="ml-1" variant={"print"} onClick={() => history?.back()}> Back </Button>
                    </div>
                </div>
            </div>


            <div className="grid grid-cols-12 shadow rounded dark:bg-primary dark:bg-opacity-10 gap-x-2  px-2 py-2">
                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 ">
                    <Ainput
                        className="h-7"
                        title="Part No"
                        type="text"
                        name="partNo"
                        value={formData.partNo}
                        handleInputChange={handleInputChange}
                        max={25}
                        disabled={Item_Code}
                        redlabel="*"

                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 ">
                    <Ainput
                        className="h-7"
                        title="Part Name"
                        type="text"
                        name="partName"
                        value={formData.partName}
                        handleInputChange={handleInputChange}
                        max={40}
                        redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 ">
                    <Eselect
                        className="h-7"
                        title="Part Category"
                        option={partCategory || []}
                        name="partCategory"
                        initialValue={formData.partCategory}
                        handleInputChange={handleInputChange}
                        redlabel="*"
                    />
                </div>


                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 ">
                    <Eselect
                        className="h-7"
                        title={"Item Type"}
                        option={itemTypeOptions || []}
                        name={"itemType"}
                        initialValue={formData.itemType}
                        handleInputChange={handleInputChange}
                        redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 ">
                    <Ainput
                        className="h-7"
                        title="Bin Location"
                        type="text"
                        name="binLocation"
                        value={formData.binLocation}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>



                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 ">
                    <Eselect
                        className="h-7"
                        title={"HSN/SAC Code"}
                        option={hsnSacCodeOptions || []}
                        name={"hsnSacCode"}
                        initialValue={formData.hsnSacCode}
                        handleInputChange={handleInputChange}
                    />
                </div>



                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 ">
                    <Eselect
                        className="h-7"
                        title={"GST Rate (%)"}
                        option={gstRateOptions || []}
                        name={"gstRate"}
                        initialValue={formData.gstRate}
                        handleInputChange={handleInputChange}
                        redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 ">
                    <Ainput
                        className="h-7 text-right"
                        title="Dealer Price"
                        type="number"
                        name="dealerPrice"
                        value={formData.dealerPrice}
                        handleInputChange={handleInputChange}
                        onBlur={handlePriceBlur}

                    // redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 ">
                    <Ainput
                        className="h-7 text-right"
                        title="Purchase Price"
                        type="number"
                        name="purchasePrice"
                        value={formData.purchasePrice}
                        handleInputChange={handleInputChange}
                        onBlur={handlePriceBlur}
                    // redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                    <Ainput
                        className="h-7 text-right"
                        title="Discount %"
                        type="number"
                        name="discount"
                        value={formData.discount}
                        handleInputChange={handleInputChange}
                        onBlur={handlePriceBlur}
                    // redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 ">
                    <Ainput
                        className="h-7 text-right"
                        title="MRP Price"
                        type="number"
                        name="mrpPrice"
                        value={formData.mrpPrice}
                        handleInputChange={handleInputChange}
                        onBlur={handlePriceBlur}
                    // redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 ">
                    <Ainput
                        className="h-7 text-right"
                        title="Sale Price"
                        type="number"
                        name="salePrice"
                        value={formData.salePrice}
                        handleInputChange={handleInputChange}
                        onBlur={handlePriceBlur}
                        
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 ">
                    <Ainput
                        className="h-7 text-right"
                        title="OLD MRP"
                        type="number"
                        name="oldPrice"
                        value={formData.oldPrice}
                        handleInputChange={handleInputChange}
                        onBlur={handlePriceBlur}
                    // redlabel="*"
                    />
                </div>


                <div className="col-span-2 sm:col-span-6 md:col-span-6 lg:col-span-3 ">
                    <Eselect
                        className="h-7"
                        title={"Product Type"}
                        option={productTypeOptions || []}
                        name={"productType"}
                        initialValue={formData.productType}
                        handleInputChange={handleInputChange}
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 ">
                    <Eselect
                        className="h-7"
                        title={"Model Variant"}
                        option={modelVariantOptions || []}
                        name={"modelVariant"}
                        initialValue={formData.modelVariant}
                        handleInputChange={handleInputChange}
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 ">
                    <Eselect
                        className="h-7"
                        title={"Classification"}
                        option={classificationOptions || []}
                        name={"classification"}
                        initialValue={formData.classification}
                        handleInputChange={handleInputChange}
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 ">
                    <Eselect
                        className="h-7"
                        title={"Item Type (For Depr.)"}
                        option={itemTypeforDepreciation || []}
                        name={"itemTypeforDepreciation"}
                        initialValue={formData.itemTypeforDepreciation}
                        handleInputChange={handleInputChange}
                    />
                </div>


                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 ">
                    <Eselect
                        className="h-7"
                        title={"Branch Transfer A/C"}
                        option={BranchTrfAccounts || []}
                        name={"branchTransferAccount"}
                        initialValue={formData.branchTransferAccount}
                        handleInputChange={handleInputChange}
                        redlabel="*"
                    />
                </div>
            </div>


            {/* <div className="relative border border-dark dark:border-white rounded mt-4">
                    <div className="absolute -mt-3 left-4 bg-[#fccb82] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                        Account Information
                    </div>
                    <div className="grid grid-cols-12 shadow-lg rounded dark:bg-primary dark:bg-opacity-10 gap-2 px-2 py-4">
                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-4 ">
                            <Eselect
                                className="h-7"
                                title={"Branch Transfer A/C"}
                                option={BranchTrfAccounts || []}
                                name={"branchTransferAccount"}
                                initialValue={formData.branchTransferAccount}
                                handleInputChange={handleInputChange}
                                redlabel="*"
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-4 ">
                            <Eselect
                                className="h-7"
                                title={"Purchase Posting A/C"}
                                option={PurchasePostingAccounts || []}
                                name={"purchasePostingAccount"}
                                initialValue={formData.purchasePostingAccount}
                                handleInputChange={handleInputChange}
                            // redlabel="*"
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-4 ">
                            <Eselect
                                className="h-7"
                                title={"Sale Posting A/C"}
                                option={SalePostingAccounts || []}
                                name={"salePostingAccount"}
                                initialValue={formData.salePostingAccount}
                                handleInputChange={handleInputChange}
                            // redlabel="*"
                            />
                        </div>

                    </div>
                </div> */}

            <div className="relative border border-dark dark:border-white rounded mt-4">
                <div className="absolute -mt-3 left-4 bg-[#fccb82] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                    Stock Details
                </div>
                <div className="grid grid-cols-12 shadow-lg rounded dark:bg-primary dark:bg-opacity-10 gap-2 px-2 py-4">
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            className="h-7 text-right"
                            title="Opening Stock"
                            type="number"
                            name="openingStock"
                            value={formData.openingStock}
                            handleInputChange={handleInputChange}
                        // redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            className="h-7 text-right"
                            title="Opening Price"
                            type="number"
                            name="openingPrice"
                            value={formData.openingPrice}
                            handleInputChange={handleInputChange}
                            onBlur={handlePriceBlur}
                        // redlabel="*"
                        />
                    </div>


                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            className="h-7 text-right"
                            title="Average Price"
                            type="number"
                            name="averagePrice"
                            value={formData.averagePrice}
                            handleInputChange={handleInputChange}
                            onBlur={handlePriceBlur}
                        // redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            className="h-7 text-right"
                            title="Closing Stock"
                            type="number"
                            name="closingStock"
                            value={formData.closingStock}
                            handleInputChange={handleInputChange}
                            // redlabel="*"
                            disabled
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            className="h-7 text-right"
                            title="Closing Value"
                            type="number"
                            name="closingPrice"
                            value={formData.closingPrice}
                            handleInputChange={handleInputChange}
                            // redlabel="*"
                            disabled
                        />
                    </div>


                    {/* <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 mt-3">
                            <CustomCheckbox id="variableNature" label="Tick If Nature Is Variable" />
                        </div> */}


                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            className="h-7 text-right"
                            title="Alternate Part No."
                            type="number"
                            name="alternativePartNo"
                            value={formData.alternativePartNo}
                            handleInputChange={handleInputChange}
                        // redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Eselect
                            className="h-7"
                            title="Order Type"
                            option={orderTypeOptions || []}
                            name="orderType"
                            initialValue={formData.orderType}
                            handleInputChange={handleInputChange}
                        // redlabel="*"
                        />
                    </div>

                </div>
            </div>

            <div className="relative border border-dark dark:border-white rounded mt-4">
                <div className="absolute -mt-3 left-4 bg-[#fccb82] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                    Min / Max Level
                </div>
                <div className="grid grid-cols-12 shadow-lg rounded dark:bg-primary dark:bg-opacity-10 gap-2 px-2 py-4">
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            className="h-7 uppercase"
                            title="ABC Flag"
                            type="text"
                            name="abcFlag"
                            value={formData.abcFlag}
                            handleInputChange={handleInputChange}
                            max={1}
                        // redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            className="h-7 text-right"
                            title="Min Stock"
                            type="number"
                            name="minStock"
                            value={formData.minStock}
                            handleInputChange={handleInputChange}
                        // redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            className="h-7 text-right"
                            title="Days"
                            type="number"
                            name="days"
                            value={formData.days}
                            handleInputChange={handleInputChange}
                        // redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            className="h-7 text-right"
                            title="Back Order"
                            type="number"
                            name="backOrder"
                            value={formData.backOrder}
                            handleInputChange={handleInputChange}
                        // redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            className="h-7 uppercase"
                            title="DSF Flag"
                            type="text"
                            name="dsfFlag"
                            value={formData.dsfFlag}
                            handleInputChange={handleInputChange}
                            max={1}
                        // redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            className="h-7 text-right"
                            title="Max Stock"
                            type="number"
                            name="maxStock"
                            value={formData.maxStock}
                            handleInputChange={handleInputChange}
                        // redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            className="h-7 text-right"
                            title="Days"
                            type="number"
                            name="maxStockDays"
                            value={formData.maxStockDays}
                            handleInputChange={handleInputChange}
                        // redlabel="*"
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            className="h-7"
                            title="Price Date"
                            type="date"
                            name="priceDate"
                            value={formData.priceDate}
                            handleInputChange={handleInputChange}

                        />


                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            className="h-7"
                            title="Phy. Stock Date"
                            type="date"
                            name="phyStockDate"
                            value={formData.phyStockDate}
                            handleInputChange={handleInputChange}

                        />

                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            className="h-7"
                            title="A/c Expiry Date"
                            type="date"
                            name="acExpiryDate"
                            value={formData.acExpiryDate}
                            handleInputChange={handleInputChange}

                        />

                    </div>

                </div>
            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    );
}