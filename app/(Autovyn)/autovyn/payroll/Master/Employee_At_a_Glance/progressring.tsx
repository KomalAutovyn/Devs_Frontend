import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const LeaveProgressRing = ({ leaveType = "Leave Type", opBal, availLev, clBal, GenLev }) => {
  // Total value for the calculation (opBal + availLev + clBal + GenLev)
  const total = opBal + availLev + clBal + GenLev;

  // Calculate percentage values relative to the total
  const opBalPercentage = total > 0 ? ((opBal / total) * 100).toFixed(0) : 0;
  const availLevPercentage = total > 0 ? ((availLev / total) * 100).toFixed(0) : 0;
  const clBalPercentage = total > 0 ? ((clBal / total) * 100).toFixed(0) : 0;
  const GenLevPercentage = total > 0 ? ((GenLev / total) * 100).toFixed(0) : 0;

  // Determine progress bar color for each ring
  const getPathColor = (value) => {
    if (value === opBal) return "#22c55e"; // Green for opening balance
    if (value === availLev) return "#0fc1e0"; // Blue for available leaves
    if (value === clBal) return "#a8b509"; // Yellow for closing balance
    if (value === GenLev) return "#c50e0b"; // Red for generated leaves
    return "#d3d3d3"; // Default gray
  };

  return (
    <div className="flex items-center bg-white dark:bg-input rounded shadow h-full pb-3">
      {/* Left Section: Leave Type and Nested Progress Rings */}
      <div className="flex flex-col items-center ml-10">
        {/* Leave Type */}
        <h4 className="text-center text-sm font-semibold mb-2">{leaveType}</h4>

        {/* Outermost Ring: Op_Bal */}
        <div style={{ width: 90, height: 84, position: "relative" }}>
          <CircularProgressbar
            value={opBalPercentage}
            maxValue={100}
            // text={`${opBalPercentage}%`}
            styles={buildStyles({
              pathColor: getPathColor(opBal),
              textColor: "#000",
              trailColor: "#f3f3f3",
              strokeLinecap: "round",
            })}
          />
          {/* Second Ring: GenLev */}
          <div style={{ position: "absolute", top: 11, left: 11, width: "74%", height: "64%" }}>
            <CircularProgressbar
              value={GenLevPercentage}
              maxValue={100}
              // text={`${GenLevPercentage}%`}
              styles={buildStyles({
                pathColor: getPathColor(GenLev),
                textColor: "#000",
                trailColor: "#f3f3f3",
                strokeLinecap: "round",
              })}
            />
          </div>
          {/* Third Ring: Avail_Lev */}
          <div style={{ position: "absolute", top: 20, left: 20, width: "54%", height: "44%" }}>
            <CircularProgressbar
              value={availLevPercentage}
              maxValue={100}
              // text={`${availLevPercentage}%`}
              styles={buildStyles({
                pathColor: getPathColor(availLev),
                textColor: "#000",
                trailColor: "#f3f3f3",
                strokeLinecap: "round",
              })}
            />
          </div>
          {/* Innermost Ring: Cl_Bal */}
          <div style={{ position: "absolute", top: 29, left: 29, width: "34%", height: "24%" }}>
            <CircularProgressbar
              value={clBalPercentage}
              maxValue={100}
            //   text={`${clBalPercentage}%`}
              styles={buildStyles({
                pathColor: getPathColor(clBal),
                textColor: "#000",
                trailColor: "#f3f3f3",
                strokeLinecap: "round",
              })}
            />
          </div>
        </div>
      </div>

      {/* Right Section: Leave Data */}
      <div className="ml-4 mt-8 text-sm text-left">
        {/* Color boxes with matching colors for each data */}
        <div className="flex items-center">
          <div
            style={{
              width: 8,
              height: 8,
              backgroundColor: getPathColor(opBal),
              marginRight: 8,
            }}
          ></div>
          <p>Opening: {opBal}</p>
        </div>
        <div className="flex items-center">
          <div
            style={{
              width: 8,
              height: 8,
              backgroundColor: getPathColor(GenLev),
              marginRight: 8,
            }}
          ></div>
          <p>Generated: {GenLev}</p>
        </div>
        <div className="flex items-center">
          <div
            style={{
              width: 8,
              height: 8,
              backgroundColor: getPathColor(availLev),
              marginRight: 8,
            }}
          ></div>
          <p>Availed: {availLev}</p>
        </div>
        <div className="flex items-center">
          <div
            style={{
              width: 8,
              height: 8,
              backgroundColor: getPathColor(clBal),
              marginRight: 8,
            }}
          ></div>
          <p>Closing: {clBal}</p>
        </div>
      </div>
    </div>
  );
};

export default LeaveProgressRing;
