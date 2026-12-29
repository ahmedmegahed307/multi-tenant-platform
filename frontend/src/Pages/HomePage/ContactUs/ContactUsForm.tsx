import {
  FormControl,
  FormLabel,
  Input,
  InputGroup,
  InputLeftElement,
  Image,
  Textarea,
  Button,
  HStack,
} from "@chakra-ui/react";
import user from "../../../assets/icons/homepage/user-1.svg";
import email from "../../../assets/icons/homepage/email-2.svg";
import document from "../../../assets/icons/homepage/document-1.svg";
import ArrowRight from "../../../assets/icons/sidemenu/ArrowRight";
import { IContactUsMessage } from "../../../interfaces/IContactUsMessage";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import useCreateContactUsMessage from "../../../hooks/Marketing/useCreateContactUsMessage";
import { useState } from "react";

const contactUsSchema = z.object({
  fullName: z.string().nonempty({ message: "Full name is required." }),
  email: z.string().nonempty({ message: "Email is required." }),
  message: z.string().optional(),
});
export type ContactUsFormData = z.infer<typeof contactUsSchema>;

export default function ContactUsForm() {
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    resetField,
    formState: { errors },
  } = useForm<ContactUsFormData>({
    resolver: zodResolver(contactUsSchema),
  });

  const [isSubmitting, setisSubmitting] = useState(false);

  const cleanFields = () => {
    resetField("fullName");
    resetField("email");
    resetField("message");
  };

  const createContactUsQuery = useCreateContactUsMessage(
    setisSubmitting,
    cleanFields,
    setError
  );

  const onSubmit: SubmitHandler<ContactUsFormData> = async (data) => {
    setisSubmitting(true);
    clearErrors("root");
    const contactUsMessage: IContactUsMessage = {
      fullName: data.fullName,
      email: data.email,
      message: data.message,
    };
    await createContactUsQuery.mutateAsync(contactUsMessage);
  };

  return (
    <form data-track-form="contact" onSubmit={handleSubmit(onSubmit)}>
      <FormControl>
        <FormLabel color="#495057">Full Name</FormLabel>
        <InputGroup>
          <InputLeftElement pointerEvents="none">
            <Image src={user} mt={5} boxSize="24px" />
          </InputLeftElement>
          <Input
            {...register("fullName", {
              required: "Full Name is required.",
            })}
            h="58px"
            type="text"
            placeholder="John Smith"
            bgColor={"gray.50"}
          />
        </InputGroup>
        {errors.fullName && (
          <div style={{ color: "red" }}>{errors.fullName.message}</div>
        )}
      </FormControl>

      <FormControl my={5}>
        <FormLabel color="#495057">Email</FormLabel>
        <InputGroup>
          <InputLeftElement pointerEvents="none">
            <Image src={email} mt={5} boxSize="24px" />
          </InputLeftElement>
          <Input
            {...register("email", {
              required: "Email is required.",
            })}
            h="58px"
            type="email"
            bgColor={"gray.50"}
            placeholder="e.g.:myname@example.com"
          />
        </InputGroup>
        {errors.email && (
          <div style={{ color: "red" }}>{errors.email.message}</div>
        )}
      </FormControl>

      <FormControl>
        <FormLabel color="#495057">Message(optional)</FormLabel>
        <InputGroup>
          <InputLeftElement pointerEvents="none" paddingTop={5} paddingLeft={5}>
            <HStack w="full">
              <Image src={document} boxSize="24px" />
            </HStack>
          </InputLeftElement>
          <Textarea
            {...register("message")}
            paddingTop={5}
            paddingLeft={10}
            bgColor={"gray.50"}
            _placeholder={{
              color: "Neutral.500",
              opacity: "0.7",
              paddingLeft: "7px",
            }}
            placeholder="Enter your message"
            rows={10}
          ></Textarea>
        </InputGroup>
      </FormControl>
      {errors.root && <div style={{ color: "red" }}>{errors.root.message}</div>}

      <HStack mt={10} spacing={0}>
        <Button
          type="submit"
          borderRadius={5}
          backgroundColor="#33BCC5"
          color="#FFFFFF"
          h="55px"
          w="187px"
          disabled={isSubmitting}
          rightIcon={<ArrowRight />}
        >
          {isSubmitting ? "Loading..." : "Send Message"}
        </Button>
      </HStack>
    </form>
  );
}
