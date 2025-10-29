"use client";
import { Button } from "@/components/ui/button";
import React from "react";
import { useFormData } from "./Context/FormDataContext";
import FileViewer from "../_FileViewer";
import { useCurrentUser } from "@/app/hooks/use-current-user";

const ServiceInputTable = () => {
  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();
  const services = formData.Service;

  const addRow = () => {
    const newServices = [
      ...services,
      {
        Service_Date: null,
        Description: null,
        Part_Amount: null,
        Labour_Amount: null,
        NextDue_Date: null,
        Service_Status: null,
        Document: null,
        Created_By: user?.name,
      },
    ];
    setFormData({ ...formData, Service: newServices });
  };

  const removeRow = (index) => {
    const newServices = services.filter((_, i) => i !== index);
    setFormData({ ...formData, Service: newServices });
  };

  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const newServices = services.map((service, i) =>
      i === index ? { ...service, [name]: value } : service
    );
    setFormData({ ...formData, Service: newServices });
  };

  return (
    <div className="mt-2 shadow dark:bg-primary dark:bg-opacity-10">
      <div className="overflow-x-scroll h-80">
        <table className="table-auto w-full text-xs shadow-signUp rounded-lg">
          <thead className="h-6 bg-white dark:bg-input rounded-lg text-black dark:text-white">
            <tr>
              <th className="py-3 border-t border-b border-body-color px-4 text-start">
                Service Date
              </th>
              <th className="py-3 border-t border-b border-body-color px-4 text-start">
                Description
              </th>
              <th className="py-3 border-t border-b border-body-color px-4 text-start">
                Part Amount
              </th>
              <th className="py-3 border-t border-b border-body-color px-4 text-start">
                Labour Amount
              </th>
              <th className="py-3 border-t border-b border-body-color px-4 text-start">
                Next Due Date
              </th>
              <th className="py-3 border-t border-b border-body-color px-4 text-start">
                Document
              </th>
              <th className="py-3 border-t border-b border-body-color px-4 text-start">
                Status
              </th>
              <th className="py-3 border-t border-b border-body-color px-4 text-start">
                Add
              </th>
              <th className="py-3 border-t border-b border-body-color px-4 text-start">
                Remove
              </th>
            </tr>
          </thead>
          <tbody>
            {services.length === 0 && (
              <tr>
                <td colSpan="10" className="text-center">
                  <Button
                    type="button"
                    onClick={addRow}
                    variant={"update"}
                    className="mt-2 w-full p-2"
                  >
                    Add New Service
                  </Button>
                </td>
              </tr>
            )}
            {services.map((service, index) => (
              <tr key={index} className="border-t border-b border-body-color">
                <td className="py-2 px-2">
                  <input
                    type="date"
                    name="Service_Date"
                    value={service?.Service_Date?.slice(0, 10)}
                    onChange={(e) => handleChange(index, e)}
                    className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                  />
                </td>
                <td className="py-2 px-2">
                  <input
                    type="text"
                    name="Description"
                    value={service.Description}
                    onChange={(e) => handleChange(index, e)}
                    className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                  />
                </td>
                <td className="py-2 px-2">
                  <input
                    type="number"
                    step="0.01"
                    name="Part_Amount"
                    value={service.Part_Amount}
                    onChange={(e) => handleChange(index, e)}
                    className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                  />
                </td>
                <td className="py-2 px-2">
                  <input
                    type="number"
                    step="0.01"
                    name="Labour_Amount"
                    value={service.Labour_Amount}
                    onChange={(e) => handleChange(index, e)}
                    className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                  />
                </td>
                <td className="py-2 px-2">
                  <input
                    type="date"
                    name="NextDue_Date"
                    value={service.NextDue_Date}
                    onChange={(e) => handleChange(index, e)}
                    className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                  />
                </td>
                <td className="py-2 px-2">
                  {service?.Document && (
                    <div className="lg:col-span-3 md:col-span-6 col-span-12 -mt-5">
                      <FileViewer
                        fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${service?.Document}`}
                      />
                    </div>
                  )}
                </td>
                <td className="py-2 px-2">
                  <input
                    type="text"
                    name="Service_Status"
                    value={service.Service_Status}
                    onChange={(e) => handleChange(index, e)}
                    className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                  />
                </td>
                <td className="py-2 px-1">
                  {" "}
                  {/* Reduce px to adjust spacing */}
                  <Button type="button" onClick={addRow} variant={"update"}>
                    Add Service
                  </Button>
                </td>
                <td className="py-2 px-1">
                  {" "}
                  {/* Reduce px to adjust spacing */}
                  <Button
                    type="button"
                    onClick={() => removeRow(index)}
                    variant={"print"}
                  >
                    Remove
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ServiceInputTable;

// import { Button } from '@/components/ui/button';
// import React, { useState } from 'react';

// const ServiceInputTable = () => {
//     const [services, setServices] = useState([{ Service_Date: '', Description: '', Part_Amount: '', Labour_Amount: '', NextDue_Date: '' }]);

//     const addRow = () => {
//         setServices([...services, { Service_Date: '', Description: '', Part_Amount: '', Labour_Amount: '', NextDue_Date: '' }]);
//     };

//     const removeRow = (index) => {
//         const newServices = services.filter((_, i) => i !== index);
//         setServices(newServices);
//     };

//     const handleChange = (index, e) => {
//         const { name, value } = e.target;
//         const newServices = services.map((service, i) => (i === index ? { ...service, [name]: value } : service));
//         setServices(newServices);
//     };
//     return (
//         <div className="mt-2 shadow  dark:bg-primary dark:bg-opacity-10">
//             <div className="overflow-x-scroll h-80">
//                 <table className="table-auto  w-full  text-xs  shadow-signUp rounded-lg">
//                     <thead className='h-6   bg-white dark:bg-input rounded-lg  text-black dark:text-white'>
//                         <tr>
//                             <th className="py-3  border-t border-b border-body-color px-4 text-start">Service Date</th>
//                             <th className="py-3  border-t border-b border-body-color px-4 text-start">Description</th>
//                             <th className="py-3  border-t border-b border-body-color px-4 text-start">Part Amount</th>
//                             <th className="py-3  border-t border-b border-body-color px-4 text-start">Labour Amount</th>
//                             <th className="py-3  border-t border-b border-body-color px-4 text-start">Next Due Date</th>
//                             <th className="py-3  border-t border-b border-body-color px-4 text-start">Add</th>
//                             <th className="py-3  border-t border-b border-body-color px-4 text-start">Remove</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {services.length === 0 &&
//                             <Button
//                                 type="button"
//                                 onClick={addRow}
//                                 variant={"update"}
//                                 className='text-center mt-2 '
//                             >
//                                 Add New Service
//                             </Button>
//                         }
//                         {services.map((service, index) => (
//                             <tr key={index} className=' border-t border-b border-body-color'>
//                                 <td className="py-2 px-2 ">
//                                     <input
//                                         type="date"
//                                         name="Service_Date"
//                                         value={service.Service_Date}
//                                         onChange={(e) => handleChange(index, e)}
//                                         className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
//                                     />
//                                 </td>
//                                 <td className="py-2 px-2 ">
//                                     <input
//                                         type="text"
//                                         name="Description"
//                                         value={service.Description}
//                                         onChange={(e) => handleChange(index, e)}
//                                         className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
//                                     />
//                                 </td>
//                                 <td className="py-2 px-2 ">
//                                     <input
//                                         type="number"
//                                         step="0.01"
//                                         name="Part_Amount"
//                                         value={service.Part_Amount}
//                                         onChange={(e) => handleChange(index, e)}
//                                         className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
//                                     />
//                                 </td>
//                                 <td className="py-2 px-2 ">
//                                     <input
//                                         type="number"
//                                         step="0.01"
//                                         name="Labour_Amount"
//                                         value={service.Labour_Amount}
//                                         onChange={(e) => handleChange(index, e)}
//                                         className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
//                                     />
//                                 </td>
//                                 <td className="py-2 px-2 ">
//                                     <input
//                                         type="date"
//                                         name="NextDue_Date"
//                                         value={service.NextDue_Date}
//                                         onChange={(e) => handleChange(index, e)}

//                                         className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
//                                     />
//                                 </td>
//                                 <td className="py-2 px-2">
//                                     <Button
//                                         type="button"
//                                         onClick={addRow}
//                                         variant={"update"}

//                                     >
//                                         Add Service
//                                     </Button>

//                                 </td>
//                                 <td className="py-2 px-2 ">
//                                     <Button
//                                         type="button"
//                                         onClick={() => removeRow(index)}
//                                         variant={"print"}

//                                     >
//                                         Remove
//                                     </Button>

//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </div >
//     );
// };

// export default ServiceInputTable;
