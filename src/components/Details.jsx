const Details = ({ data }) => {
  return (
    <article className="card">
      <div>
        <p>IP Address</p>
        <h5>{data?.ipAddress}</h5>
      </div>
      <div className="border">
        <p> Location </p>
        <h5>{data?.regionName}</h5>
      </div>
      <div className="border">
        <p>Timezone</p>
        <h5>{`UTC ${data?.timeZones}`}</h5>
      </div>
      <div className="border">
        <p>ISP</p>
        <h5>{data?.asnOrganization}</h5>
      </div>
    </article>
  );
};

export default Details;
