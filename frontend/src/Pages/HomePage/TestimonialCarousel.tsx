import AliceCarousel from "react-alice-carousel";
import TestimonialItem from "./TestimonialItem";

import pfh from "../../assets/img/homepage/christech.png";
import rhomberg from "../../assets/icons/homepage/romberg.svg";
import lanatlus from "../../assets/icons/homepage/lanatlus.svg";

import "react-alice-carousel/lib/alice-carousel.css";

const responsive = {
  0: {
    items: 1,
  },

  568: {
    items: 2,
  },

  1024: {
    items: 3,
    itemsFit: "contain",
  },
};

const dataItems = [
  {
    logo: pfh,
    testimony: `The scheduling suggestions have taken us out of long spreadsheets. We look at what the system recommends, make a couple of clicks, and the week is planned. It has saved us a serious amount of time.`,
    name: `Chris Casey`,
    company: `PFH Technology Group`,
    stars: 5,
  },
  {
    logo: rhomberg,
    testimony: `We have not seen another product with a dashboard like it. It is not a plain table of numbers, it is charts that flag the decisions we actually need to make. It has given us a much better view of our own business.`,
    name: `Billy Stamp`,
    company: `Rhomberg Sersa Rail Group`,
    stars: 5,
  },
  {
    logo: lanatlus,
    testimony: `The remote work mode, with video consultation and diagnosis, means we go out less often. Fewer visits saves us money, and the jobs we do attend get completed faster.`,
    name: `Seamus Glynn`,
    company: `Lanautilus, Telecom Group`,
    stars: 5,
  },
];

const testimonialItems = dataItems.map((item, index) => (
  <TestimonialItem
    logo={item.logo}
    testimony={item.testimony}
    name={item.name}
    company={item.company}
    stars={item.stars}
    dataValue={index}
  />
));

function TestimonialCarousel() {
  return (
    <AliceCarousel
      autoPlay
      disableButtonsControls
      items={testimonialItems}
      responsive={responsive}
    />
  );
}

export default TestimonialCarousel;
