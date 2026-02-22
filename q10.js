function fetchUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                name: "Priya",
                age: 20
            });
        }, 2000);
    });
}

async function getUser() {
    console.log("Fetching user...");
    let user = await fetchUser();
    console.log("User Data:", user);
}

getUser();