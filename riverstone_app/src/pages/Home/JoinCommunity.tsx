import ButtonSmallSolid2 from "../../components/Buttons/ButtonSmallSolid2";

const JoinCommunity = () => {
  return (
    <div className="relative">
      <img
        src="/join_community.png"
        alt="Background"
        className="w-full h-auto"
      />
      <div className="absolute inset-0 flex items-center justify-center flex-col text-center">
        <h1 className="text-5xl font-bold text-[#F2F8FB] mb-4 font-Inter">
          Join the community
        </h1>
        <p className="text-base font-normal text-[#F2F8FB] font-Inter">
          Lorem ipsum dolor sit amet consectetur. Ac quam condimentum duis nibh.
          Nulla
          <br /> morbi sit eget orci integer montes in pharetra vulputate. Enim
          sc
        </p>
        <div className="flex gap-[14px] mt-10">
          <ButtonSmallSolid2
            name={"Become a member"}
            action={() => {
              console.log("peekabo");
            }}
          />
        </div>
      </div>
    </div>
  );
};
export default JoinCommunity;
