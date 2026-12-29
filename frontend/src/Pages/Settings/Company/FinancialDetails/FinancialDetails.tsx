import {
  Flex,
  VStack,
  Button,
  HStack,
  Divider,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
  Select,
  Tag,
  TagLabel,
  Wrap,
  Text,
  Switch,
  FormHelperText,
  Grid,
  GridItem,
} from "@chakra-ui/react";
import { ICompany } from "../../../../interfaces/ICompany";
import useCompanyMutation from "../../../../hooks/Settings/Company/useCompanyMutation";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { workdayOptions } from "../../../../statics/StaticData";
interface props {
  company: ICompany;
}

const schema = z.object({
  vatNumber: z.string().optional(),
  taxable: z.boolean().optional(),
  currency: z.string().optional(),
  paymentTerm: z.string().optional(),
  //normal hours
  normalHours: z.string().optional(),
  normalStartHour: z.string().optional(),
  normalEndHour: z.string().optional(),
  normalHourlyRate: z.string().optional(),

  // overtime x2
  overtimeHours: z.string().optional(),
  overtimeStartHour: z.string().optional(),
  overtimeEndHour: z.string().optional(),
  overtimeHourlyRate: z.string().optional(),
});

export type FormUpdateValidation = z.infer<typeof schema>;

