import { useState } from "react";
import {
  Alert,
  AlertDescription,
  AlertIcon,
  Badge,
  Box,
  Button,
  Card,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Select,
  Spinner,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Textarea,
  Th,
  Thead,
  Tr,
  useDisclosure,
  useToast,
} from "@chakra-ui/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";
import { useNavigate } from "react-router-dom";
import {
  createSupportTicket,
  getSupportTickets,
  SUPPORT_CATEGORIES,
  SUPPORT_PRIORITIES,
  SUPPORT_STATUS,
  supportErrorMessage,
} from "../../services/supportService";
import { brandShortName, supportEmail } from "../../statics/brand";

const NewTicketDrawer = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const toast = useToast();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState("question");
  const [priority, setPriority] = useState("normal");

  const create = useMutation({
    mutationFn: createSupportTicket,
    onSuccess: (ticket) => {
      queryClient.invalidateQueries({ queryKey: ["supportTickets"] });
      toast({ title: "Request sent", description: "Our support team will get back to you.", status: "success", position: "top" });
      setSubject("");
      setBody("");
      onClose();
      if (ticket?.id) navigate(`/support/${ticket.id}`);
    },
    onError: (error) =>
      toast({ title: "Not sent", description: supportErrorMessage(error, "Please try again."), status: "error", position: "top" }),
  });

  return (
    <Drawer isOpen={isOpen} onClose={onClose} size="md">
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />
        <DrawerHeader>New support request</DrawerHeader>
        <DrawerBody>
          <FormControl mb={4} isRequired>
            <FormLabel>Subject</FormLabel>
            <Input value={subject} maxLength={200} onChange={(e) => setSubject(e.target.value)} placeholder="Short summary" />
          </FormControl>
          <FormControl mb={4}>
            <FormLabel>Type</FormLabel>
            <Select value={category} onChange={(e) => setCategory(e.target.value)}>
              {SUPPORT_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </Select>
          </FormControl>
          <FormControl mb={4}>
            <FormLabel>Priority</FormLabel>
            <Select value={priority} onChange={(e) => setPriority(e.target.value)}>
              {SUPPORT_PRIORITIES.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </Select>
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Description</FormLabel>
            <Textarea
              rows={8}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="What happened, where in the app, and what you expected. Job numbers help."
            />
          </FormControl>
        </DrawerBody>
        <DrawerFooter gap={2}>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            isDisabled={!subject.trim() || !body.trim()}
            isLoading={create.isLoading}
            onClick={() => create.mutate({ subject, body, category, priority })}
          >
            Send
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

const SupportMain = () => {
  const navigate = useNavigate();
  const drawer = useDisclosure();
  const { data: tickets, isLoading, error } = useQuery({ queryKey: ["supportTickets"], queryFn: getSupportTickets });

  return (
    <Box p={{ base: 3, md: 6 }}>
      <Flex mb={4} align="center" gap={3} wrap="wrap">
        <Box>
          <Heading size="lg">Support</Heading>
          <Text color="gray.500" fontSize="sm">
            Questions or problems with {brandShortName}? Raise a request and follow the conversation here.
          </Text>
        </Box>
        <Box flex={1} />
        <Button onClick={drawer.onOpen}>New request</Button>
      </Flex>

      {isLoading && <Spinner />}
      {!!error && (
        <Alert status="warning" borderRadius="md">
          <AlertIcon />
          <AlertDescription>
            {supportErrorMessage(error, "Support requests could not be loaded.")} You can also email {supportEmail}.
          </AlertDescription>
        </Alert>
      )}

      {tickets && tickets.length === 0 && (
        <Card p={8} textAlign="center">
          <Text mb={3}>You haven't raised any support requests yet.</Text>
          <Box>
            <Button variant="outline" onClick={drawer.onOpen}>
              Raise your first request
            </Button>
          </Box>
        </Card>
      )}

      {tickets && tickets.length > 0 && (
        <Card>
          <TableContainer>
            <Table size="sm">
              <Thead>
                <Tr>
                  <Th>#</Th>
                  <Th>Subject</Th>
                  <Th>Status</Th>
                  <Th>Raised by</Th>
                  <Th>Last update</Th>
                </Tr>
              </Thead>
              <Tbody>
                {tickets.map((t) => (
                  <Tr key={t.id} cursor="pointer" _hover={{ bg: "gray.50" }} onClick={() => navigate(`/support/${t.id}`)}>
                    <Td>{t.id}</Td>
                    <Td maxW="380px">
                      <Text noOfLines={1}>{t.subject}</Text>
                    </Td>
                    <Td>
                      <Badge colorScheme={SUPPORT_STATUS[t.status]?.color ?? "gray"}>{SUPPORT_STATUS[t.status]?.label ?? t.status}</Badge>
                    </Td>
                    <Td>{t.requesterName}</Td>
                    <Td>{formatDistanceToNow(new Date(t.updatedAt), { addSuffix: true })}</Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </TableContainer>
        </Card>
      )}

      <NewTicketDrawer isOpen={drawer.isOpen} onClose={drawer.onClose} />
    </Box>
  );
};

export default SupportMain;
