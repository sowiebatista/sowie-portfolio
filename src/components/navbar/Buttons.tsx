interface ButtonProps {
  link: string;
  title: string;
}

const Buttons = ({ link, title }: ButtonProps) => {
  return (
    <a
      className=" rounded-full text-nowrap text-shadow-none bg-zinc-50 py-2 px-6 text-foreground"
      href={link}
    >
      {title}
    </a>
  );
};

export default Buttons;
