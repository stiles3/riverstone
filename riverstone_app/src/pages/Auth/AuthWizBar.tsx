const AuthWizBar = ({ currPage }: any) => {
  const Unchecked = () => {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="221"
        height="4"
        viewBox="0 0 221 4"
        fill="none"
      >
        <path
          d="M219 4C220.105 4 221 3.10457 221 2C221 0.89543 220.105 0 219 0V4ZM0 4H219V0H0V4Z"
          fill="#D7E9F3"
        />
      </svg>
    );
  };
  const Checked = () => {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="222"
        height="4"
        viewBox="0 0 222 4"
        fill="none"
      >
        <path
          d="M220 4C221.105 4 222 3.10457 222 2C222 0.89543 221.105 0 220 0V4ZM0 4H220V0H0V4Z"
          fill="#4C6E81"
        />
      </svg>
    );
  };
  const getCheck = () => {
    switch (currPage) {
      case 1:
        return (
          <>
            <Checked />
            <Unchecked />
            <Unchecked />
            <Unchecked />
          </>
        );
      case 2:
        return (
          <>
            <Checked />
            <Checked />
            <Unchecked />
            <Unchecked />
          </>
        );
      case 3:
        return (
          <>
            <Checked />
            <Checked />
            <Checked />
            <Unchecked />
          </>
        );
      case 4:
        return (
          <>
            <Checked />
            <Checked />
            <Checked />
            <Checked />
          </>
        );
      default:
        return (
          <>
            <Checked />
            <Unchecked />
            <Unchecked />
          </>
        );
    }
  };
  return <div className="flex gap-3">{getCheck()}</div>;
};
export default AuthWizBar;
