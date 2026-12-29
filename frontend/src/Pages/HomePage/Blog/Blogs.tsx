import { useEffect } from "react";
import { Box, Grid, Heading, Tag, Text, VStack } from "@chakra-ui/react";
import MarketingPageShell from "../branding/MarketingPageShell";
import PageHero from "../branding/PageHero";
import { BLOG_POSTS } from "../branding/marketingContent";
import { BRAND } from "../branding/tokens";

function PostMeta({ category, date }: { category: string; date: string }) {
  return (
    <Box display="flex" gap={2} flexWrap="wrap">
      <Tag
        size="sm"
        borderRadius="full"
        bg="blackAlpha.50"
        fontFamily={BRAND.fontFamily}
      >
        {category}
      </Tag>
      <Tag
        size="sm"
        borderRadius="full"
        variant="outline"
        fontFamily={BRAND.fontFamily}
      >
        {date}
      </Tag>
    </Box>
  );
}

export default function Blogs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <MarketingPageShell>
      <PageHero
        title="Blog"
        subtitle={`Insights, product updates, and field service tips for UK trades.`}
      />

      <Box as="section" bg="white" pb={{ base: 16, md: 24 }}>
        <Box maxW={BRAND.containerMaxW} mx="auto" px={{ base: 4, md: 6 }}>
          <Grid
            templateColumns={{
              base: "1fr",
              md: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            }}
            gap={6}
          >
            {BLOG_POSTS.map((post) => (
              <VStack
                key={post.title}
                align="start"
                spacing={4}
                p={6}
                bg={BRAND.colors.bg}
                borderRadius="16px"
                border="1px solid"
                borderColor="blackAlpha.50"
                h="full"
                opacity={0.92}
              >
                <PostMeta category={post.category} date={post.date} />
                <Heading
                  as="h3"
                  fontFamily={BRAND.fontFamily}
                  fontSize="18px"
                  fontWeight="600"
                  color={BRAND.colors.text}
                  lineHeight="1.4"
                >
                  {post.title}
                </Heading>
                <Text
                  fontFamily={BRAND.fontFamily}
                  fontSize={BRAND.typography.bodySm.size}
                  color={BRAND.colors.body}
                  lineHeight="1.6"
                  flex={1}
                >
                  {post.excerpt}
                </Text>
              </VStack>
            ))}
          </Grid>

          <Text
            mt={10}
            textAlign="center"
            fontFamily={BRAND.fontFamily}
            fontSize="14px"
            color={BRAND.colors.body}
          >
            Full articles coming soon — placeholder cards for layout review.
          </Text>
        </Box>
      </Box>
    </MarketingPageShell>
  );
}
