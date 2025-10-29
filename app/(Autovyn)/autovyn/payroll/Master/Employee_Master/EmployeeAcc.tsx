"use client";
import Acheckbox from "@/components/atoms/Checkbox";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import SmallTitle from "@/components/atoms/smallTitle";
import React from "react";
import { useFormData } from "./Context/FormDataContext";
const yesno = [
  { value: "1", label: "YES" },
  { value: "2", label: "NO" },
];
const type = [
  { value: "1", label: "TYPE1" },
  { value: "2", label: "TYPE2" },
];
export default function page() {
  const { formData, setFormData } = useFormData();

  const handleSelectChange = (name: any, selectedOption: any) => {
    const value = selectedOption;
    setFormData((prevData) => ({
      ...prevData,
      EmpMst: {
        ...prevData.EmpMst,
        [name]: value,
      },
    }));
    console.log(formData, "bnext");
  };

  const handleInputChange = (name: any, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      EmpMst: {
        ...prevData.EmpMst,
        [name]: value,
      },
    }));

    console.log(formData, "bnext");
  };

  return (
    <>
      <div
        className="tab-pane fade "
        id="ex1-tabs-7"
        role="tabpanel"
        aria-labelledby="ex1-tab-7"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="col-span-1 p-2 shadow rounded-lg dark:bg-primary dark:bg-opacity-10 mt-2">
            <div className="container front p-2">
              <SmallTitle text="Mobile App access" />
              <hr className="text-body-color p-2" />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="col-span-1">
                  <div className="grid grid-cols-1">
                    <div className="col-span-1 mt-1.5 mb-1">
                      <SelectSearch
                        name={"App_Attendance"}
                        title="Allow App Attendance"
                        options={yesno}
                        selectedValue={formData.EmpMst.App_Attendance}
                        handleInputChange={handleInputChange}
                      />
                    </div>

                    <div className="col-span-1">
                      <div className="p-1">
                        <Ainput
                          title="Mobile IMEI Number:"
                          type="text"
                          name="IEMI"
                          value={formData.EmpMst.IEMI}
                          handleInputChange={handleInputChange}
                        />
                      </div>
                    </div>
                    <div className="col-span-1">
                      <div className="p-1">
                        <Ainput
                          title="Android Mobile id:"
                          type="text"
                          name="Android_ID"
                          value={formData.EmpMst.Android_ID}
                          handleInputChange={handleInputChange}
                        />
                      </div>
                    </div>
                    <div className="col-span-1">
                      <div className="p-1">
                        <div className="grid grid-cols-12 gap-x-2">
                          {/* Mobile Punch In/Out */}
                          <div className="col-span-12 md:col-span-6">
                            <SelectSearch
                              title="Allow Mobile App Punch In/Out:"
                              name="mPunch"
                              options={yesno}
                              selectedValue={formData.EmpMst.mPunch}
                              handleInputChange={handleInputChange}
                            />
                          </div>

                          {/* Mobile Rights */}
                          <div className="col-span-12 md:col-span-6">
                            <SelectSearch
                              options={yesno}
                              title="MOBILE RIGHTS"
                              name="MOBILE_RIGHTS"
                              selectedValue={formData.EmpMst.MOBILE_RIGHTS?.toString()}
                              handleInputChange={handleInputChange}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-span-1">
                  <div className="grid grid-cols-1">
                    <div className="col-span-1">
                      <div className="p-1">
                        <SelectSearch
                          options={yesno}
                          title="Allow Mobile Misspunch Request:"
                          name="mMispunch"
                          selectedValue={formData.EmpMst.mMispunch}
                          handleInputChange={handleInputChange}
                        />
                      </div>
                    </div>
                    <div className="col-span-1">
                      <div className="p-1">
                        <SelectSearch
                          options={yesno}
                          title="Allow Mobile App Punch Approval:"
                          name="mApprove"
                          selectedValue={formData.EmpMst.mApprove}
                          handleInputChange={handleInputChange}
                        />
                      </div>
                    </div>
                    <div className="col-span-1">
                      <div className="p-1 ">
                        <SelectSearch
                          options={yesno}
                          title="Allow Mobile App Leave Request:"
                          name="mLeave"
                          selectedValue={formData.EmpMst.mLeave}
                          handleInputChange={handleInputChange}
                        />
                      </div>
                    </div>
                    <div className="col-span-1">
                      <div className="p-1">
                        <SelectSearch
                          options={yesno}
                          title="Allow Attendance Calendar View:"
                          name="mCalender"
                          selectedValue={formData.EmpMst.mCalender}
                          handleInputChange={handleInputChange}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="container  front p-2 ">
              <SmallTitle text="Employee Reporting tree" />
              <hr className="text-body-color" />
              <div className="col-12  ">
                <div className="container-fluid p-2   ">
                  <div className="flex gap-3 space-x-11">
                    <div className="col-span-3 lg:col-span-3">
                      <div className="p-1">
                        <Ainput
                          title="Reporting 1"
                          type="text"
                          name="Reporting_1"
                          className="form-control "
                          value={formData?.EmpMst.Reporting_1}
                          handleInputChange={handleInputChange}
                          disabled
                        />
                      </div>
                    </div>

                    <div className="col-span-4 lg:col-span-4">
                      <div className="p-1">
                        <Ainput
                          title="Reporting 2"
                          type="text"
                          name="Reporting_2"
                          className="form-control"
                          value={formData.EmpMst.Reporting_2}
                          handleInputChange={handleInputChange}
                          disabled
                        />
                      </div>
                    </div>

                    <div className="col-span-4 lg:col-span-4">
                      <div className="p-1">
                        <Ainput
                          title="HR Team"
                          type="text"
                          name="Reporting_3"
                          className="form-control"
                          value={formData.EmpMst.Reporting_3}
                          handleInputChange={handleInputChange}
                          disabled
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="container front p-2 gap-3 ">
              <SmallTitle text="Employee MSPN ID" />
              <hr className="text-body-color" />
              <div className="grid grid-cols-12 gap-2">
                <div className="col-span-4">
                  <div className="p-1">
                    <Ainput
                      title="MSPN ID"
                      type="text"
                      name="MSPN_Id"
                      value={formData.EmpMst.MSPN_Id}
                      handleInputChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="col-span-4">
                  <div className="p-1">
                    <SelectSearch
                      options={yesno}
                      title="MSPN Certified"
                      name="IsMSPN"
                      selectedValue={formData.EmpMst.IsMSPN?.toString()}
                      handleInputChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="col-span-4">
                  <div className="p-1">
                    <Ainput
                      title="MSPN_DTL"
                      type="text"
                      name="MSPN_DTL"
                      value={formData.EmpMst.MSPN_DTL}
                      handleInputChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-1 p-2 shadow rounded-lg dark:bg-primary dark:bg-opacity-10 mt-2">
            <div className="front p-2 ">
              <div className="grid grid-cols-1">
                <div className="col-span-6">
                  <SmallTitle text="In/Out time in Relaxation in hrs" />
                  <hr className="text-body-color p-2" />
                  <div className="p-1">
                    <SelectSearch
                      options={type}
                      title="Relaxation Type:"
                      selectedValue={formData.EmpMst.Relaxation_Type?.toString()}
                      name="Relaxation_Type"
                      handleInputChange={handleInputChange}
                    />
                  </div>
                  <SmallTitle text="Shift IN/Out Relaxation (hrs)" />
                  <div className="grid grid-cols-1">
                    <div className="col-span-3">
                      <div className="p-1">
                        <Ainput
                          title="Shift In Relation (in hrs):"
                          type="text"
                          name="ShiftIn_Relaxation"
                          value={formData.EmpMst.ShiftIn_Relaxation}
                          handleInputChange={handleInputChange}
                        />
                      </div>
                    </div>

                    <div className="col-span-6">
                      <div className="p-1">
                        <Ainput
                          title="Shift Out Relation (in hrs):"
                          type="text"
                          value={formData.EmpMst.ShiftOut_Relaxation}
                          name="ShiftOut_Relaxation"
                          handleInputChange={handleInputChange}
                        />
                      </div>
                    </div>

                    <div className="col-span-6">
                      <div className="p-1">
                        <Ainput
                          title="Cumulative Shift Relation:"
                          type="number"
                          value={formData.EmpMst.Cumulative_Relaxation}
                          name="Cumulative_Relaxation"
                          handleInputChange={handleInputChange}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <hr className="text-body-color p-2 mt-2" />
            <SmallTitle text="Link Multiple Employee Codes" />
            <div className="col-span-12">
              <div className="w-full p-2">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="col-span-12 md:col-span-1">
                    <div className="p-1">
                      <Ainput
                        title="EMP Code2:"
                        type="text"
                        name="empcode2"
                        value={formData.EmpMst.empcode2}
                        handleInputChange={handleInputChange}
                      />
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-1">
                    <div className="p-1">
                      <Ainput
                        title="EMP Code3:"
                        type="text"
                        name="empcode3"
                        value={formData.EmpMst.empcode3}
                        handleInputChange={handleInputChange}
                      />
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-1">
                    <div className="p-1">
                      <Ainput
                        title="EMP Code4:"
                        type="text"
                        name="empcode4"
                        className="form-input"
                        value={formData.EmpMst.empcode4}
                        handleInputChange={handleInputChange}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
