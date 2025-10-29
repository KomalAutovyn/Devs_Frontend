"use client";
import React from "react";
import PlainGraph from "@/components/Templates/plainBarGraph";

const BudgDashDept = ({empexp, EmpDept, deptSal, deptSalExc}) => {
  return (
    <div className="pb-2 shadow-lg ">
      <div className="grid grid-cols-12 gap-1 mt-1">

        <div className="lg:col-span-12 md:col-span-12 col-span-12 rounded px-4 py-2">
          <PlainGraph
            data={empexp}
            title={"Open Positions By Department"}
            yaxis={"Openings"}
          />
        </div>
        <div className="lg:col-span-12 md:col-span-12 col-span-12 rounded px-4 py-2">
          <PlainGraph
            data={EmpDept}
            title={"Excess Employees By Department"}
            yaxis={"Employees"}
          />
        </div>
        <div className="lg:col-span-12 md:col-span-12 col-span-12 rounded px-4 py-2">
          <PlainGraph
            data={deptSal}
            title={"Salary Budget Remaining By Department"}
            yaxis={"Gross Salary"}
          />
        </div>
        <div className="lg:col-span-12 md:col-span-12 col-span-12 rounded px-4 py-2">
          <PlainGraph
            data={deptSalExc}
            title={"Excess Salary By Department"}
            yaxis={"Gross Salary"}
          />
        </div>
      </div>
    </div>
  );
};

export default BudgDashDept;

