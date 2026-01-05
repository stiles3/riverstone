const ButtonSmallOutlinePadSmall = ({ name, action }: any) => {
  return (
    <button
      className="px-6 py-2 rounded text-white text-base border-[#F2F8FB] border-[1px] bg-transparent hover:text-[#ffedd4] hover:border-[#ffedd4]"
      style={{ height: "fit-content" }}
      onClick={(e) => {
        e.preventDefault();
        action();
      }}
    >
      {name}
    </button>
  );
};
export default ButtonSmallOutlinePadSmall;
