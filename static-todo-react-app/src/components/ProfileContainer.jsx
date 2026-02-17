
//Create a ProfileContainer functional component. Render multiple instances of ProfileCard with different data for each profile.
import ProfileCard from "./ProfileCard";

export default function ProfileContainer() {
    const profiles = [{
        name: "Alex",
        age: 25,
        bio: "A software engineer who loves hiking."
    },
    {
        name: "Taylor",
        age: 30,
        bio: "A designer passionate about photography."
    },
    {
        name: "Jordan",
        age: 28,
        bio: "A product manager who enjoys traveling and reading."
    },
    {
        name: "Jyoti",
        age: 30,
        bio: "A LaunchCode student who enjoys coding."
    }
    ];
    return (
        <div className="profile-container">
            <h1>User Profiles</h1>

            <div className="profile-cards">
                {profiles.map((profile, index) => (
                    <ProfileCard
                        key={index}
                        name={profile.name}
                        age={profile.age}
                        bio={profile.bio}
                    />
                ))}
            </div>
        </div >
    );
}
