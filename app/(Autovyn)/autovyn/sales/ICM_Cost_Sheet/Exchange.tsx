"use clicent"
import { useState } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import { useTheme } from "next-themes";
import { CSSTransition, SwitchTransition } from "react-transition-group";
import Exchange1 from "./Exchange1";
import Exchange3 from "./Exchange3";
import Exchange2 from "./Exchange2";



const Exchange = ({ DropDownData }) => {

    const { theme, setTheme } = useTheme();
    const [activeTab, setActiveTab] = useState<number>(0);
    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
      };
     
    return (
        <div>
            <div className="grid grid-cols-12 gap-x-2   shadow-signUp p-2">
                <div className="col-span-12 mb-2 bg-white dark:bg-input">
                    <Box
                        sx={{
                            maxWidth: { xs: 320, sm: 480, lg: 1000 },
                        }}
                    >
                        <Tabs
                            value={activeTab}
                            onChange={handleChange}
                            variant="scrollable"
                            scrollButtons="auto"
                            sx={{
                                minHeight: 36,
                            }}
                        >
                            <Tab
                                label={
                                    <span
                                        style={{
                                            color:
                                                activeTab === 0
                                                    ? theme === "dark"
                                                        ? "#0000FF"
                                                        : "#0000FF"
                                                    : theme === "dark"
                                                        ? "white"
                                                        : "black",
                                        }}
                                    >
                                       Exchange-01
                                    </span>
                                }
                                sx={{
                                    minHeight: 36,
                                    padding: "6px 12px",
                                }}
                            />
                            <Tab
                                label={
                                    <span
                                        style={{
                                            color:
                                                activeTab === 1
                                                    ? theme === "dark"
                                                        ? "#0000FF"
                                                        : "#0000FF"
                                                    : theme === "dark"
                                                        ? "white"
                                                        : "black",
                                        }}
                                    >
                                         Exchange-02
                                    </span>
                                }
                                sx={{ minHeight: 36, padding: "6px 12px" }}
                            />
                            <Tab
                                label={
                                    <span
                                        style={{
                                            color:
                                                activeTab === 2
                                                    ? theme === "dark"
                                                        ? "#0000FF"
                                                        : "#0000FF"
                                                    : theme === "dark"
                                                        ? "white"
                                                        : "black",
                                        }}
                                    >
                                        Exchange-03
                                    </span>
                                }
                                sx={{ minHeight: 36, padding: "6px 12px" }}
                            />

                        </Tabs>
                    </Box>
                </div>

                <div className="col-span-12 lg:h-[410px] h-full">
                    <SwitchTransition>
                        <CSSTransition
                            key={activeTab}
                            timeout={300}
                            classNames="slide-up"
                        >
                            <div>
                                {activeTab === 0 && <Exchange1 DropDownData={DropDownData}/>}
                                {activeTab === 1 && <Exchange2 DropDownData={DropDownData}/>}
                                {activeTab === 2 && <Exchange3 DropDownData={DropDownData}/>}
                            </div>
                        </CSSTransition>
                    </SwitchTransition>
                </div>
            </div>


             
        </div>
    )
}
export default Exchange;