const ButtonSmallText = ({ name, action }: any) => {
  return (
    <button
      className="px-6 py-4 rounded text-base  text-[#4C6E81] border-none bg-transparent hover:text-[#7EB7D7] hover:border-[#7EB7D7]"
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
