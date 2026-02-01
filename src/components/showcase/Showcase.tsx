const Showcase = () => {
  return (
    <section
      id="showcase"
      className="w-full h-160 my-8 p-8"
      style={{
        backgroundImage: `url('./first-showcase/background.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="flex flex-row h-full gap-6">
        <img
          src="./first-showcase/first.jpg"
          alt=""
          className="w-1/3 min-h-full"
        />
        <div className=" w-1/3 flex flex-col gap-6 max-h-full overflow-y-clip">
          <img
            src="./first-showcase/second.jpg"
            alt=""
            className="w-full h-1/2 object-cover"
          />
          <img
            src="./first-showcase/third.jpg"
            alt=""
            className="w-full h-1/2 object-cover"
          />
        </div>
        <img
          src="./first-showcase/fourth.jpg"
          alt=""
          className="w-1/3 min-h-full"
        />
      </div>
    </section>
  );
};

export default Showcase;
