import { useState } from "react";
import {
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  Textarea,
  useToast,
  VStack,
} from "@chakra-ui/react";
import { brandKey } from "../../statics/brand";

export interface EnquiryFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Essential | Professional | Enterprise */
  plan: string;
  billingPeriod: "monthly" | "yearly";
}

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  teamSize: string;
  message: string;
  /** Honeypot — kept empty by real users, hidden from view. */
  website: string;
}

const emptyForm: FormState = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  teamSize: "",
  message: "",
  website: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EnquiryFormModal({
  isOpen,
  onClose,
  plan,
  billingPeriod,
}: EnquiryFormModalProps) {
  const toast = useToast();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEnterprise = plan === "Enterprise";

  const setField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your name.";
    if (!form.companyName.trim())
      next.companyName = "Please enter your company name.";
    if (!form.email.trim()) next.email = "Please enter your email address.";
    else if (!emailPattern.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleClose = () => {
    setForm(emptyForm);
    setErrors({});
    onClose();
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setIsSubmitting(true);
    try {
    } catch (err: any) {
      toast({
        title: "Something went wrong.",
        description: err?.message ?? "Please try again in a moment.",
        status: "error",
        duration: 6000,
        position: "top",
        isClosable: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="lg" isCentered>
      <ModalOverlay />
      <ModalContent borderRadius="12px" data-track-form="pricing">
        <ModalHeader fontSize="20px" fontWeight="600" pb={1}>
          {isEnterprise ? "Talk to our sales team" : `Start with ${plan}`}
        </ModalHeader>
        <Text px={6} fontSize="14px" color="Neutral.500">
          {isEnterprise
            ? "Tell us about your operation and we'll put together a plan that fits."
            : "Leave your details and we'll set up your trial and get you started."}
        </Text>
        <ModalCloseButton />

        <ModalBody pt={5}>
          <VStack spacing={4} align="stretch">
            <FormControl isRequired isInvalid={!!errors.fullName}>
              <FormLabel fontSize="14px">Full name</FormLabel>
              <Input
                value={form.fullName}
                onChange={(e) => setField("fullName", e.target.value)}
                placeholder="Jane Smith"
              />
              <FormErrorMessage>{errors.fullName}</FormErrorMessage>
            </FormControl>

            <FormControl isRequired isInvalid={!!errors.companyName}>
              <FormLabel fontSize="14px">Company</FormLabel>
              <Input
                value={form.companyName}
                onChange={(e) => setField("companyName", e.target.value)}
                placeholder="Smith Field Services Ltd"
              />
              <FormErrorMessage>{errors.companyName}</FormErrorMessage>
            </FormControl>

            <FormControl isRequired isInvalid={!!errors.email}>
              <FormLabel fontSize="14px">Work email</FormLabel>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setField("email", e.target.value)}
                placeholder="jane@smithfieldservices.co.uk"
              />
              <FormErrorMessage>{errors.email}</FormErrorMessage>
            </FormControl>

            <FormControl>
              <FormLabel fontSize="14px">Phone (optional)</FormLabel>
              <Input
                value={form.phone}
                onChange={(e) => setField("phone", e.target.value)}
                placeholder="+44 7700 900000"
              />
            </FormControl>

            <FormControl>
              <FormLabel fontSize="14px">
                How many engineers? (optional)
              </FormLabel>
              <Input
                type="number"
                min={0}
                value={form.teamSize}
                onChange={(e) => setField("teamSize", e.target.value)}
                placeholder="5"
              />
            </FormControl>

            <FormControl>
              <FormLabel fontSize="14px">Anything else? (optional)</FormLabel>
              <Textarea
                value={form.message}
                onChange={(e) => setField("message", e.target.value)}
                placeholder="Tell us a bit about what you're looking for."
                rows={3}
              />
            </FormControl>

            {/* Honeypot: hidden from real users, bots fill it in. */}
            <Input
              value={form.website}
              onChange={(e) => setField("website", e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              position="absolute"
              left="-9999px"
              width="1px"
              height="1px"
              opacity={0}
            />
          </VStack>
        </ModalBody>

        <ModalFooter gap={3}>
          <Button
            variant="ghost"
            onClick={handleClose}
            isDisabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button onClick={handleSubmit} isLoading={isSubmitting}>
            {isEnterprise ? "Request a call" : "Start free trial"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
