const ButtonSmallOutline = ({ name, action }: any) => {
  return (
    <button
      className="px-6 py-4 rounded text-white text-base border-[#F2F8FB] border-[1px] bg-transparent hover:text-[#ffedd4] hover:border-[#ffedd4]"
      onClick={(e) => {
        e.preventDefault();
        action();
      }}
    >
      {name}
    </button>
  );
};
export default ButtonSmallOutline;
