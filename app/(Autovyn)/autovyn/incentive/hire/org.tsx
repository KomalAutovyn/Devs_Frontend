"use client";
import React, { useEffect, useState } from "react";
import ApexTree from "apextree";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";

const OrgChart = () => {
  const user = useCurrentUser();
  const [chartsData, setChartsData] = useState([]);
  const [chartsRendered, setChartsRendered] = useState(false);

  const fetchGraphData = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Incentive/TeamView`,
        {
          Loc_Code: user?.branch
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setChartsData(result.data.data); 
      console.log("Fetched Graph Data:", result.data.data); 
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchGraphData();
  }, []);

  useEffect(() => {
    if (chartsData.length > 0 && !chartsRendered) {
      chartsData.forEach((graph, index) => {
        const data = { ...graph };
        const options = {
          contentKey: "data",
          width: 1400,
          height: 600,
          nodeWidth: 80,
          nodeHeight: 100,
          fontColor: "#fff",
          borderColor: "#333",
          childrenSpacing: 50,
          siblingSpacing: 20,
          direction: "top",
          enableExpandCollapse: true,
          nodeTemplate: (content) =>
            `<div style='display: flex; flex-direction: column; justify-content: center; align-items: center; height: 100%; width: 100%; '>
              <img style='width: 40px; height: 40px; border-radius: 50%;' src='${content.imageURL}' alt='' />
              <div style="text-align: center; font-weight: 900; font-family: Arial; font-size: 7px; width: 100%;">${content.name}</div>
              <div style="text-align: center; font-weight: 900; font-family: Arial; font-size: 10px; width: 100%; font-color:black;">${content.designation}</div>
            </div>`,
          canvasStyle: "background:transparent",
          enableToolbar: true,
        };
        const treeContainer = document.getElementById(`svg-tree-${index}`);
        if (treeContainer) {
          const tree = new ApexTree(treeContainer, options);
          tree.render(data);
        } else {
          console.error(`Tree container ${index + 1} not found.`);
        }
      });
      setChartsRendered(true);
    }
  }, [chartsData]);

  return (
    <div>
      {chartsData.map((_, index) => (
        <div key={index} id={`svg-tree-${index}`} style={{ marginBottom: "20px" }}></div>
      ))}
    </div>
  );
};

export default OrgChart;