const FinancialDetails = ({ company }: props) => {
  //const editModal = useDisclosure();

  // Extract normal working days and hours
  const normalHoursMatch = company?.normalWorkingHours?.match(
    /(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})\s*\((.*?)\)/
  );
  const startHourNormal = normalHoursMatch?.[1] || "";
  const endHourNormal = normalHoursMatch?.[2] || "";

  // Extract overtime working days and hours x2
  const overtimeHoursMatch = company?.overTimeWorkingHours?.match(
    /(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})\s*\((.*?)\)/
  );
  const startHourOvertime = overtimeHoursMatch?.[1] || "";
  const endHourOvertime = overtimeHoursMatch?.[2] || "";

  const updateCompanyMutation = useCompanyMutation(() => {
    company?.id ?? "";
  }, true);
  const handleUpdateForm = async (data: FormUpdateValidation) => {
    try {
      const updatedCompany: ICompany = {
        ...company,

        vatNumber: data.vatNumber,
        paymentTerm: data.paymentTerm,
        currency: data.currency,
        taxable: data.taxable,
        normalWorkingHours: data.normalHours,
        normalHourlyRate: parseInt(data.normalHourlyRate),
        overTimeWorkingHours: data.overtimeHours,
        overtimeHourlyRate: parseInt(data.overtimeHourlyRate),
      };
      await updateCompanyMutation.mutateAsync(updatedCompany);
      //editModal.onClose();
    } catch (error) {
      console.error("Error updating user:", error);
    }
    //editModal.onClose();
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<FormUpdateValidation>({
    resolver: zodResolver(schema),
    defaultValues: {
      vatNumber: company?.vatNumber || "",
      taxable: company?.taxable || false,
      currency: company?.currency || "",
      paymentTerm: company?.paymentTerm || "",
      normalHours: company?.normalWorkingHours || "",
      normalStartHour: startHourNormal,
      normalEndHour: endHourNormal,
      normalHourlyRate: company?.normalHourlyRate?.toString() || "",
      //overtime x2
      overtimeHours: company?.overTimeWorkingHours || "",
      overtimeStartHour: startHourOvertime,
      overtimeEndHour: endHourOvertime,
      overtimeHourlyRate: company?.overtimeHourlyRate?.toString() || "",
    },
  });

  const [normalDaysSelected, setNormalDaysSelected] = useState<string[]>([]);
  const [overtimeDaysSelected, setOvertimeDaysSelected] = useState<string[]>(
    []
  );

  useEffect(() => {
    //normal
    const normalHoursMatch = company?.normalWorkingHours?.match(
      /(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})\s*\((.*?)\)/
    );
    const normalDaysSelectedInitial = normalHoursMatch?.[3]?.split(", ") || [];
    setNormalDaysSelected(normalDaysSelectedInitial);
    //overtime 2x
    const overtimeHoursMatch = company?.overTimeWorkingHours?.match(
      /(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})\s*\((.*?)\)/
    );
    const overtimeDaysSelectedInitial =
      overtimeHoursMatch?.[3]?.split(", ") || [];
    setOvertimeDaysSelected(overtimeDaysSelectedInitial);
  }, [company?.normalWorkingHours, company?.overTimeWorkingHours]);

  const handleFormSubmit = (data: FormUpdateValidation) => {
    const {
      normalStartHour,
      normalEndHour,
      overtimeStartHour,
      overtimeEndHour,
    } = data;

    const normalDays = normalDaysSelected.join(", ");
    const overtimeDays = overtimeDaysSelected.join(", ");
    const newData = {
      ...data,
      normalHours: `${normalStartHour} - ${normalEndHour} (${normalDays})`,
      overtimeHours: `${overtimeStartHour} - ${overtimeEndHour} (${overtimeDays})`,
    };

    handleUpdateForm(newData);
  };

  const handleNormalDaysSelect = (option: string) => {
    if (!normalDaysSelected.includes(option)) {
      setNormalDaysSelected([...normalDaysSelected, option]);
    }
  };

  const handleNormalDaysDeselect = (option: string) => {
    const updatedOptions = normalDaysSelected.filter(
      (value) => value !== option
    );
    setNormalDaysSelected(updatedOptions);
  };

  const handleOvertimeDaysSelect = (option: string) => {
    if (!overtimeDaysSelected.includes(option)) {
      setOvertimeDaysSelected([...overtimeDaysSelected, option]);
    }
  };

  const handleOvertimeDaysDeselect = (option: string) => {
    const updatedOptions = overtimeDaysSelected.filter(
      (value) => value !== option
    );
    setOvertimeDaysSelected(updatedOptions);
  };

  return (
    <>
      <Flex direction="column">
        <form
          style={{ marginRight: "50px" }}
          onSubmit={handleSubmit(handleFormSubmit)}
        >
          <FormControl
            mb={5}
            w={{
              base: "sm",
              lg: "lg",
            }}
          >
            <FormLabel>VAT NUMBER</FormLabel>
            <Input
              {...register("vatNumber")}
              className="FormControl"
              placeholder=""
              h={"48px"}
              type="number"
            />
          </FormControl>

          <FormControl
            mb={5}
            w={{
              base: "sm",
              lg: "lg",
            }}
          >
            <FormLabel>Payment Term</FormLabel>
            <Select
              {...register("paymentTerm")}
              className="FormControl"
              h={"48px"}
            >
              <option value="">Select Payment Term</option>
              <option value="Net 7">Net 7</option>
              <option value="Net 8">Net 8</option>
              <option value="Net 9">Net 9</option>
            </Select>
          </FormControl>

          <FormControl
            mb={5}
            w={{
              base: "sm",
              lg: "lg",
            }}
          >
            <FormLabel>Currency Code</FormLabel>
            <Select
              {...register("currency")}
              className="FormControl"
              h={"48px"}
            >
              <option value="">Select Currency</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GDB">GDB</option>
            </Select>
          </FormControl>

          <FormControl mb={5}>
            <FormLabel>
              <Switch
                {...register("taxable")}
                size="lg"
                colorScheme="Primary"
                mr={2}
                ml={1}
              />
              Taxable
            </FormLabel>
            <FormHelperText>Add some guide here</FormHelperText>
          </FormControl>

          <Divider />

          <Grid
            templateColumns={{
              base: "repeat(1, 1fr)",
              "2xl": "repeat(3, 1fr)",
            }}
            gap={5}
            my={5}
          >
            <GridItem>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
              >
                <FormLabel>Normal Hourly Rates</FormLabel>
                <Input
                  {...register("normalHourlyRate")}
                  className="FormControl"
                  placeholder="0.00"
                  h={"48px"}
                  type="number"
                />
              </FormControl>
            </GridItem>

            <GridItem>
              <VStack
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                alignItems={"start"}
              >
                <FormLabel fontWeight={"bold"} color={"#294C58"}>
                  Normal working hours
                </FormLabel>
                <FormControl>
                  <Wrap spacing={2}>
                    {workdayOptions.map((option) => (
                      <Tag
                        border={"1px solid #E2E2E2"}
                        key={option}
                        width={"85px"}
                        borderRadius={"10px"}
                        h={"38px"}
                        bg={
                          normalDaysSelected.includes(option)
                            ? "#E5F7F8"
                            : "transparent"
                        }
                        color={
                          normalDaysSelected.includes(option)
                            ? "#00ABB6"
                            : "#E2E2E2"
                        }
                        borderColor={
                          normalDaysSelected.includes(option)
                            ? "#00ABB6"
                            : "#E2E2E2"
                        }
                        cursor="pointer"
                        onClick={() =>
                          normalDaysSelected.includes(option)
                            ? handleNormalDaysDeselect(option)
                            : handleNormalDaysSelect(option)
                        }
                        justifyContent={"center"}
                        alignItems={"center"}
                      >
                        <TagLabel
                          color={
                            normalDaysSelected.includes(option)
                              ? "#00ABB6"
                              : "#B0B0B0"
                          }
                        >
                          {option}
                        </TagLabel>
                      </Tag>
                    ))}
                  </Wrap>
                </FormControl>
              </VStack>
            </GridItem>

            <GridItem>
              <HStack mt={2}>
                <FormControl isInvalid={!!errors.normalStartHour}>
                  <Input
                    {...register("normalStartHour")}
                    type="time"
                    h={"48px"}
                  />
                  {errors.normalStartHour && (
                    <FormErrorMessage color="red">
                      {errors.normalStartHour.message}
                    </FormErrorMessage>
                  )}
                </FormControl>

                <Text>To</Text>

                <FormControl isInvalid={!!errors.normalEndHour}>
                  <Input
                    {...register("normalEndHour")}
                    type="time"
                    h={"48px"}
                  />
                  {errors.normalEndHour && (
                    <FormErrorMessage color="red">
                      {errors.normalEndHour.message}
                    </FormErrorMessage>
                  )}
                </FormControl>
              </HStack>
            </GridItem>
          </Grid>

          <Divider mb={5} />

          <Grid
            templateColumns={{
              base: "repeat(1, 1fr)",
              "2xl": "repeat(3, 1fr)",
            }}
            gap={5}
            my={5}
          >
            <GridItem>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
              >
                <FormLabel>Overtime Hourly Rates</FormLabel>
                <Input
                  {...register("overtimeHourlyRate")}
                  className="FormControl"
                  placeholder="0.00"
                  h={"48px"}
                  type="number"
                />
              </FormControl>
            </GridItem>

            <GridItem>
              <VStack
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                alignItems={"start"}
              >
                <FormLabel fontWeight={"bold"} color={"#294C58"}>
                  Ovetime Working Hours
                </FormLabel>
                <FormControl
                  mb={5}
                  w={{
                    base: "sm",
                    lg: "lg",
                  }}
                >
                  <Wrap spacing={2}>
                    {workdayOptions.map((option) => (
                      <Tag
                        key={option}
                        border={"1px solid #E2E2E2"}
                        borderRadius={"10px"}
                        width={"85px"}
                        h={"38px"}
                        bg={
                          overtimeDaysSelected.includes(option)
                            ? "#E5F7F8"
                            : "transparent"
                        }
                        color={
                          overtimeDaysSelected.includes(option)
                            ? "#00ABB6"
                            : "#E2E2E2"
                        }
                        borderColor={
                          overtimeDaysSelected.includes(option)
                            ? "#00ABB6"
                            : "#E2E2E2"
                        }
                        cursor="pointer"
                        onClick={() =>
                          overtimeDaysSelected.includes(option)
                            ? handleOvertimeDaysDeselect(option)
                            : handleOvertimeDaysSelect(option)
                        }
                        textAlign={"center"}
                        justifyContent={"center"}
                        alignItems={"center"}
                      >
                        <TagLabel
                          color={
                            overtimeDaysSelected.includes(option)
                              ? "#00ABB6"
                              : "#B0B0B0"
                          }
                        >
                          {option}
                        </TagLabel>
                      </Tag>
                    ))}
                  </Wrap>
                </FormControl>
              </VStack>
            </GridItem>

            <GridItem>
              <HStack mt={2}>
                <FormControl>
                  <Input
                    {...register("overtimeStartHour")}
                    type="time"
                    h={"48px"}
                  />
                </FormControl>
                <Text>To</Text>
                <FormControl>
                  <Input
                    {...register("overtimeEndHour")}
                    type="time"
                    h={"48px"}
                  />
                </FormControl>
              </HStack>
            </GridItem>
          </Grid>

          <Divider />

          <Button type="submit" size={"md"} my={10}>
            Save Changes
          </Button>
        </form>
      </Flex>

      {/* Update */}
      {/* <Drawer
        onClose={editModal.onClose}
        isOpen={editModal.isOpen}
        size={{
          base: "sm",
          lg: "lg",
        }}
      >
        <UpdateFinancial
          onSubmit={handleUpdateForm}
          initialOriginal={company}
        />
      </Drawer> */}
    </>
  );
};

export default FinancialDetails;
