import { useNavigate } from "react-router-dom";

function TheaterCard({ theater }) {
  const navigate = useNavigate();

  return (

    <div className="theater-card">
  <h2>{theater.name}</h2>
  <div className="theater-city">{theater.city}</div>
  <div className="theater-address">{theater.address}</div>

  <div className="theater-footer">
    <span className="shows-text">Shows Available</span>
    <button className="view-shows-btn">View Shows</button>
  </div>
</div>

    // <div className="theater-card">
    //   <h2>{theater.name}</h2>
    //   <p><b>City:</b> {theater.city}</p>
    //   <p><b>Address:</b> {theater.address}</p>

    //   <button
    //     className="view-shows-btn"
    //     onClick={() => navigate(`/theater/${theater.id}/shows`)}
    //   >
    //     View Shows →
    //   </button>
    // </div>
  );
}

export default TheaterCard;
