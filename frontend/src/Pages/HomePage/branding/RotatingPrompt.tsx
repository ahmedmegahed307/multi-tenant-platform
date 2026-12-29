import { useEffect, useState } from "react";
import { Box, Text } from "@chakra-ui/react";
import { BRAND } from "./tokens";
import "./branding.css";

/** Typewriter + delete cycle matching PM product HTML rotate() */
export default function RotatingPrompt({ prompts }: { prompts: string[] }) {
  const [promptIndex, setPromptIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!prompts.length) return;

    const fullText = prompts[promptIndex % prompts.length];
    let wait = isDeleting ? 26 : 52;

    if (!isDeleting && charCount >= fullText.length) {
      wait = 2000;
    } else if (isDeleting && charCount <= 0) {
      wait = 320;
    }

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (charCount >= fullText.length) {
          setIsDeleting(true);
        } else {
          setCharCount((c) => c + 1);
        }
      } else if (charCount <= 0) {
        setIsDeleting(false);
        setPromptIndex((i) => (i + 1) % prompts.length);
        setCharCount(0);
      } else {
        setCharCount((c) => c - 1);
      }
    }, wait);

    return () => clearTimeout(timeout);
  }, [charCount, isDeleting, promptIndex, prompts]);

  const displayed = prompts.length
    ? prompts[promptIndex % prompts.length].slice(0, charCount)
    : "";

  return (
    <Text
      fontSize="13.5px"
      color="#6b7280"
      lineHeight="1.5"
      fontFamily={BRAND.fontFamily}
      noOfLines={2}
    >
      {displayed}
      <Box as="span" className="branding-typewriter-cursor" ml="1px" color="#9ca3af">
        |
      </Box>
    </Text>
  );
}
