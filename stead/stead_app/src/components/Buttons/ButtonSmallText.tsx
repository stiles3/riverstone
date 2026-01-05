const ButtonSmallText = ({ name, action }: any) => {
  return (
    <button
      className="px-6 py-4 rounded text-base  text-[#4C6E81] border-none bg-transparent hover:text-secondary hover:border-primary"
      onClick={(e) => {
        e.preventDefault();
        action();
      }}
    >
      {name}
    </button>
  );
};
export default ButtonSmallText;
