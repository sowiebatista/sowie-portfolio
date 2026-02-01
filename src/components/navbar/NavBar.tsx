import Buttons from "./Buttons";
import LiquidGlass from "liquid-glass-react";

const sections = [
  { link: "#presentation", title: "About" },
  { link: "#showcase", title: "Designs" },
  { link: "#social-feed", title: "Social Feed" },
  { link: "", title: "Resume" },
  { link: "#contact", title: "Contact" },
];

const NavBar = () => {
  return (
    <LiquidGlass
      elasticity={0}
      mode="polar"
      displacementScale={40}
      blurAmount={0.1}
      saturation={130}
      aberrationIntensity={2}
      cornerRadius={100}
      className="z-10 bg-primary/40 rounded-l-full fixed  rounded-r-full min-w-fit top-20  right-1/2 left-1/2 flex justify-center items-center"
    >
      <div className="flex flex-row gap-10 font-text font-extralight px-4 min-w-120">
        {sections.map((el, key) => {
          return <Buttons link={el.link} title={el.title} key={key} />;
        })}
      </div>
    </LiquidGlass>
  );
};

export default NavBar;
