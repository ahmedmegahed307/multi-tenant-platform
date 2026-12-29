import {
  ArrowDownIcon,
  ArrowUpIcon,
  EditIcon,
  DeleteIcon,
  AddIcon,
} from "@chakra-ui/icons";
import {
  Card,
  Flex,
  IconButton,
  Table,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  Spacer,
  Box,
  Button,
  useDisclosure,
  TableContainer,
  Input,
} from "@chakra-ui/react";
import {
  SortingState,
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import React, { useEffect, useState } from "react";

import { NavLink } from "react-router-dom";

import PaginationTable from "../../../../GeneralComponents/PaginationTable";
import CreateField, { CreateFieldValidation } from "./CreateField";
import { v4 as uuidv4 } from "uuid";
import { de } from "date-fns/locale";
import UpdateField, { UpdateFieldValidation } from "./UpdateField";
import { useQueries, useQueryClient } from "@tanstack/react-query";

import { IconSortArrow } from "../../../../../assets/icons/shared/IconSortArrow";
import DeleteField from "./DeleteField";
import { IMSField } from "../../../../../interfaces/IMaintenanceSheet";
import useCreateMSField from "../../../../../hooks/Settings/MaintenanceSheet/MSField/useCreateMSField";
import NoResultFound from "../../../../GeneralComponents/NoResultFound";
import useMSFieldMutation from "../../../../../hooks/Settings/MaintenanceSheet/MSField/useMSFieldMutation";
import useReorderMSField from "../../../../../hooks/Settings/MaintenanceSheet/MSField/useReorderMSField";

const columnHelper = createColumnHelper<IMSField>();

interface FieldTableProps {
  msFields: IMSField[];
  createModal: any;
  updateModal: any;
  deleteModal: any;
  msId: number;
}

const FieldList = ({
  msFields,
  updateModal,
  deleteModal,
  createModal,
  msId,
}: FieldTableProps) => {
  const [sorting, setSorting] = useState<SortingState>([
    {
      id: "order",
      desc: false,
    },
  ]);
  const [filtering, setFiltering] = useState<string>("");
  const reorderFieldMutation = useReorderMSField();
  const handleOrderChange = async (field: IMSField, newOrder: number) => {
    if (!field.id) {
      return;
    }

    if (!Number.isInteger(newOrder)) {
      return;
    }

    if (newOrder < 1) {
      return;
    }

    if (newOrder > msFields.length) {
      return;
    }

    if (field.order === newOrder) {
      return;
    }

    await reorderFieldMutation.mutateAsync({
      fieldId: field.id,
      maintenanceSheetId: msId,
      newOrder,
    });
  };
  const columns = [
    columnHelper.accessor("order", {
      header: "Order",

      cell: (info) => {
        const field = info.row.original;

        return (
          <Input
            type="number"
            min={1}
            max={msFields.length}
            defaultValue={field.order}
            width="80px"
            size="sm"
            isDisabled={reorderFieldMutation.isLoading}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.currentTarget.blur();
              }
            }}
            onBlur={(e) => {
              const newOrder = Number(e.target.value);

              if (
                !Number.isInteger(newOrder) ||
                newOrder < 1 ||
                newOrder > msFields.length
              ) {
                e.target.value = String(field.order ?? "");

                return;
              }

              handleOrderChange(field, newOrder);
            }}
          />
        );
      },
    }),

    columnHelper.accessor("name", {
      header: "Field",
      cell: (info) => info.getValue(),
    }),

    columnHelper.accessor((value) => value.msFieldType?.name ?? "-", {
      id: "type",
      header: "Type",
      cell: (info) => info.getValue(),
    }),

    columnHelper.accessor("initialValue", {
      header: "Options",
      cell: (info) => info.getValue(),
    }),

    columnHelper.accessor("description", {
      header: "Description",
      cell: (info) => info.getValue(),
    }),

    columnHelper.accessor("isRequired", {
      header: "Required",

      cell: (info) => (info.getValue() ? "Yes" : "No"),
    }),
  ];
  const table = useReactTable({
    data: msFields,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(), //3
    state: {
      sorting: sorting,
      globalFilter: filtering,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setFiltering, // *3

    debugTable: false,
  });

  //create

  const createMSFieldQuery = useCreateMSField(() => {
    createModal.onClose();
  });
  console.log("msfields:", msFields);
  const handleCreateForm = async (data: CreateFieldValidation) => {
    const maxOrder =
      msFields.length > 0
        ? Math.max(...msFields.map((field) => field.order ?? 0))
        : 0;

    const msField: IMSField = {
      name: data.name,
      isActive: true,
      description: data.description,

      initialValue:
        data?.initalValues.length !== 0 ? data.initalValues.join(",") : null,

      maintenanceSheetId: msId,

      msFieldTypeId: parseInt(data.msFieldTypeId),

      isRequired: data.isRequired ?? false,

      // Automatically last
      order: maxOrder + 1,
    };

    await createMSFieldQuery.mutateAsync(msField);
  };

  //update
  const [updateField, setUpdateField] = useState<IMSField>();
  const updateFieldQuery = useMSFieldMutation(() => {
    updateModal.onClose();
  }, true);

  const handleUpdateForm = async (data: UpdateFieldValidation) => {
    const msField: IMSField = {
      id: updateField?.id ?? 0,
      name: data.name,
      isActive: true,
      description: data.description,
      initialValue:
        data?.initialValue.length !== 0 && data?.msFieldTypeId == "4"
          ? data?.initialValue?.join(",")
          : null,
      maintenanceSheetId: msId,
      msFieldTypeId:
        data?.msFieldTypeId !== "0"
          ? parseInt(data?.msFieldTypeId)
          : updateField?.msFieldTypeId,
      isRequired: data?.isRequired ?? false,
    };
    updateFieldQuery.mutateAsync(msField);
  };

  //delete
  const [deleteFieldId, setDeleteFieldId] = useState("");
  const deleteFieldQuery = useMSFieldMutation(() => {
    deleteModal.onClose();
  }, false);
  const handleDeleteField = () => {
    deleteFieldQuery.mutateAsync(parseInt(deleteFieldId));
  };

  return (
    <>
      <Flex w={"full"} direction={"row"}>
        <Spacer />
        <Button
          leftIcon={<AddIcon />}
          my={4}
          variant="outline"
          size="md"
          onClick={() => {
            createModal.onOpen();
          }}
        >
          Add Field
        </Button>
      </Flex>
      {msFields.length === 0 ? (
        <NoResultFound title={"Fields"} />
      ) : (
        <>
          <TableContainer>
            <Table
              size={{
                base: "sm",
                md: "sm",
                lg: "md",
              }}
              rounded={"xl"}
              borderRadius={"xl"}
            >
              <Thead
                p={0}
                m={0}
                borderRadius={"xl"}
                bg={"#F7F7FB"}
                shadow={"none"}
                w={"full"}
              >
                {table.getHeaderGroups().map((headerGroup) => (
                  <Tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <Th
                        key={header.id}
                        border="none"
                        onClick={header.column.getToggleSortingHandler()}
                        textTransform={"capitalize"}
                      >
                        <Flex
                          color={"Neutral.500"}
                          fontSize={"sm"}
                          fontWeight={"medium"}
                          alignItems="center"
                        >
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                        </Flex>
                      </Th>
                    ))}
                    <Th border="none" textTransform={"capitalize"}>
                      <Flex
                        color={"Neutral.500"}
                        fontSize={"sm"}
                        fontWeight={"medium"}
                        alignItems="center"
                      >
                        Actions
                      </Flex>
                    </Th>
                  </Tr>
                ))}
              </Thead>
              <Tbody>
                {table.getRowModel().rows.map((row, index) => (
                  <Tr
                    key={row.id}
                    bg={index % 2 != 0 ? "Neutral.100" : "white"}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <>
                        <Td key={cell.id}>
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext(),
                          )}
                        </Td>
                      </>
                    ))}
                    <Td display={"flex"}>
                      <IconButton
                        aria-label="Search database"
                        as={NavLink}
                        icon={<EditIcon />}
                        onClick={() => {
                          setUpdateField(row.original);
                          updateModal.onOpen();
                        }}
                        variant={"outline"}
                        size={"sm"}
                        mx={1}
                      />
                      <IconButton
                        aria-label="Search database"
                        as={NavLink}
                        icon={<DeleteIcon />}
                        onClick={() => {
                          deleteModal.onOpen();
                          setDeleteFieldId(row.original!.id.toString() ?? "");
                        }}
                        variant={"outline"}
                        size={"sm"}
                      />
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </TableContainer>
          <PaginationTable data={msFields} table={table} />
        </>
      )}

      {/* create modal */}
      <CreateField createModal={createModal} onSubmit={handleCreateForm} />

      {/* update modal */}
      <UpdateField
        originalField={updateField}
        updateModal={updateModal}
        onSubmit={handleUpdateForm}
      />

      {/* delete modal */}
      <DeleteField
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        deleteFieldId={deleteFieldId}
        onDeleteField={handleDeleteField}
      />
    </>
  );
};

export default FieldList;
