import ArrowImg from "@/assets/images/icon-arrow.svg";

const FormInput = ({ searchTerm, handleSubmit, handleChange, isValid }) => {
  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search for any IP address or domain"
        value={searchTerm}
        onChange={handleChange}
      />
      <button className="btn" type="submit">
        <img src={ArrowImg} alt="" className="arrow-img" />
      </button>
      {isValid !== null && (
        <p className="error-message">
          {isValid ? "" : "Please enter a valid IP address"}
        </p>
      )}
    </form>
  );
};

export default FormInput;
