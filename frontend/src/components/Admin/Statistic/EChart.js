import React, {memo} from "react";
import ReactApexChart from "react-apexcharts";
function EChart({data}) {

    const dateList = data && data.map(item => item.date);
    const valueList = data && data.map(item => item.num_seats_sold)

    const eChart = {
        series: [
          {
            name: "Số vé",
            data: (valueList && valueList.reverse()) || [],
            color: "#eaaf19",
          },
        ],
      
        options: {
          chart: {
            type: "bar",
            width: "100%",
            height: "auto",
      
            toolbar: {
              show: false,
            },
          },
          plotOptions: {
            bar: {
              horizontal: false,
              columnWidth: "55%",
              borderRadius: 5,
            },
          },
          dataLabels: {
            enabled: false,
          },
          stroke: {
            show: true,
            width: 1,
            colors: ["transparent"],
          },
          grid: {
            show: true,
            borderColor: "#ccc",
            strokeDashArray: 2,
          },
          xaxis: {
            categories: (dateList && dateList.reverse()) || [],
            labels: {
              show: true,
              align: "right",
              minWidth: 0,
              maxWidth: 160,
              style: {
                colors: [
                  "#fff",
                  "#fff",
                  "#fff",
                  "#fff",
                  "#fff",
                  "#fff",
                  "#fff",
                 
                ],
              },
            },
          },
          yaxis: {
            labels: {
              show: true,
              align: "right",
              minWidth: 0,
              maxWidth: 160,
              style: {
                colors: [
                  "#fff",
                  "#fff",
                  "#fff",
                  "#fff",
                  "#fff",
                  "#fff",
                  "#fff",
                  "#fff",
                  "#fff",
                  "#fff",
                ],
              },
            },
          },
      
          tooltip: {
            y: {
              formatter: function (val) {
                return val + " vé";
              },
            },
          },
        },
      };



    return (
        <div className="echart">
            <ReactApexChart
                className="bar-chart"
                options={eChart.options}
                series={eChart.series}
                type="bar"
                height={450}
                
            />
            <div className="title-chart">Thống kê số vé bán ra</div>
        </div>
    )
}
export default memo(EChart);