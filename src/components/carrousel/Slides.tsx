interface SlideProps {
  image: string;
  title: string;
  description: string;
}

const Slides = ({ image, title, description }: SlideProps) => {
  return (
    <div
      className="min-w-full h-140 "
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className=" bg-foreground/40 w-full h-full py-12 px-20 flex flex-col justify-center items-end text-right">
        <h2 className="font-subtitle text-8xl text-background mix-blend-hard-light">
          {title}
        </h2>
        <p className=" text-primary font-text w-100 text-xl font-light mix-blend-lighten">
          {description}
        </p>
      </div>
    </div>
  );
};

export default Slides;
