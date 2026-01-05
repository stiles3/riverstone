const Empty = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        width: "100%",
      }}
    >
      <img src="/empty.png" width={120} />
      <p>Nothing here yet</p>
    </div>
  );
};
export default Empty;
