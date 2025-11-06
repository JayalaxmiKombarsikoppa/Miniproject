import react from "react";
const Services = () => {
  return (
    <div className="services-container">
      Service
      <div className="row">
        <div className="col-sm-3 text-center">
          <div className="card" style={{ width: "18rem" }}>
            <img className="card-img-top" src="..." alt="Card image cap" />
            <div className="card-body">
              <h5 className="card-title">Service 1</h5>
            </div>
          </div>
        </div>

        <div className="col-sm-3 text-center">
          <div className="card" style={{ width: "18rem" }}>
            <img className="card-img-top" src="..." alt="Card image cap" />
            <div className="card-body">
              <h5 className="card-title">Service 2</h5>
            </div>
          </div>
        </div>

        <div className="col-sm-3 text-center">
          <div className="card" style={{ width: "18rem" }}>
            <img className="card-img-top" src="..." alt="Card image cap" />
            <div className="card-body">
              <h5 className="card-title">Service 3</h5>
            </div>
          </div>
        </div>

        <div className="col-sm-3 text-center">
          <div className="card" style={{ width: "18rem" }}>
            <img className="card-img-top" src="..." alt="Card image cap" />
            <div className="card-body">
              <h5 className="card-title">Service 4</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
