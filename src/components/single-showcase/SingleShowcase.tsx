const SingleShowcase = () => {
  return (
    <section id="showcase2" className=" flex flex-row my-4 py-20">
      <div className="max-w-1/2 px-32 flex flex-col gap-4 items-center justify-center">
        <div className=" border-t-2 border-b-2 text-9xl text-center">
          <h2>Lorem ipsum dolor sit amet.</h2>
        </div>

        <p className=" font-text font-light text-center">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vel
          dapibus ante, nec porta felis. Duis pellentesque turpis id elit
          laoreet dapibus. Cras eget congue nulla. Praesent non interdum justo,
          interdum volutpat nunc. Quisque eu velit a neque tempus aliquam ac ac
          dolor. Pellentesque mattis fermentum nisl sit amet efficitur.
        </p>
      </div>
      <div
        className="p-6"
        style={{
          backgroundImage: "url(./second-showcase/second-sc.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <img
          src="./second-showcase/image-frame.svg"
          alt=""
          className="mix-blend-hard-light"
        />
      </div>
    </section>
  );
};

export default SingleShowcase;
