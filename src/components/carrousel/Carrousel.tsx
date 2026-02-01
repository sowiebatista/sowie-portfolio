import Slider from "react-slick";
import Slides from "./Slides";

const Carrousel = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const slides = [
    {
      image: "./carousel/slide1.jpg",
      title: "Lorem Ipsum",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vel dapibus ante, nec porta felis. ",
    },
    {
      image: "./carousel/slide2.jpg",
      title: "Lorem Ipsum",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vel dapibus ante, nec porta felis. ",
    },
  ];
  return (
    <div className="w-full overflow-x-clip">
      <Slider {...settings}>
        {slides.map((el, key) => {
          return (
            <Slides
              image={el.image}
              title={el.title}
              description={el.description}
              key={key}
            />
          );
        })}
      </Slider>
    </div>
  );
};

export default Carrousel;
