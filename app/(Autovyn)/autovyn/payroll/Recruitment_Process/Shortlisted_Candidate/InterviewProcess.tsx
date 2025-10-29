"use client";

import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import { useFormData } from "./Context/FormDataContext"; // Alias the first useFormData
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { useEffect, useState } from "react";


import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import AButton from "@/components/atoms/Buttton";
import ATextArea from "@/components/textArea";


const interviewStatus1 = [

  { value: "1", label: "Accepted" },
  { value: "2", label: "Next Interview Needed" },
  { value: "3", label: "Rejected" }
]
const interviewStatus2 = [
  { value: "1", label: "Accepted" },
  { value: "2", label: "Next Interview Needed" },
  { value: "3", label: "Rejected" }
]
const interviewStatus3 = [
  { value: "1", label: "Accepted" },
  { value: "2", label: "Next Interview Needed" },
  { value: "3", label: "Rejected" }
]
const interviewStatus4 = [
  { value: "1", label: "Accepted" },
  { value: "2", label: "Next Interview Needed" },
  { value: "3", label: "Rejected" }
]


const InterviewProcess = ({ flag }) => {
  const [flageData, setflageDataData] = useState<boolean>(false); // Initialize state as false
  const [rescheduleStage, setRescheduleStage] = useState(null);



  useEffect(() => {
    // Check if flageData is equal to 'true'
    if (flag == "true") {
      console.log("run if condition");
      setflageDataData(true); // Convert flageData value to true if it's 'true'
    } else {
      console.log("run else condition");
      setflageDataData(false); // Otherwise, set it to false
    }
  }, [flag]); // Dependency array, rerun when flageData changes

  // Log flageData after it updates
  useEffect(() => {
    console.log(flageData, "flageData", typeof flageData); // Log the updated flageData
  }, [flageData]); // Runs when flageData changes



  const user = useCurrentUser();

  const { formData, setFormData } = useFormData()
  const [isDialogOpen, setIsDialogOpen] = useState(false);




  const handleInputchange = (name, value) => {
    if (name == "INTR1RATING" || name == "INTR2RATING" || name == "INTR3RATING" || name == "INTR4RATING") {
      if (value > 5) {
        return;
      }
      const value1 = value.replace(/[^0-9.]/g, ''); // Allow only numbers and a decimal point
      const validValue = value1.split('.').length > 2 ? value1.slice(0, value1.lastIndexOf('.')) : value1; // Prevent multiple decimal points
      setFormData((prevState) => ({
        ...prevState,
        [name]: validValue
      }));
    }
    if (name === "INTR1SALARY" || name === "INTR2SALARY" || name === "INTR3SALARY" || name === "INTR4SALARY") {
      const value1 = value.replace(/[^0-9.]/g, '');
      const validValue = value1.split('.').length > 2 ? value1.slice(0, value1.lastIndexOf('.')) : value1;

      if (validValue >= 0 && validValue <= 1000000000) {
        setFormData((prevState) => ({
          ...prevState,
          [name]: validValue
        }));
      }
    }
    else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };



  const SubmitData = async () => {
    console.log(formData, "SubmitData");
    try {
      if (formData.INT_STATUS == "99") {
        Swal.fire({
          icon: 'info',
          title: "wait",
          text: 'This data is rejected.',
        });
        return;
      }
      const dataToSend = {
        tran_id: formData.TRAN_ID,
        interviewData: [
          {
            status: formData.INTR1STATUS,
            rating: formData.INTR1RATING,
            remark: formData.INTR1REMARK,
            salary: formData.INTR1SALARY
          },
          {
            status: formData.INTR2STATUS,
            rating: formData.INTR2RATING,
            remark: formData.INTR2REMARK,
            salary: formData.INTR2SALARY
          },
          {
            status: formData.INTR3STATUS,
            rating: formData.INTR3RATING,
            remark: formData.INTR3REMARK,
            salary: formData.INTR3SALARY
          },
          {
            status: formData.INTR4STATUS,
            rating: formData.INTR4RATING,
            remark: formData.INTR4REMARK,
            salary: formData.INTR4SALARY
          },
        ]
      };


      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/candidateresult`,
        dataToSend,
        {
          headers: {
            compcode: formData?.compcode ? formData?.compcode : user?.Comp_Code,
          },
        }
      );
      console.log(response, "responseData");
      Swal.fire({
        icon: 'success',
        title: "Success",
        text: 'Interview Review saved successfully',
      });


    } catch (error) {
      console.log("Response Data:", error);
      Swal.fire({
        icon: 'error',
        title: "Error",
        text: 'Failed to save interview review. Please try again later.',
      });
    }
  };
  console.log(user , "user")

  const handleOPenDialog = async () => {
    setIsDialogOpen(true)
  }

  const [ReschedulDisableStage1, setReschedulDisableStage1] = useState(false)
  const [ReschedulDisableStage2, setReschedulDisableStage2] = useState(false)
  const [ReschedulDisableStage3, setReschedulDisableStage3] = useState(false)
  const [ReschedulDisableStage4, setReschedulDisableStage4] = useState(false)

  const handleRescheduleRemark = async () => {
    if (!rescheduleStage) return;

    const remark = formData?.RescheduleRemark;
    const RescheduleDate = formData?.RescheduleDate;
    const RescheduleTime = formData?.RescheduleTime;



    const reschedulePayload = {
      reschedule_status: true,
      remark: remark,
      RescheduleDate: RescheduleDate,
      RescheduleTime: RescheduleTime,
      TRAN_ID: formData?.TRAN_ID ,
      HR_EMPCODE: user?.EMPCODE,

    };

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/${rescheduleStage}`,
        reschedulePayload,
        {
          headers: {
            compcode: formData?.compcode || user?.Comp_Code,
          },
        }
      );
      console.log(response)

      Swal.fire({
        icon: "success",
        title: "Rescheduled!",
        text: `Interview has been rescheduled successfully.`,
      });
      setReschedulDisableStage1(true)
      setReschedulDisableStage2(true)
      setReschedulDisableStage3(true)
      setReschedulDisableStage4(true)

      setIsDialogOpen(false);
      setFormData(prev => ({
        ...prev,
        RescheduleRemark: "",
        RescheduleDate: null,
        RescheduleTime: null,
      }));
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Failed",
        text: "Could not reschedule interview. Try again.",
      });
    }
  };

  const DialogDiasbled = () => {
    setIsDialogOpen(false);
    setFormData({
      RescheduleRemark: "",
      RescheduleDate: "",
      RescheduleTime: "",
    })
  }





  return (
    <>
      <div className="pb-1 mt-2">
        <div className="grid grid-cols-12 gap-2">
          <div className=" lg:col-span-3 md:col-span-6 col-span-12 w-full  h-auto px-1  dark:bg-primary dark:bg-opacity-10 rounded-lg shadow-signUp p-1">
            <div className="col-span-12 flex justify-between px-1">
              <div className="text-sm uppercase font-bold">Stage 1:</div>
              <div>
                <Button size={"default"} variant={"print"} className="mr-3 h-6 text-[14px]" onClick={() => {
                  setRescheduleStage("Schedule1interview");
                  setIsDialogOpen(true);
                }}
                  disabled={
                    ReschedulDisableStage1
                      ? true
                        : formData?.INTR2BY
                          ? true
                          : formData?.INTR1BY
                            ? false
                            : true
                  }


                >ReSchedule</Button>
              </div> </div>
            <div >
              <Ainput
                title="Remark"
                disabled={
                  ReschedulDisableStage1
                    ? true
                      : formData?.INTR2BY
                        ? true
                        : formData?.INTR1BY
                          ? false
                          : true
                }


                name={"INTR1REMARK"}
                type="text"
                value={formData.INTR1REMARK}
                handleInputChange={handleInputchange}
              />
            </div>
            <div>
              <p className="text-lg uppercase font-semibold">Reviewer Feedback</p>
            </div>
            <div >
              <Ainput
                title="Rating out of 5"
                name={"INTR1RATING"}
                type="number"
                disabled={
                  ReschedulDisableStage1
                    ? true
                      : formData?.INTR2BY
                        ? true
                        : formData?.INTR1BY
                          ? false
                          : true
                }


                value={formData.INTR1RATING}
                handleInputChange={handleInputchange}
              />
            </div>
            <div>
              <li>Salary we can think of</li>
            </div>
            <div >
              <Ainput
                title=""
                name={"INTR1SALARY"}
                type="number"
                disabled={
                  ReschedulDisableStage1
                    ? true
                      : formData?.INTR2BY
                        ? true
                        : formData?.INTR1BY
                          ? false
                          : true
                }


                value={formData.INTR1SALARY}
                handleInputChange={handleInputchange}

              />
            </div>
            <SelectSearch
              selectedValue={formData.INTR1STATUS?.toString()}
              options={interviewStatus1}
              title="Interview status:"
              name={"INTR1STATUS"}
              handleInputChange={handleInputchange}
              disabled={formData?.INTR2BY ? true : formData?.INTR1BY ? false : true}

            />
          </div>
          <div className=" lg:col-span-3 md:col-span-6 col-span-12 w-full  h-auto px-1  dark:bg-primary dark:bg-opacity-10 rounded-lg shadow-signUp p-1">
            <div className="col-span-12 flex justify-between px-1">
              <div className="text-sm uppercase font-bold">Stage 2:</div>
              <div>
                <Button size={"default"} variant={"print"} className="mr-3 h-6 text-[14px]" onClick={() => {
                  setRescheduleStage("Schedule2interview"); setIsDialogOpen(true);
                }}
                  disabled={
                    ReschedulDisableStage2
                      ? true
                        : formData?.INTR3BY
                          ? true
                          : formData?.INTR2BY
                            ? false
                            : true
                  }
                >ReSchedule</Button>
              </div> </div>
            <div >
              <Ainput
                title="Remark"
                disabled={
                  ReschedulDisableStage2
                    ? true
                      : formData?.INTR3BY
                        ? true
                        : formData?.INTR2BY
                          ? false
                          : true
                }

                name={"INTR2REMARK"}
                type="text"
                value={formData.INTR2REMARK}
                handleInputChange={handleInputchange}

              />
            </div>
            <div>
              <p className="text-lg uppercase font-semibold">Reviewer Feedback</p>
            </div>

            <div >
              <Ainput
                disabled={
                  ReschedulDisableStage2
                    ? true
                      : formData?.INTR3BY
                        ? true
                        : formData?.INTR2BY
                          ? false
                          : true
                }


                title="Rating out of 5"
                name={"INTR2RATING"}
                type="number"
                value={formData.INTR2RATING}
                handleInputChange={handleInputchange}
              />
            </div>
            <div>
              <li>Salary we can think of</li>
            </div>
            <div >
              <Ainput
                title=""
                disabled={
                  ReschedulDisableStage2
                    ? true
                      : formData?.INTR3BY
                        ? true
                        : formData?.INTR2BY
                          ? false
                          : true
                }

                name={"INTR2SALARY"}
                type="number"
                value={formData.INTR2SALARY}
                handleInputChange={handleInputchange}

              />
            </div>
            <SelectSearch
              selectedValue={formData.INTR2STATUS?.toString()}
              options={interviewStatus2}
              title={'Interview status:'}
              disabled={
                ReschedulDisableStage2
                  ? true
                    : formData?.INTR3BY
                      ? true
                      : formData?.INTR2BY
                        ? false
                        : true
              }

              name={"INTR2STATUS"}
              handleInputChange={handleInputchange}
            />
          </div>
          <div className=" lg:col-span-3 md:col-span-6 col-span-12 w-full  h-auto px-1  dark:bg-primary dark:bg-opacity-10 rounded-lg shadow-signUp p-1">
            <div className="col-span-12 flex justify-between px-1">
              <div className="text-sm uppercase font-bold">Stage 3:</div>
              <div>
                <Button size={"default"} variant={"print"} className="mr-3 h-6 text-[14px]" onClick={() => {
                  setRescheduleStage("Schedule3interview");
                  setIsDialogOpen(true);
                }}
                  disabled={
                    ReschedulDisableStage3
                      ? true
                        : formData?.INTR4BY
                          ? true
                          : formData?.INTR3BY
                            ? false
                            : true
                  }


                >ReSchedule</Button>
              </div> </div>

            <div >
              <Ainput
                title="Remark"
                name={"INTR3REMARK"}
                disabled={
                  ReschedulDisableStage3
                    ? true
                      : formData?.INTR4BY
                        ? true
                        : formData?.INTR3BY
                          ? false
                          : true
                }


                type="text"
                value={formData.INTR3REMARK}
                handleInputChange={handleInputchange}

              />
            </div>
            <div>
              <p className="text-lg uppercase font-semibold">Reviewer Feedback</p>
            </div>

            <div >
              <Ainput
                disabled={
                  ReschedulDisableStage3
                    ? true
                      : formData?.INTR4BY
                        ? true
                        : formData?.INTR3BY
                          ? false
                          : true
                }

                title="Rating out of 5"
                name={"INTR3RATING"}
                type="number"
                value={formData.INTR3RATING}
                handleInputChange={handleInputchange}

              />
            </div>
            <div>
              <li>Salary we can think of</li>
            </div>
            <div >
              <Ainput
                disabled={
                  ReschedulDisableStage3
                    ? true
                      : formData?.INTR4BY
                        ? true
                        : formData?.INTR3BY
                          ? false
                          : true
                }


                title=""
                name={"INTR3SALARY"}
                type="number"
                value={formData.INTR3SALARY}
                handleInputChange={handleInputchange}

              />
            </div>
            <SelectSearch
              disabled={
                ReschedulDisableStage3
                  ? true
                    : formData?.INTR4BY
                      ? true
                      : formData?.INTR3BY
                        ? false
                        : true
              }

              selectedValue={formData.INTR3STATUS?.toString()}
              options={interviewStatus3}
              title={'Interview status:'}
              name={"INTR3STATUS"}
              handleInputChange={handleInputchange}
            />
          </div>
          <div className=" lg:col-span-3 md:col-span-6 col-span-12 w-full  h-auto px-1  dark:bg-primary dark:bg-opacity-10 rounded-lg shadow-signUp p-1">
            <div className="col-span-12 flex justify-between px-1">
              <div className="text-sm uppercase font-bold">Stage 4:</div>
              <div>
                <Button size={"default"} variant={"print"} className="mr-3 h-6 text-[14px]" onClick={() => {
                  setRescheduleStage("Schedule4interview");
                  setIsDialogOpen(true);
                }}

                  disabled={
                    ReschedulDisableStage4
                      ? true
                        : formData?.INTR4BY
                          ? false
                          : true
                  }

                >ReSchedule</Button>
              </div> </div>


            <div >
              <Ainput
                title="Remark"
                name={"INTR4REMARK"}
                type="text"
                disabled={
                  ReschedulDisableStage4
                    ? true
                      : formData?.INTR4BY
                        ? false
                        : true
                }


                value={formData.INTR4REMARK}
                handleInputChange={handleInputchange}

              />
            </div>
            <div>
              <p className="text-lg uppercase font-semibold">Reviewer Feedback</p>
            </div>

            <div >
              <Ainput
                title="Rating out of 5"
                name={"INTR4RATING"}
                disabled={
                  ReschedulDisableStage4
                    ? true
                      : formData?.INTR4BY
                        ? false
                        : true
                }

                type="number"
                value={formData.INTR4RATING}
                handleInputChange={handleInputchange}

              />
            </div>
            <div>
              <li>Salary we can think of</li>
            </div>
            <div >
              <Ainput
                title=""
                name={"INTR4SALARY"}
                type="number"
                disabled={
                  ReschedulDisableStage4
                    ? true
                      : formData?.INTR4BY
                        ? false
                        : true
                }

                value={formData.INTR4SALARY}
                handleInputChange={handleInputchange}

              />
            </div>
            <SelectSearch
              selectedValue={formData.INTR4STATUS?.toString()}
              options={interviewStatus4}
              title={'Interview status:'}
              name={"INTR4STATUS"}
              disabled={
                ReschedulDisableStage4
                  ? true
                    : formData?.INTR4BY
                      ? false
                      : true
              }

              handleInputChange={handleInputchange}
            />
          </div>
        </div>
        <div className="grid grid-cols-12">
          <div className="col-span-4"></div>
          <div className="col-span-4 mt-1 flex">
            <div>
              <Button variant="save" onClick={SubmitData} >Submit</Button>
            </div>
            <div className="ml-3">
              {/* <Button variant="update">update</Button> */}
            </div>
          </div>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-full max-w-screen-lg  lg:h-[200px] md:h-[200px]  -mt-9 ">
            <DialogHeader>

              <DialogTitle className="mt-2 ml-3 flex "> <div>ReSchedule Details</div></DialogTitle>
              <hr className="bg-body-color mx-2" />
              <DialogDescription>
                <div className="p-2" style={{ maxHeight: "150px", overflowY: "scroll" }}>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-2 mt-3">
                    <div className="col-span-12 md:col-span-6">
                      <ATextArea
                        rows={1}
                        className="w-full dark:bg-primary dark:bg-opacity-10"
                        title="Reason Remark"
                        name="RescheduleRemark"
                        value={formData?.RescheduleRemark}
                        handleInputChange={handleInputchange}
                      />
                    </div>


                    <div className="col-span-12 md:col-span-3">
                      <Ainput
                        className="w-full dark:bg-primary dark:bg-opacity-10"
                        title="Interview Date"
                        type="date"
                        name="RescheduleDate"
                        value={formData?.RescheduleDate}
                        handleInputChange={handleInputchange}
                      />
                    </div>

                    <div className="col-span-12 md:col-span-3">
                      <Ainput
                        className="w-full dark:bg-primary dark:bg-opacity-10"
                        title="Interview Time"
                        type="time"
                        name="RescheduleTime"
                        value={formData?.RescheduleTime}
                        handleInputChange={handleInputchange}
                      />
                    </div>



                    <div className="col-span-12 md:col-span-12 mt-5">
                      <div className="flex justify-center">
                        <div className="col-span-1 flex items-end">
                          <AButton text="Save" color="save" onClick={handleRescheduleRemark} />
                        </div>
                        <div className="col-span-1 flex items-end">
                          <AButton text="Exit" color="exit" onClick={DialogDiasbled} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
};
export default InterviewProcess;