const Details = ({ data }) => {
  return (
    <article className="card">
      <div>
        <p>IP Address</p>
        <h5>{data?.ip}</h5>
      </div>
      <div className="border">
        <p> Location </p>
        <h5>{data?.location?.region}</h5>
      </div>
      <div className="border">
        <p>Timezone</p>
        <h5>{`UTC ${data?.location?.timezone}`}</h5>
      </div>
      <div className="border">
        <p>ISP</p>
        <h5>{data?.isp}</h5>
      </div>
    </article>
  );
};

export default Details;
