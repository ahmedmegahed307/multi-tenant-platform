import { useState } from "react";
import {
  Flex,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  TableContainer,
} from "@chakra-ui/react";
import RemindersTable from "./RemindersTable";
import VisitsTable from "./VisitsTable";
import { IContract } from "../../../../../interfaces/IContract";

interface Props {
  contract: IContract;
}
const TablesMain = ({ contract }: Props) => {
  const [activeTab, setActiveTab] = useState("VISITS");

  return (
    <>
      <Flex
        h={"full"}
        direction={"column"}
        alignItems="center"
        mx="auto"
        px="4"
        w={"full"}
      >
        <Tabs h={"full"} w={"full"} variant="enclosed-colored">
          <TabList>
            <Tab
              color={activeTab === "VISITS" ? "#1396ab" : "gray.500"}
              onClick={() => setActiveTab("VISITS")}
              fontWeight={activeTab === "VISITS" ? "bold" : "normal"}
            >
              Visits
            </Tab>
            <Tab
              color={activeTab === "REMINDERS" ? "#1396ab" : "gray.500"}
              onClick={() => setActiveTab("REMINDERS")}
              fontWeight={activeTab === "REMINDERS" ? "bold" : "normal"}
            >
              Reminders
            </Tab>
          </TabList>

          <TabPanels pt={5} h={"full"}>
            <TabPanel h={"full"}>
              <TableContainer>
                <VisitsTable
                  visits={
                    contract?.visits.filter((a) => a.isActive) ?? []
                    // contract?.visits?.filter(
                    //   (v) => v.isGenerated == false || v.isGenerated == null
                    // ) || []
                  }
                />
              </TableContainer>
            </TabPanel>

            <TabPanel>
              <TableContainer>
                <RemindersTable
                  reminders={
                    contract?.reminders?.filter((a) => a.isActive == true) || []
                  }
                />
              </TableContainer>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Flex>
    </>
  );
};

export default TablesMain;
