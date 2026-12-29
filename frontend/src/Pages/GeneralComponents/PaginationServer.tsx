import { ChevronLeftIcon, ChevronRightIcon } from "@chakra-ui/icons";
import { Flex, IconButton, Text, Select } from "@chakra-ui/react";
import { IPagedData } from "../../interfaces/IResponse";
import { IJob } from "../../interfaces/IJob";

interface Props<TEntity> {
  data: IPagedData<TEntity>;
  size: number;
  setPage: (page: number) => void;
  setSize: (size: number) => void;
}

function PaginationServer({ data, size, setPage, setSize }: Props<IJob>) {
  if (!data) {
    return <></>;
  }

  return (
    <Flex justifyContent="start" m={4} alignItems="start">
      <Flex alignItems="center" mx={2}>
        <Text
          textColor={"gray"}
          flexShrink="0"
          fontSize={"md"}
          fontWeight="light"
          mr={4}
        >
          Rows per page:{" "}
        </Text>
        <Select
          borderColor={"transparent"}
          w={32}
          value={size}
          onChange={(e) => {
            setSize(Number(e.target.value));
          }}
          color="gray"
        >
          {[10, 20, 30, 40, 50].map((pageSize) => (
            <option key={pageSize} value={pageSize}>
              {`Show ${pageSize}`}
            </option>
          ))}
        </Select>
        <Text textColor={"gray"} flexShrink="0" fontSize={"sm"} mr={4}>
          {/* Page{" "} */}
          <Text fontWeight="bold" as="span">
            {data.count > size ? data.page : "1"}
          </Text>{" "}
          of{" "}
          <Text fontWeight="bold" as="span">
            {Math.ceil(data.count / data.size) || 1}
          </Text>
        </Text>
      </Flex>

      <Flex gap={2}>
        {/* <Tooltip label="First Page"> */}
        {/* <IconButton
          onClick={() => setPage(1)}
          isDisabled={!data.prevPage}
          icon={<ArrowLeftIcon />}
          // mr={4}
          aria-label={""}
          variant={"outline"}
          size={"sm"}
          title="First"
        /> */}
        {/* </Tooltip> */}
        {/* <Tooltip label="Previous Page"> */}
        <IconButton
          onClick={data.prevPage ? () => setPage(data.page - 1) : undefined}
          isDisabled={data.count > size ? !data.prevPage : true}
          icon={<ChevronLeftIcon h={4} w={4} />}
          aria-label={""}
          variant={"outline"}
          size={"sm"}
          title="Prev"
        />
        {/* </Tooltip> */}
      </Flex>

      <Flex gap={2}>
        {/* <Tooltip label="Next Page"> */}
        <IconButton
          mx={2}
          onClick={data.nextPage ? () => setPage(data.page + 1) : undefined}
          isDisabled={data.count > size ? !data.nextPage : true}
          icon={<ChevronRightIcon h={4} w={4} />}
          aria-label={""}
          variant={"outline"}
          size={"sm"}
          title="Next"
        />
        {/* </Tooltip> */}
        {/* <Tooltip label="Last Page"> */}
        {/* <IconButton
          onClick={
            data.nextPage
              ? () =>
                  setPage(
                    Math.ceil(
                      Number(data.count) / Number(data.listItems.length)
                    )
                  )
              : undefined
          }
          isDisabled={!data.nextPage}
          icon={<ArrowRightIcon h={3} w={3} />}
          // ml={4}
          aria-label={""}
          variant={"outline"}
          size={"sm"}
          title="Last"
        /> */}
        {/* </Tooltip> */}
      </Flex>
    </Flex>
  );
}

export default PaginationServer;
