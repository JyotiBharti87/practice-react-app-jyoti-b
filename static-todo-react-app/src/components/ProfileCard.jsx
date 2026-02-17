//Define a ProfileCard functional component that accepts props for name, age, and bio.Render the data dynamically using props.
export default function ProfileCard({ name, age, bio }) {
    return (
        <div className="profile-card">
            <h2>Name: {name}</h2>
            <h3>Age: {age}</h3>
            <h3>Bio: {bio}</h3>
        </div>
    );

}