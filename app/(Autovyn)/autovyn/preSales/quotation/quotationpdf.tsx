import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import ImageA from "@/components/atoms/Image";
import dynamic from "next/dynamic";
import { useFormData } from "./Context/FormDataContext";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import Image from "next/image";
// import html2pdf from 'html2pdf.js';

const html2pdf = dynamic(() => import("html2pdf.js/dist/html2pdf.bundle.min"), {
  ssr: false,
});

const Quotationpdf = ({ dateTime }: { dateTime?: Date }) => {
  const { formData, setFormData } = useFormData();
  const user = useCurrentUser();
  const [company, setCompany] = useState([]);
  const [companylogo, setcompanylogo] = useState();
  const [Marutilogo, setMarutilogo] = useState();
  const componentRef1 = useRef<HTMLDivElement>(null);
  const [pdf, setPdf] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  function getCurrentDate(monthsBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    const year = today.getFullYear();
    let month: string | number = today.getMonth() + 1;
    let day: string | number = today.getDate();

    if (month < 10) month = "0" + month;
    if (day < 10) day = "0" + day;

    return `${year}-${month}-${day}`; // ✅ format: YYYY-MM-DD
  }

  const showSideAlert = (
    message: string,
    type: "success" | "error" | "warning"
  ) => {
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
  };

  useEffect(() => {
    printapi();
  }, []);

  const printapi = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Dealsheet/PreData`,
        {
          multi_loc: user?.branch,
          branch: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response, "/Dealsheet/PreData");
      setCompany(response.data.BranchData);
      setcompanylogo(response.data.BranchDatalogo);
      setMarutilogo(response.data.MarutilogoImg);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    if (formData?.save || formData?.update) {
      if (typeof window !== "undefined") {
        import("html2pdf.js")
          .then((module) => {
            const html2pdf = module.default;
            handlePrints(html2pdf);
          })
          .catch((error) => {
            console.error("Error loading html2pdf:", error);
          });
      }
    }
  }, [formData?.save, formData?.update]);

  const handlePrints = async (html2pdfInstance: any) => {
    const element = componentRef1.current;
    if (!element) return;

    try {
      const pdfBlob = await html2pdfInstance()
        .from(element)
        .set({
          margin: 1,
          filename: "quotation.pdf",
          html2canvas: { scale: 2 },
          jsPDF: { orientation: "portrait" },
        })
        .output("blob");

      const formData1 = new FormData();
      formData1.append("pdfFile", pdfBlob, "quotation.pdf");

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/uploadeddocument`,
        formData1,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setPdf(response.data);
      console.log(response.data, "print");
      if (formData?.save) {
        await saveapi(response.data);
      } else if (formData?.update) {
        await handelUpDate(response.data);
      }

      setFormData((prevData) => ({ ...prevData, save: false, update: false }));
    } catch (error) {
      console.error("Error handling print:", error);
    }
  };

  const validateFormData = () => {
    const requiredFields = [
      "tran_id",
      "quotation_date",
      "enquiry_no",
      "party_name",
      "address",
      "whatsApp_no",
      "dse",
      "tl",
      "model",
      "variant",
      "color",
      "rate",
    ];

    for (const field of requiredFields) {
      if (!formData[field]) {
        showSideAlert(`${field} is required.`, "warning");
        return false;
      }
    }
    return true;
  };

  const saveapi = async (pdf: any) => {
    if (!validateFormData()) return;

    if (!formData?.whatsApp_no || formData.whatsApp_no.length !== 10) {
      showSideAlert("Please enter a valid 10-digit WhatsApp number", "warning");
      return;
    }

    if (formData?.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      showSideAlert("Please enter a valid Email Address", "warning");
      return false;
    }

    console.log(formData, "in Save Api");
    console.log(formData?.Enq_id, "in Save Enq_id");

    try {
      let Enq_id1;

      if (formData?.Enq_id) {
        Enq_id1 = formData?.Enq_id;
        console.log(Enq_id1, "1");
      } else if (formData?.Enq_id == null) {
        Enq_id1 = formData?.tran_id;
        console.log(Enq_id1, "2");
      } else {
        Enq_id1 = formData?.tran_id;
        console.log(Enq_id1, "3");
      }
      let Enq_Date;

      if (formData?.date) {
        Enq_Date = formData?.date;
      } else if (formData?.Enq_id == null) {
        Enq_Date = formData?.tran_id;
      } else {
        Enq_Date = getCurrentDate();
      }
      console.log(Enq_id1, "Enq_id1");
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/insert`,
        { ...formData, pdf, Enq_id: Enq_id1, date: Enq_Date },
        { headers: { compcode: user?.Comp_Code, name: user?.name } }
      );
      console.log(response, "insert");
      if (response.data.Status == true) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: `${response.data.Message}`,
        });
        setIsLoading(false);
        setFormData((prevData) => ({
          ...prevData,
          save: false,
        }));
      } else if (response.data.Status == false) {
        Swal.fire({
          icon: "info",
          title: "info!",
          text: `${response.data.Message}`,
        });
      }

      setFormData((prevData) => ({
        ...prevData,
        mailwhatsup: true,
        SaveDisable: false,
      }));
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error!",
        text:
          error.response?.status === 401
            ? "This Quotation Number Already Exists"
            : "Internal server error",
      });
    }
  };

  const handelUpDate = async (pdf: any) => {
    if (!validateFormData()) return;

    if (!formData?.whatsApp_no || formData.whatsApp_no.length !== 10) {
      showSideAlert("Please enter a valid 10-digit WhatsApp number", "warning");
      return;
    }

    if (formData?.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      showSideAlert("Please enter a valid Email Address", "warning");
      return false;
    }
    console.log(formData, "in Update Api");
    console.log(formData?.Enq_id, "in Update Enq_id");

    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/update`,
        { ...formData, pdf },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            tran_id: formData.tran_id,
            Enq_id: formData?.Enq_id,
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Form updated successfully.",
      });

      setFormData((prevData) => ({
        ...prevData,
        update: false,
      }));
    } catch (error) {
      console.error("Error updating data:", error);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear().toString();
    return `${day}-${month}-${year}`;
  };

  return (
    <div>
      {isLoading && <HashloaderComponent isLoading={isLoading} />}

      <div className="" ref={componentRef1}>

        <div className="grid grid-cols-12 items-center justify-between  text-xs font-normal w-full">
          {/* Logo */}
          <div className="col-span-2 flex items-center">

            <img
              src={companylogo}
              alt="Company Logo"
              className="h-28 w-[350px]"
              onError={(e) => (e.target.style.display = "none")}
            />

          </div>

          {/* Company Info */}
          <div className="col-span-8 text-center px-2">
            <h1 className="text-base font-bold uppercase"> {company?.Comp_Name}</h1>
            <p className="uppercase my-[2px]">{company?.Godw_Add2}</p>
            <p className="uppercase my-[2px]">{company?.Godw_Name}</p>
            <p className="uppercase my-[2px]">{company?.Godw_Add1}</p>
          </div>
          <div className="col-span-2 flex items-center">
           <img
              src={Marutilogo}
              alt="Company Logo"
              className="h-28 w-[350px]"
              onError={(e) => (e.target.style.display = "none")}
            />  

          </div>
        </div>

        {/* GST, PAN Info */}
        <div className="grid grid-cols-12 justify-between text-xs ml-4 mr-4">
          <div className="col-span-5  ">
            <p className=" uppercase">CIN: {company?.GST_No}</p>
          </div>
          <div className="col-span-2 text-center">
            {/* If you want to add center info later */}
            <p className="uppercase">&nbsp;</p>
          </div>
          <div className="col-span-5 text-right">
            <p className="uppercase">PAN: {company?.PAN_No}</p>
            <p className="uppercase">GSTIN: {company?.GST_No}</p>
          </div>
        </div>


        <hr className="ml-4 mr-4 mt-1" />
        <div className="p-1 max-w-2xl mx-auto">
          <div className="border p-1">
            <h1 className="text-xl font-bold text-center mb-1">Quotation</h1>
            <div className="mb-1">
              <h2 className="text-lg mb-2 font-semibold">Model Details</h2>
              <table className="min-w-full bg-white border border-gray-300">
                <tbody>
                  <tr>
                    <td className="border text-sm py-2 px-1 font-bold">Quotation No. - {formData?.tran_id}</td>
                    <td className="border text-sm px-2 font-bold ">Quotation Date. - {formData?.quotation_date ? formatDate(formData.quotation_date) : ''}</td>
                  </tr>
                  <tr>
                    <td className="border text-sm py-2 px-1 font-bold">Enquiry No. - {formData?.enquiry_no}</td>
                    <td className="border text-sm px-1  font-bold">Enquiry Date. - {formatDate(formData?.date)}</td>
                  </tr>
                  <tr>
                    <td className="border text-sm py-2 px-1 font-semibold">Party Name</td>
                    <td className="border text-sm px-1">{formData?.party_name}</td>
                  </tr>
                  <tr>
                    <td className="border text-sm w-1/2 py-2 px-1 font-semibold">Model</td>
                    <td className="border text-sm w-1/2 px-1">{formData?.model_label}</td>
                  </tr>
                  <tr>
                    <td className="border text-sm py-2 px-1 font-semibold">Variant</td>
                    <td className="border text-sm px-1">{formData?.variant_label} ({formData?.variant})</td>
                  </tr>
                  <tr>
                    <td className="border text-sm py-2 px-1 font-semibold">Color</td>
                    <td className="border text-sm px-1">{formData?.color_label}</td>
                  </tr>
                  <tr>
                    <td className="border text-sm py-2 px-1 font-semibold">Quantity</td>
                    <td className="border text-sm px-1">{formData?.quantity}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="">
              <h2 className="text-lg mb-2 font-semibold">Offers</h2>
              <table className="min-w-full bg-white border border-gray-300">
                <tbody>
                  <tr>
                    <td className="border text-sm w-1/2 px-1 py-2 font-semibold">Consumer Offer</td>
                    <td className="border text-sm w-1/2 px-1 py-2 text-right">
                      {formData?.consumer_offer ? Number(formData.consumer_offer).toFixed(2) : '0.00'}
                    </td>
                  </tr>
                  <tr>
                    <td className="border text-sm px-1 py-2 font-semibold">Corporate Offer</td>
                    <td className="border text-sm px-1 py-2 text-right">{formData?.corporate_offer ? Number(formData?.corporate_offer).toFixed(2) : '0.00'}</td>
                  </tr>
                  <tr>
                    <td className="border text-sm px-1 py-2 font-semibold">Exchange Offer</td>
                    <td className="border text-sm px-1 py-2 text-right">{formData?.exchange_offer ? Number(formData?.exchange_offer).toFixed(2) : '0.00'}</td>
                  </tr>
                  <tr>
                    <td className="border text-sm px-1 py-2 font-semibold">Additional Offer</td>
                    <td className="border text-sm px-1 py-2 text-right">{formData?.additional_offer ? Number(formData?.additional_offer).toFixed(2) : '0.00'}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="">
              <h2 className="text-lg mb-2 font-semibold">Pricing Details</h2>
              <table className="min-w-full bg-white border border-gray-300">
                <tbody>
                  <tr>
                    <td className="border text-sm w-1/2 px-1 py-2 font-semibold">Rate</td>
                    <td className="border text-sm w-1/2 px-1 py-2 text-right">{formData?.rate ? Number(formData?.rate).toFixed(2) : '0.00'}</td>
                  </tr>
                  <tr>
                    <td className="border text-sm px-1 py-2 font-semibold">Insurance Amount</td>
                    <td className="border text-sm px-1 py-2 text-right">{formData?.insurance_amount ? Number(formData?.insurance_amount).toFixed(2) : '0.00'}</td>
                  </tr>
                  <tr>
                    <td className="border text-sm px-1 py-2 font-semibold">RTO Amount</td>
                    <td className="border text-sm px-1 py-2 text-right">{formData?.rto_amount ? Number(formData?.rto_amount).toFixed(2) : '0.00'}</td>
                  </tr>
                  <tr>
                    <td className="border text-sm px-1 py-2 font-semibold">MGA</td>
                    <td className="border text-sm px-1 py-2 text-right">{formData?.mga ? Number(formData?.mga).toFixed(2) : '0.00'}</td>
                  </tr>
                  <tr>
                    <td className="border text-sm px-1 py-2 font-semibold">EW</td>
                    <td className="border text-sm px-1 py-2 text-right">{formData?.ew ? Number(formData?.ew).toFixed(2) : '0.00'}</td>
                  </tr>
                  <tr>
                    <td className="border text-sm px-1 py-2 font-semibold">CCP</td>
                    <td className="border text-sm px-1 py-2 text-right">{formData?.ccp ? Number(formData?.ccp).toFixed(2) : '0.00'}</td>
                  </tr>
                  <tr>
                    <td className="border text-sm px-1 py-2 font-semibold">Fastag</td>
                    <td className="border text-sm px-1 py-2 text-right">{formData?.fastag ? Number(formData?.fastag).toFixed(2) : '0.00'}</td>
                  </tr>
                  <tr>
                    <td className="border text-sm px-1 py-2 font-semibold">Auto Card</td>
                    <td className="border text-sm px-1 py-2 text-right">{formData?.Auto_card ? Number(formData?.Auto_card).toFixed(2) : '0.00'}</td>
                  </tr>
                  <tr>
                    <td className="border text-sm px-1 py-2 font-semibold">Other Charges</td>
                    <td className="border text-sm px-1 py-2 text-right">{formData?.other_charges ? Number(formData?.other_charges).toFixed(2) : '0.00'}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className=" border-gray-400 flex  justify-between">
              <h2 className="text-lg font-semibold uppercase">Total On Road Price: - </h2>
              <p className="text-lg font-bold text-right">{formData.total_price ? Number(formData.total_price)?.toFixed(2) : '0.00'}</p>
            </div>
          </div>
          {/* <div className="col-span-12 ml-2 mr-2 mt-2 flex justify-between">
            <p>Created_by: - {formData?.create_by}</p>
            <p>Printed on: - {dateTime}</p>
          </div> */}
        </div>
      </div>

      <HashloaderComponent isLoading={isLoading} />
    </div>

  );
};

export default Quotationpdf;
