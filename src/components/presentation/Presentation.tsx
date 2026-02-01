const Presentation = () => {
  return (
    <section id="presentation" className=" w-full items-center flex flex-col">
      <img
        src="./ProfilePic.gif"
        className="w-80 h-80 rounded-full bg-zinc-500/30"
      />
      <div className="flex flex-row justify-center items-center">
        <img src="./swan.png" className="w-auto h-100" />
        <div className=" h-fit">
          <h2 className="text-9xl text-center">Lorem Ipsum</h2>
          <p className=" font-text font-light text-center">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vel
            dapibus ante, nec porta felis. Duis pellentesque turpis id elit
            laoreet dapibus. Cras eget congue nulla. Praesent non interdum
            justo, interdum volutpat nunc. Quisque eu velit a neque tempus
            aliquam ac ac dolor. Pellentesque mattis fermentum nisl sit amet
            efficitur.
          </p>
        </div>
        <img src="./swan.png" className="w-auto h-100 scale-x-[-1]" />
      </div>
    </section>
  );
};

export default Presentation;
