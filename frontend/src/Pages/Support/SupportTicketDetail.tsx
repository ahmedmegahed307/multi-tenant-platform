import { useState } from "react";
import {
  Alert,
  AlertDescription,
  AlertIcon,
  Badge,
  Box,
  Button,
  Card,
  Flex,
  Heading,
  HStack,
  IconButton,
  Spinner,
  Text,
  Textarea,
  VStack,
  useToast,
} from "@chakra-ui/react";
import { ArrowBackIcon } from "@chakra-ui/icons";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { useNavigate, useParams } from "react-router-dom";
import {
  addSupportMessage,
  getSupportTicket,
  SUPPORT_STATUS,
  supportErrorMessage,
} from "../../services/supportService";
import { brandShortName } from "../../statics/brand";

const SupportTicketDetail = () => {
  const { id } = useParams();
  const ticketId = Number(id);
  const navigate = useNavigate();
  const toast = useToast();
  const queryClient = useQueryClient();
  const [reply, setReply] = useState("");

  const { data: ticket, isLoading, error } = useQuery({
    queryKey: ["supportTicket", ticketId],
    queryFn: () => getSupportTicket(ticketId),
    enabled: Number.isFinite(ticketId),
    // replies from support arrive while the page is open
    refetchInterval: 60_000,
  });

  const send = useMutation({
    mutationFn: (body: string) => addSupportMessage(ticketId, body),
    onSuccess: (updated) => {
      queryClient.setQueryData(["supportTicket", ticketId], updated);
      queryClient.invalidateQueries({ queryKey: ["supportTickets"] });
      setReply("");
    },
    onError: (e) =>
      toast({ title: "Not sent", description: supportErrorMessage(e, "Please try again."), status: "error", position: "top" }),
  });

  if (isLoading) return <Spinner m={6} />;
  if (error || !ticket)
    return (
      <Box p={6}>
        <Alert status="warning" borderRadius="md">
          <AlertIcon />
          <AlertDescription>{supportErrorMessage(error, "This support request could not be found.")}</AlertDescription>
        </Alert>
      </Box>
    );

  const status = SUPPORT_STATUS[ticket.status];
  const closed = ticket.status === "Resolved" || ticket.status === "Closed";

  return (
    <Box p={{ base: 3, md: 6 }} maxW="900px">
      <HStack mb={4} align="flex-start">
        <IconButton aria-label="Back to support" icon={<ArrowBackIcon />} variant="ghost" onClick={() => navigate("/support")} />
        <Box>
          <Heading size="md">
            #{ticket.id} {ticket.subject}
          </Heading>
          <HStack mt={1} spacing={2}>
            <Badge colorScheme={status?.color ?? "gray"}>{status?.label ?? ticket.status}</Badge>
            <Text fontSize="sm" color="gray.500">
              Raised by {ticket.requesterName} on {format(new Date(ticket.createdAt), "d MMM yyyy, HH:mm")}
            </Text>
          </HStack>
        </Box>
      </HStack>

      <VStack align="stretch" spacing={3} mb={4}>
        {ticket.messages?.map((m) => {
          const fromSupport = m.authorType === "staff";
          return (
            <Flex key={m.id} justify={fromSupport ? "flex-start" : "flex-end"}>
              <Card
                p={3}
                maxW="85%"
                bg={fromSupport ? "Primary.50" : "white"}
                borderWidth="1px"
                borderColor={fromSupport ? "Primary.100" : "gray.200"}
                boxShadow="none"
              >
                <Text fontSize="xs" color="gray.500" mb={1}>
                  {fromSupport ? `${brandShortName} Support` : m.authorName} · {format(new Date(m.createdAt), "d MMM, HH:mm")}
                  {m.channel === "email" ? " · by email" : ""}
                </Text>
                {/* plain text only */}
                <Text whiteSpace="pre-wrap" wordBreak="break-word">
                  {m.body}
                </Text>
              </Card>
            </Flex>
          );
        })}
      </VStack>

      <Card p={3}>
        {closed && (
          <Text fontSize="sm" color="gray.500" mb={2}>
            This request is {ticket.status.toLowerCase()}. Writing again will reopen it.
          </Text>
        )}
        <Textarea
          rows={4}
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          placeholder="Write a message to support"
          mb={2}
        />
        <Flex justify="flex-end">
          <Button isDisabled={!reply.trim()} isLoading={send.isLoading} onClick={() => send.mutate(reply)}>
            Send
          </Button>
        </Flex>
      </Card>
    </Box>
  );
};

export default SupportTicketDetail;
