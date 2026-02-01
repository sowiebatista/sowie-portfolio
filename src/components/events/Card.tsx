interface CardProps {
  image: string;
  description: string;
}

const Card = ({ image, description }: CardProps) => {
  return (
    <div className=" flex flex-col border-2 border-foreground py-8 px-4 gap-4 items-center">
      <img src={image} alt="" className="w-80 h-80 object-cover" />
      <p className=" font-text w-68 text-md text-center font-light">
        {description}
      </p>
      <img src="./cards/card-decor.svg" alt="" className="w-24" />
    </div>
  );
};

export default Card;
