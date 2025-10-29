import React from "react";
import { FaCar } from "react-icons/fa";

const CarJourneyTimeline = ({ journeyData }) => {
    const formatDateTime = (isoString) => {
        const dateObj = new Date(isoString);

        // Format date as dd/MM/YYYY
        const formattedDate = dateObj.toLocaleDateString("en-GB");

        // Format time as HH:mm:ss
        const formattedTime = dateObj.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
        });

        return { formattedDate, formattedTime };
    };

    return (
        <div className="relative flex flex-col items-center w-full">
            {/* Car in the center */}
            <div className="relative flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full">
                <FaCar size={50} className="text-2xl" />
            </div>

            {/* Journey Timeline */}
            <div className="w-full space-y-4 overflow-y-scroll max-h-96">
                {journeyData.map((stop, index) => {
                    // Determine content based on stop.Type and stop.status
                    let content;
                    let Location1;
                    if (stop.Type == 1) {
                        content = "Audit";
                        Location1 = `${stop.Location1}`;
                    } else if (stop.Type == 2 && stop.status === "Out") {
                        content = "Internal Movement";
                        Location1 = `${stop.Location1} `;
                    } else if (stop.Type == 2 && stop.status === "In") {
                        content = "Internal Movement";
                        Location1 = `${stop.Location1}`;
                    } else if (stop.Type == 3 && stop.status === "Out") {
                        content = "Branch Transfer";
                        Location1 = `${stop.Location1} (Out)`;
                    } else if (stop.Type == 3 && stop.status === "In") {
                        content = "Branch Transfer";
                        Location1 = `${stop.Location1} (In)`;
                    }
                    else if (stop.Type == 4) {
                        content = "Vehicle Delivered";
                        Location1 = `${stop.Location1} `;
                    }
                    const { formattedDate, formattedTime } = formatDateTime(stop.AuditTime);
                    return (
                        <div key={index} className="relative w-full">
                            {/* Line connecting steps */}

                            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[2px] h-16 bg-off items-center justify-center flex">
                            </div>
                            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-10  lg:h-16  items-center  flex">
                                <hr className={`bg-off text-off h-[2px] w-[20px] lg:w-[40px] 
                                ${index % 2 == 0 ? "mr-10" : "ml-10"
                                    }

                                    `} />
                            </div>
                            {/* {index > 0 && (
                                <div
                                    className={`absolute top-1/2 transform ${index % 2 === 0 ? "left-0" : "right-0"} 
                  w-[30px] h-[2px] bg-off`}
                                ></div>
                            )} */}

                            {/* Content box */}
                            <div
                                className={`flex z-50  items-center ${index % 2 == 0 ? "justify-start" : "justify-end"
                                    }`}
                            >
                                <div className="bg-off dark:bg-primary dark:bg-opacity-20 w-36 lg:w-44 p-2 rounded shadow-lg max-w-md whitespace-nowrap overflow-hidden uppercase">
                                    <p className="text-[10px] lg:text-xs font-bold">{content}</p>
                                    <p className="text-[10px] lg:text-xs font-semibold ">{Location1}</p>
                                    {stop.Type == 2 &&
                                        <p className="text-[10px] lg:text-xs font-semibold ">({stop.status})</p>
                                    }
                                    <p className="text-[10px] lg:text-xs mt-1 text-gray-400">
                                        {stop.EmployeeName || stop.user_name}: {formattedDate}
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default CarJourneyTimeline;

// import React from "react";
// import { FaCar } from "react-icons/fa";

// const CarJourneyTimeline = ({ journeyData }) => {
//     const formatDateTime = (isoString) => {
//         const dateObj = new Date(isoString);

//         // Format date as dd/MM/YYYY
//         const formattedDate = dateObj.toLocaleDateString("en-GB");

//         // Format time as HH:mm:ss
//         const formattedTime = dateObj.toLocaleTimeString("en-US", {
//             hour: "2-digit",
//             minute: "2-digit",
//             second: "2-digit",
//             hour12: false,
//         });

//         return { formattedDate, formattedTime };
//     };

//     return (
//         <div className="relative flex flex-col items-center w-full">
//             {/* Car in the center */}
//             <div className="relative flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full ">
//                 <FaCar size={50} className="text-2xl" />
//             </div>

//             {/* Journey Timeline */}
//             <div className="w-full space-y-4">
//                 {journeyData.map((stop, index) => {
//                     // Determine position (left or right) based on index
//                     const isLeft = index % 2 == 0;
//                     // Determine content based on stop.Type and stop.status
//                     let content;
//                     let Location1;
//                     if (stop.Type == 1) {
//                         content = "Audit";
//                         Location1 = `${stop.Location1}`
//                     } else if (stop.Type == 2 && stop.status === "Out") {
//                         content = "Internal Movement ";
//                         Location1 = `${stop.Location1}`
//                     } else if (stop.Type == 2 && stop.status === "In") {
//                         content = "Internal Movement";
//                         Location1 = `${stop.Location1} (In)`
//                     } else if (stop.Type == 3 && stop.status === "Out") {
//                         content = "Branch Transfer ";
//                         Location1 = `${stop.Location1} (Out)`

//                     } else if (stop.Type == 3 && stop.status === "In") {
//                         content = "Branch Transfer";
//                         Location1 = `${stop.Location1} (Out)`
//                     }

//                     const { formattedDate, formattedTime } = formatDateTime(stop.AuditTime);

//                     return (
//                         <div key={index} className="relative flex w-full">
//                             {/* Line connecting steps */}
//                             {index > 0 && (
//                                 <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[2px] h-16 bg-off"></div>
//                             )}

//                             {/* Content box */}

//                             <div
//                                 className={`flex flex-col text-start items-center justify-${isLeft ? "start" : "end"}`}
//                             >
//                                 <div className="bg-off dark:bg-dark p-2 rounded-lg shadow-lg max-w-md whitespace-nowrap overflow-hidden uppercase">
//                                     <p className="text-xs font-bold ">{content}</p>
//                                     <p className="text-xs font-semibold">{Location1}</p>
//                                     <p className="text-xs mt-1 text-gray-400">
//                                         {stop.EmployeeName || stop.user_name}: {formattedDate} |{" "}
//                                         {formattedTime}
//                                     </p>
//                                 </div>
//                             </div>
//                         </div>
//                     );
//                 })}
//             </div>
//         </div>
//     );
// };

// export default CarJourneyTimeline;
