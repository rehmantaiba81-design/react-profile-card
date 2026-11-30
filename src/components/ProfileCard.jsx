
function ProfileCard(props) {
  return (
    <div className="profile-card">
      <img
        className="profile-image"
        src={props.image}
        alt="My Profile"
      />

      <h2>{props.name}</h2>
      <h4>{props.designation}</h4>
      <p>{props.bio}</p>
    </div>
  );
}

export default ProfileCard;
