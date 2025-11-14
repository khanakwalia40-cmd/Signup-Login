function signup(userName) {
    let usernames = ["alice", "bob", "charlie"];
    if (usernames.includes(userName)) {
        return "User Already Registered, Please Login";
    } else {
        usernames.push(userName);
        return "Signup Successful, Please Login";
    }
}
function login(userName, password) {
    let usernames = ["alice", "bob", "charlie"];
    if (usernames.includes(userName)) {
        if (password === "Emp@123") {
            return "Login Successful...";
        } else {
            return "Wrong Password....";
        }
    } else {
        return "User Not Found, Please Signup";
    }
}
