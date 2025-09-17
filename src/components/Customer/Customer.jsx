import React from "react";
import Chart from "react-apexcharts";
import './Customer.css'

const Customer = () => {
  const data = {
    series: [
      {
        name: "Review",
        data: [
          { x: new Date("2018-09-19T00:00:00.000Z"), y: 10 },
          { x: new Date("2018-09-19T01:00:00.000Z"), y: 20 },
          { x: new Date("2018-09-19T02:00:00.000Z"), y: 2 },
          { x: new Date("2018-09-19T03:00:00.000Z"), y: 55 },
          { x: new Date("2018-09-19T04:00:00.000Z"), y: 34 },
          { x: new Date("2018-09-19T05:00:00.000Z"), y: 23 },
          { x: new Date("2018-09-19T06:00:00.000Z"), y: 89 },
        ],
      },
    ],
    options: {
      chart: {
        type: "area",
        height: "auto",
      },
      dropShadow: {
        enabled: false,
        top: 0,
        left: 0,
        blur: 3,
        color: "#000",
        opacity: 0.35,
      },
      fill: {
        colors: ["#fff"],
        type: "gradient",
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: "smooth",
        colors: ["#fff"], // white line
      },
      tooltip: {
        x: {
          format: "dd/MM/yy HH:mm",
        },
      },
      grid: {
        show: true,
      },
      xaxis: {
        type: "datetime", // ✅ correct spelling
      },
    },
  };

  return (
    <div className="Customer" style={{ width: "100%", height: "100%" }}>
      <Chart 
        series={data.series}
        options={data.options}
        type="area"
        height="100vh"
      />
    </div>
  );
};

export default Customer;
