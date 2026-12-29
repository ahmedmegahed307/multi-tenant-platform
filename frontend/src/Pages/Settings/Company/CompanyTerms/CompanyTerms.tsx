import { useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  HStack,
  IconButton,
  Select,
  Text,
  VStack,
  useToast,
} from "@chakra-ui/react";
import {
  FiBold,
  FiItalic,
  FiUnderline,
  FiList,
  FiAlignLeft,
  FiAlignCenter,
  FiAlignRight,
} from "react-icons/fi";
import { ICompany } from "../../../../interfaces/ICompany";
import useCompanyMutation from "../../../../hooks/Settings/Company/useCompanyMutation";

type CompanyTermsProps = {
  company: ICompany;
  maxLines?: number;
};

const CompanyTerms = ({ maxLines = 20, company }: CompanyTermsProps) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [isSaving, setIsSaving] = useState(false);
  const toast = useToast();

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.innerHTML = company?.termsAndConditions || "";
    }
  }, [company?.termsAndConditions]);

  const formatText = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
  };

  const getLineCount = () => {
    return (editorRef.current?.innerText || "").split("\n").length;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" && getLineCount() >= maxLines) {
      e.preventDefault();
    }
  };
  const updateCompanyMutation = useCompanyMutation(() => {
    company?.id ?? "";
  }, true);
  const handleSave = async () => {
    try {
      setIsSaving(true);

      try {
        const updatedCompany: ICompany = {
          ...company,
          termsAndConditions: editorRef.current?.innerHTML || "",
        };
        await updateCompanyMutation.mutateAsync(updatedCompany);
      } catch (error) {
        console.error("Error updating user:", error);
      }
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <VStack align="stretch" spacing={4} w="full">
      <Box
        border="1px solid"
        borderColor="gray.300"
        borderRadius="12px"
        overflow="hidden"
        bg="white"
        w="full"
      >
        <HStack
          spacing={1}
          px={3}
          py={2}
          borderBottom="1px solid"
          borderColor="gray.200"
          bg="gray.50"
          flexWrap="wrap"
        >
          <Select
            size="sm"
            w="140px"
            bg="white"
            onChange={(e) => formatText("fontSize", e.target.value)}
            defaultValue="3"
          >
            <option value="2">Small</option>
            <option value="3">Normal</option>
            <option value="3">Large</option>
            <option value="6">Huge</option>
          </Select>

          <IconButton
            aria-label="Bold"
            icon={<FiBold />}
            size="sm"
            variant="ghost"
            onClick={() => formatText("bold")}
          />

          <IconButton
            aria-label="Italic"
            icon={<FiItalic />}
            size="sm"
            variant="ghost"
            onClick={() => formatText("italic")}
          />

          <IconButton
            aria-label="Underline"
            icon={<FiUnderline />}
            size="sm"
            variant="ghost"
            onClick={() => formatText("underline")}
          />

          <IconButton
            aria-label="Bullet list"
            icon={<FiList />}
            size="sm"
            variant="ghost"
            onClick={() => formatText("insertUnorderedList")}
          />

          <IconButton
            aria-label="Align left"
            icon={<FiAlignLeft />}
            size="sm"
            variant="ghost"
            onClick={() => formatText("justifyLeft")}
          />

          <IconButton
            aria-label="Align center"
            icon={<FiAlignCenter />}
            size="sm"
            variant="ghost"
            onClick={() => formatText("justifyCenter")}
          />

          <IconButton
            aria-label="Align right"
            icon={<FiAlignRight />}
            size="sm"
            variant="ghost"
            onClick={() => formatText("justifyRight")}
          />
        </HStack>

        <Box
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onKeyDown={handleKeyDown}
          minH="240px"
          maxH="240px"
          overflowY="auto"
          px={4}
          py={3}
          outline="none"
          fontSize="15px"
          lineHeight="24px"
          sx={{
            "&:empty:before": {
              content: '"Write terms and conditions here..."',
              color: "gray.400",
            },
            "& ul, & ol": {
              paddingLeft: "24px",
            },
          }}
        />
      </Box>

      <HStack justify="space-between">
        <Text fontSize="sm" color="gray.500">
          Maximum {maxLines} lines
        </Text>

        <Button
          borderRadius="10px"
          bg="Primary.700"
          color="white"
          _hover={{ bg: "Primary.800" }}
          isLoading={isSaving}
          onClick={handleSave}
        >
          Save
        </Button>
      </HStack>
    </VStack>
  );
};

export default CompanyTerms;
