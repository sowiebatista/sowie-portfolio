import Card from "./Card";

const EventSection = () => {
  return (
    <section
      id="event/organization"
      className="flex flex-row gap-12 w-full items-center justify-center"
    >
      <Card
        image="./cards/card1.jpg"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vel dapibus ante, nec porta felis. "
      />
      <Card
        image="./cards/card2.jpg"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vel dapibus ante, nec porta felis. "
      />
      <Card
        image="./cards/card3.jpg"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vel dapibus ante, nec porta felis. "
      />
    </section>
  );
};

export default EventSection;
