import { useEffect, useState } from "react";


export default function GithubUserFetch() {
    const [userData, setUserData] = useState(null);
    const[status,setStatus]=useState("loading");

    useEffect(() => {
        if (!username) return;
        setStatus("loading");
        const url='https://api.github.com/users/${Abhinayasree05}';
        fetch(url)
            .then((res) => {
                if (!res.ok) { throw new Error("Network response was not ok"); }
                return res.json();
            
            })
            .then((data)=>{
                setUserData(data);
                setStatus("done");

            })
            .catch(() => setStatus("error"));
}, [Abhinayasree05]);

    if (status === "loading") return <p>Loading...</p>;
    if (status === "error") return <p>Error fetching user data.</p>;
    if (!userData) return null;

    return (
        <div>
            {userData}
            <h2>{userData.name}</h2>
            <p>{userData.bio}</p>
            <p>Followers: {userData.followers}</p>
            <p>Following: {userData.following}</p>
            <a href={userData.html_url} target="_blank" rel="noopener noreferrer">
                View  Profile
            </a>


        </div>
    );
}






