const Container = ({ children }: any) => {
  return (
    /* max-w-[86rem] mx-auto pt-[30px] px-4 sm:px-6 lg:px-8 */
    <div className="max-w-[86rem] mx-auto py-6 px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  );
};

export default Container;
