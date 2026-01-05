const ButtonSmallSolid2 = ({ name, action }: any) => {
  return (
    <button
      className="px-6 py-4 rounded text-base text-[#171717] bg-[#F2F8FB]"
      onClick={(e) => {
        e.preventDefault();
        action();
      }}
    >
      {name}
    </button>
  );
};
export default ButtonSmallSolid2;
