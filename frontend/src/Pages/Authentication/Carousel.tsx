import { Box, Center, Flex, Text, IconButton, VStack } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import AliceCarousel from "react-alice-carousel";
import "./carousel.css";

const thumbItems = (items, [setThumbIndex, setThumbAnimation]) => {
  return items.map((item, i) => (
    <Center key={i} onClick={() => (setThumbIndex(i), setThumbAnimation(true))}>
      {item}
    </Center>
  ));
};

const Carousel = () => {
  const items = [
    <VStack>
      <Text fontSize="2xl" fontWeight="bold" color="white">
        Optimize your Field Operations
      </Text>
      <Text fontSize="md" color="whiteAlpha.800" px={2}>
        Streamline your scheduling, dispatch, and field team management with our
        powerful software solution. Ensure the right technician arrives on-site,
        with the right tools, at the right time, every time.
      </Text>
    </VStack>,
    <VStack>
      <Text fontSize="2xl" fontWeight="bold" color="white">
        Real-Time Insights and Reporting
      </Text>
      <Text fontSize="md" color="whiteAlpha.800" px={2}>
        Get real-time updates on job statuses, technician locations, and
        customer feedback. Generate detailed reports to track performance,
        reduce downtime, and improve customer satisfaction.
      </Text>
    </VStack>,
    <VStack>
      <Text fontSize="2xl" fontWeight="bold" color="white">
        Enhance Customer Satisfaction
      </Text>
      <Text fontSize="md" color="whiteAlpha.800" px={2}>
        Deliver exceptional service with proactive maintenance and instant issue
        resolution. Keep your customers informed with automated notifications
        and real-time updates.
      </Text>
    </VStack>,
  ];
  const [mainIndex, setMainIndex] = useState(0);
  const [mainAnimation, setMainAnimation] = useState(false);
  const [thumbIndex, setThumbIndex] = useState(0);
  const [thumbAnimation, setThumbAnimation] = useState(false);
  const [thumbs] = useState(
    thumbItems(items, [setThumbIndex, setThumbAnimation])
  );

  // button controls
  const [prevDisabled, setPrevDisabled] = useState(true);
  const [nextDisabled, setNextDisabled] = useState(false);

  const slideNext = () => {
    if (!thumbAnimation && thumbIndex < thumbs.length - 1) {
      setThumbAnimation(true);
      setThumbIndex(thumbIndex + 1);
    }
  };

  const slidePrev = () => {
    if (!thumbAnimation && thumbIndex > 0) {
      setThumbAnimation(true);
      setThumbIndex(thumbIndex - 1);
    }
  };

  const syncThumbs = (e) => {
    setThumbIndex(e.item);
    setThumbAnimation(false);

    if (!mainAnimation) {
      setMainIndex(e.item);
    }
  };

  useEffect(() => {
    if (thumbIndex > 0 && thumbIndex < thumbs.length - 1) {
      setPrevDisabled(false);
      setNextDisabled(false);
    } else if (thumbIndex == thumbs.length - 1) {
      setPrevDisabled(false);
      setNextDisabled(true);
    } else if (thumbIndex == 0) {
      setPrevDisabled(true);
      setNextDisabled(false);
    }
  }, [thumbIndex, thumbs]);

  return (
    <Flex
      w={{
        base: "0%",
        lg: "80%",
      }}
      position={"absolute"}
      bottom={10}
      align={"center"}
    >
      <AliceCarousel
        autoPlay
        autoPlayStrategy="none"
        autoPlayInterval={3000}
        animationDuration={1000}
        disableButtonsControls
        items={thumbs}
        activeIndex={thumbIndex}
        mouseTracking={false}
        onSlideChanged={syncThumbs}
        touchTracking={!mainAnimation}
      />
    </Flex>
  );
};

export default Carousel;
