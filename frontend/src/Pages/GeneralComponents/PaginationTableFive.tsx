import { ChevronLeftIcon, ChevronRightIcon } from "@chakra-ui/icons";
import {
  Flex,
  IconButton,
  Select,
  Tooltip,
  Text,
  HStack,
} from "@chakra-ui/react";

interface PaginationTableFiveProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const PaginationTableFive = ({
  page,
  totalPages,
  onPageChange,
}: PaginationTableFiveProps) => {
  return (
    <Flex
      w={"full"}
      justifyContent="space-between"
      m={4}
      alignItems="center"
      whiteSpace={"nowrap"}
    >
      <HStack color={"Neutral.500"} spacing={2}>
        <HStack spacing={2} alignItems="center">
          <Text>Rows per page:</Text>

          <Select variant={"unstyled"} value={5} isDisabled width="auto">
            <option value={5}>Show 5</option>
          </Select>

          <Text fontWeight="bold" as="span">
            {page} of
          </Text>

          <Text fontWeight="bold" as="span">
            {Math.max(totalPages, 1)}
          </Text>
        </HStack>

        <Tooltip label="Previous Page">
          <IconButton
            onClick={() => onPageChange(page - 1)}
            isDisabled={page <= 1}
            icon={<ChevronLeftIcon fontSize={"xl"} />}
            ml={4}
            size={"sm"}
            aria-label="Previous Page"
            variant={"outline"}
          />
        </Tooltip>

        {page < totalPages && (
          <Tooltip label="Next Page">
            <IconButton
              onClick={() => onPageChange(page + 1)}
              icon={<ChevronRightIcon fontSize={"xl"} />}
              ml={4}
              size={"sm"}
              aria-label="Next Page"
              variant={"outline"}
            />
          </Tooltip>
        )}
      </HStack>
    </Flex>
  );
};

export default PaginationTableFive;
