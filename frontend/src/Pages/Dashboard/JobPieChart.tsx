import React, { useEffect, useRef } from "react";
import * as am5 from "@amcharts/amcharts5";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";
import * as am5percent from "@amcharts/amcharts5/percent";
import { Box } from "@chakra-ui/react";

interface JobsCount {
  PENDING?: number;
  CLOSED?: number;
  OPEN?: number;
  RESOLVED?: number;
  CANCELLED?: number;
  ASSIGNED?: number;
  [key: string]: number | undefined; // Allows access by string index
}

interface Props {
  jobsCount: JobsCount;
}

const JobPieChart = ({ jobsCount }: Props) => {
  const chartRef = useRef<HTMLDivElement>(null);

  // Create a default jobsCount object with 0 values
  const defaultJobsCount: JobsCount = {
    PENDING: 0,
    CLOSED: 0,
    OPEN: 0,
    RESOLVED: 0,
    CANCELLED: 0,
    ASSIGNED: 0,
  };

  // Merge the default object with the provided jobsCount
  const mergedJobsCount = { ...defaultJobsCount, ...jobsCount };

  // Calculate total number of jobs
  const totalJobs = Object.values(mergedJobsCount).reduce(
    (acc, count) => acc + (count || 0),
    0
  );

  // Calculate job percentages
  const calculateJobPercentage = (status: keyof JobsCount) => {
    if (totalJobs === 0) return "0.00";
    return ((mergedJobsCount[status]! / totalJobs) * 100).toFixed(2);
  };

  useEffect(() => {
    if (!jobsCount || totalJobs === 0) return;

    const root = am5.Root.new(chartRef.current);
    root._logo.dispose();

    root.setThemes([am5themes_Animated.new(root)]);

    const chart = root.container.children.push(
      am5percent.PieChart.new(root, {
        endAngle: 270,
        layout: root.verticalLayout,
        innerRadius: am5.percent(60),
      })
    );

    const series = chart.series.push(
      am5percent.PieSeries.new(root, {
        valueField: "value",
        categoryField: "category",
        endAngle: 270,
      })
    );

    series.set(
      "colors",
      am5.ColorSet.new(root, {
        colors: [
          am5.color("#292A2B"),
          am5.color("#BAEDBD"),
          am5.color("#B1E3FF"),
          am5.color("#E2E2E2"),
          am5.color("#A8C5DA"),
          am5.color("#66CDD3"),
        ],
      })
    );

    const chartData = [
      {
        category: "Cancelled",
        value: parseFloat(calculateJobPercentage("CANCELLED")),
      },
      {
        category: "Closed",
        value: parseFloat(calculateJobPercentage("CLOSED")),
      },
      {
        category: "Pending",
        value: parseFloat(calculateJobPercentage("PENDING")),
      },
      {
        category: "Open",
        value: parseFloat(calculateJobPercentage("OPEN")),
      },
      {
        category: "Assigned",
        value: parseFloat(calculateJobPercentage("ASSIGNED")),
      },
      {
        category: "Resolved",
        value: parseFloat(calculateJobPercentage("RESOLVED")),
      },
    ];

    series.data.setAll(chartData);

    return () => {
      root.dispose();
    };
  }, [jobsCount, totalJobs]);

  return (
    <Box
      ref={chartRef}
      w="100%"
      h={{
        base: "100px",
        md: "300px",
        lg: "300px",
        xl: "220px",
        "2xl": "250px",
      }}
    />
  );
};

export default JobPieChart;
