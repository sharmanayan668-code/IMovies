const Loader = ({ message = "Loading..." }) => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5 my-4">
      <div
        className="spinner-border text-danger mb-3"
        role="status"
        style={{ width: "2.75rem", height: "2.75rem" }}
      >
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="text-muted-light mb-0">{message}</p>
    </div>
  );
};

export default Loader;
