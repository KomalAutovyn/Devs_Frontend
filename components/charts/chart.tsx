import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const options = {
  chart: {
    backgroundColor: null, // Set to null to use CSS for background color
  },
  title: {
    text: "",
    style: {
      color: null, // Set to null to use CSS for text color
    },
  },
  xAxis: {
    labels: {
      style: {
        color: null, // Set to null to use CSS for text color
      },
    },
    title: {
      style: {
        color: null, // Set to null to use CSS for text color
      },
    },
  },
  yAxis: {
    labels: {
      style: {
        color: null, // Set to null to use CSS for text color
      },
    },
    title: {
      style: {
        color: null, // Set to null to use CSS for text color
      },
    },
  },
  series: [
    {
      name: "Line  1",
      type: "line",
      data: [1, 2, 3, 4, 5, 6, 7],
    },
    {
      name: "Line  2",
      type: "line",
      data: [2, 3, 4, 5, 6, 7, 8], // Example data for the second line
    },
    {
      name: "Line  3",
      type: "line",
      data: [3, 4, 5, 6, 7, 8, 9], // Example data for the third line
    },
    // You can add more series (lines) as needed
  ],
};

const MyChart = () => {
  return <HighchartsReact highcharts={Highcharts} options={options} />;
};

export default MyChart;
