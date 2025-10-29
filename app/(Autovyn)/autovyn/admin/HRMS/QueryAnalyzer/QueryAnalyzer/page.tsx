"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import ATextArea from "@/components/atoms/textArea";
import DataTable from "./_datatable";
import CodeMirror from "@uiw/react-codemirror";
import { sql } from "@codemirror/lang-sql";
import { autocompletion, completeFromList } from "@codemirror/autocomplete";
import { EditorView } from "@codemirror/view";

const SqlWindow = () => {
  const user = useCurrentUser();
  const tabCount = 5;

  // Maintain state for 5 tabs
  const [activeTab, setActiveTab] = useState(0);
  const [queries, setQueries] = useState(Array(tabCount).fill(""));
  const [columns, setColumns] = useState<string[][]>(Array(tabCount).fill([]));
  const [rows, setRows] = useState<any[][][]>(Array(tabCount).fill([]));
  const [errors, setErrors] = useState<string[]>(Array(tabCount).fill(""));
  const [successMessages, setSuccessMessages] = useState<string[]>(
    Array(tabCount).fill("")
  );
  const [tableSuggestions, setTableSuggestions] = useState<string[]>([]);
  const [columnSuggestions, setColumnSuggestions] = useState<{
    [key: string]: string[];
  }>({});
  const [loading, setLoading] = useState(false);
  const [editorViews, setEditorViews] = useState<(any | null)[]>(
    Array(tabCount).fill(null)
  );

  const combinedCompletions = [
    ...tableSuggestions.map((name) => ({ label: name, type: "variable" })),
    ...Object.entries(columnSuggestions).flatMap(([table, cols]) =>
      cols.map((col) => ({
        label: col,
        type: "property",
        info: `Column of ${table}`,
      }))
    ),
  ];
  const runQuery = async () => {
    setLoading(true);
    const newErrors = [...errors];
    newErrors[activeTab] = "";
    setErrors(newErrors);

    const view = editorViews[activeTab];
    let selectedQuery = "";

    if (view) {
      const state = view.state;
      const selection = state
        .sliceDoc(state.selection.main.from, state.selection.main.to)
        .trim();
      selectedQuery = selection || queries[activeTab]; // fallback to full query
    } else {
      selectedQuery = queries[activeTab]; // fallback
    }

    console.log(user?.code, "user?.codeuser?.code");
    console.log(user?.name, "user?.maneee?.code");
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/SQLwindow`,
        {
          query: selectedQuery,
          name: user?.name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );

      const newColumns = [...columns];
      const newRows = [...rows];
      newColumns[activeTab] = res.data.columns;
      newRows[activeTab] = res.data.rows;
      setColumns(newColumns);
      setRows(newRows);
      // ✅ Set success message if present
      const newSuccessMessages = [...successMessages];
      newSuccessMessages[activeTab] = res.data.message || "";
      setSuccessMessages(newSuccessMessages);
    } catch (err: any) {
      const newErrors = [...errors];
      newErrors[activeTab] = err.response?.data?.message || "Query failed";
      setErrors(newErrors);

      const newSuccessMessages = [...successMessages];
      newSuccessMessages[activeTab] = ""; // Clear any previous success message
      setSuccessMessages(newSuccessMessages);

      const newColumns = [...columns];
      const newRows = [...rows];
      newColumns[activeTab] = [];
      newRows[activeTab] = [];
      setColumns(newColumns);
      setRows(newRows);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchTableNames = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_URL}/employee/getTableNames`,
          {
            headers: { compcode: user?.Comp_Code },
          }
        );
        setTableSuggestions(res.data); // Example: ['employee', 'order', 'invoice']
      } catch (err) {
        console.error("Error fetching table names:", err);
      }
    };

    if (user?.Comp_Code) fetchTableNames();
  }, [user?.Comp_Code]);

  const handleQueryChange = async (index: number, value: string) => {
    const updatedQueries = [...queries];
    updatedQueries[index] = value;
    setQueries(updatedQueries);

    // Simple logic to detect table names (basic example: match "from table" or "join table")
    const regex = /\b(from|join)\s+([a-zA-Z0-9_]+)/gi;
    let match;
    const foundTables: string[] = [];

    while ((match = regex.exec(value)) !== null) {
      const table = match[2];
      if (!foundTables.includes(table)) {
        foundTables.push(table);
      }
    }

    // Fetch columns for new tables only
    for (const table of foundTables) {
      if (!columnSuggestions[table]) {
        try {
          const res = await axios.post(
            `${process.env.NEXT_PUBLIC_URL}/employee/getTableColumns`,
            { tableName: table },
            {
              headers: {
                compcode: user?.Comp_Code,
              },
            }
          );
          setColumnSuggestions((prev) => ({
            ...prev,
            [table]: res.data,
          }));
        } catch (err) {
          console.error(`Error fetching columns for ${table}`, err);
        }
      }
    }
  };

  const getFormattedData = () => {
    const cols = columns[activeTab];
    const data = rows[activeTab];

    if (!cols.length || !data.length) return [];

    return data.map((row) =>
      cols.reduce((obj, col, idx) => {
        obj[col] = row[idx];
        return obj;
      }, {} as Record<string, any>)
    );
  };

  const getFormattedColumns = () => {
    return columns[activeTab]?.map((col) => ({
      Header: col, // Column title
      accessor: col, // Field name in data
    }));
  };

  return (
    <main className="w-full p-4">
      {/* Tab selector */}
      <div className="col-span-12 bg-white dark:bg-dark">
        <div className="flex gap-2 mb-4 py-1 px-1">
          {[...Array(tabCount)].map((_, idx) => (
            <Button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`px-4 py-1 rounded ${
                activeTab === idx
                  ? "bg-save dark:bg-b300 text-white"
                  : "bg-b300 dark:bg-b300 text-black dark:text-white"
              }`}
            >
              Query {idx + 1}
            </Button>
          ))}
        </div>
      </div>

      {/* Header and Run Button */}
      <div className="flex justify-between items-center bg-white dark:bg-dark px-6 py-2 mb-2 rounded">
        <h2 className="text-xl font-semibold">
          🧠 SQL QUERY WINDOW {activeTab + 1}
        </h2>
        <Button
          onClick={runQuery}
          disabled={loading}
          variant={"update"}
          className="text-sm px-6"
        >
          {loading ? "RUNNING..." : "RUN QUERY"}
        </Button>
      </div>

      {/* Query TextArea */}
      <div className="mb-2">
        <CodeMirror
          value={queries[activeTab]}
          height="300px"
          extensions={[
            sql(),
            EditorView.theme({
              "&": {
                fontSize: "22px", // 👈 Change to any size
                lineHeight: "1.6",
              },
            }),
            autocompletion({
              override: [completeFromList(combinedCompletions)],
            }),
          ]}
          onChange={(value) => handleQueryChange(activeTab, value)}
          onCreateEditor={(view) => {
            const newViews = [...editorViews];
            newViews[activeTab] = view;
            setEditorViews(newViews);
          }}
          placeholder="Write your SQL query here..."
          theme="light"
        />
      </div>

      {/* Error */}

      {errors[activeTab] && (
        <div className="text-exit mb-2">{errors[activeTab]}</div>
      )}

      {/* Success */}
      {successMessages[activeTab] && (
        <div className="text-save dark:text-green-400 mb-2">
          {successMessages[activeTab]}
        </div>
      )}
      <div className="flex justify-between items-center bg-white dark:bg-dark px-6 py-2 mb-2 rounded">
        No. of Rows: {rows[activeTab].length}
      </div>
      {/* Results */}
      {columns[activeTab]?.length > 0 && (
        <div className="md:col-span-12">
          <DataTable
            status={true}
            columns={getFormattedColumns()}
            check={false}
            selectValue=""
            data={getFormattedData()}
            setsellectedrowdata={() => {}}
            height="500px"
            onRowDoubleClick={() => {}}
            filterPosition="FilterData"
            numericFilterColumns={[]}
          />
        </div>
      )}
    </main>
  );
};

export default SqlWindow;
