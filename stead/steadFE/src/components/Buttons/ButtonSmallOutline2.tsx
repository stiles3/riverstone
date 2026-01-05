const ButtonSmallOutline2 = ({ name, action }: any) => {
  return (
    <button
      className="px-6 py-4 rounded text-base  text-[#4C6E81] border-[#4C6E81] border-[1px] bg-transparent hover:text-[#ffedd4] hover:border-[#ffedd4]"
      onClick={(e) => {
        e.preventDefault();
        action();
      }}
    >
      {name}
    </button>
  );
};
export default ButtonSmallOutline2;
