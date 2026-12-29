import { Button, Heading, Card, Box, Grid, FormLabel } from "@chakra-ui/react";

import FilterResult from "./FilterResult";
import { useState } from "react";

import { SubmitHandler, useForm } from "react-hook-form";
import DateFromSelect from "../GeneralFilters/DateFromSelect";
import DateToSelect from "../GeneralFilters/DateToSelect";
import MultiEngineerSelect from "../../GeneralComponents/MultiEngineerSelect";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { GetTimeSheetData } from "../../../services/reportService";
import IsLoading from "../../GeneralComponents/IsLoading";
import IsError from "../../GeneralComponents/IsError";
import useAuthStore from "../../../store/AuthStore";
import { format } from "date-fns";

export interface TimeSheetFormData {
  companyId: number;
  dateFrom: Date | string | undefined;
  dateTo: Date | string | undefined;
  engineersId: number[] | null;
}

const TimeSheet = () => {
  const { user } = useAuthStore();

  const queryClient = useQueryClient();
  const [mergedData, setMergedData] = useState<TimeSheetFormData>(
    {} as TimeSheetFormData
  );
  const queryKey = ["timeSheetData", { mergedData }];
  const {
    data: filterResult,
    isLoading,
    isError,
  } = useQuery<any[]>(queryKey, () => GetTimeSheetData(mergedData));
  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
  } = useForm<TimeSheetFormData>({
    defaultValues: {
      dateFrom: new Date(),
      dateTo: new Date(new Date().setDate(new Date().getDate() + 7)),
    },
  });
  const [selectedEngieers, setSelectedEngineers] = useState<number[] | null>(
    []
  );

  const onSubmit: SubmitHandler<TimeSheetFormData> = async (data) => {
    const mergedData = {
      ...data,
      engineersId: selectedEngieers.length > 0 ? selectedEngieers : null,
      companyId: user.companyId,
      dateFrom: data.dateFrom
        ? format(new Date(data.dateFrom), "yyyy-MM-dd")
        : undefined,
      dateTo: data.dateTo
        ? format(new Date(data.dateTo), "yyyy-MM-dd")
        : undefined,
    };
    setMergedData(mergedData);
    queryClient.invalidateQueries(queryKey);
    setIsSearchClicked(true);
  };

  const [isSearchClicked, setIsSearchClicked] = useState(false);

  return (
    <Card
      mr={12}
      mb={5}
      p={10}
      pr={0}
      borderRadius={8}
      boxShadow={"none"}
      minH={400}
    >
      <Heading size={"md"} mb={4} ml={4}>
        Time Sheet Report
      </Heading>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid
          templateColumns={[
            "repeat(1, 1fr)",
            "repeat(1, 1fr)",
            "repeat(3, 1fr)",
          ]}
          gridColumnGap={6}
          gridRowGap={6}
          px={5}
          position={"relative"}
          mb={20}
        >
          <DateFromSelect
            errors={errors}
            control={control}
            label="Travel / Work Start"
          />
          <DateToSelect
            errors={errors}
            control={control}
            label="Travel / Work End"
          />
          <Box>
            <FormLabel color={"grey"}>Engineers</FormLabel>
            <MultiEngineerSelect
              onSelectedEngineers={(engineersId: number[] | undefined) =>
                setSelectedEngineers(engineersId || null)
              }
            />
          </Box>
          <Button
            position={"absolute"}
            right={5}
            bottom={-20}
            type="submit"
            variant="solid"
            size="md"
          >
            Search
          </Button>
        </Grid>
      </form>

      {isSearchClicked && isLoading ? (
        <IsLoading />
      ) : isSearchClicked && isError ? (
        <IsError />
      ) : (
        isSearchClicked &&
        filterResult && (
          <Box mt={5}>
            <FilterResult filterResult={filterResult} />
          </Box>
        )
      )}
    </Card>
  );
};

export default TimeSheet;
