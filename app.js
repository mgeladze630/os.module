
//  OS Name: Print the operating system platform (e.g., 'win32', 'linux')

const os = require("os");
console.log("OS Platform:", os.platform());


//  Architecture: Display the CPU architecture (e.g., 'x64')

console.log(" CPU Architecture:", os.arch());


//  Uptime: Log how many hours the system has been running since its last boot

const uptimeHours = (os.uptime()/3600).toFixed(2);
console.log(" System Uptime (hours):", uptimeHours);


//  CPU Count: Log the number of logical CPU cores available

console.log(" Logical CPU Cores:", os.cpus().length);


//  Total Memory: Display the total system memory in Gigabytes (GB)

console.log(" Total Memory (GB):", (os.totalmem()/(1024**3)).toFixed(2));


// Free Memory: Show the current amount of free memory in Megabytes (MB)

console.log(" Free Memory (MB):", (os.freemem()/(1024**2)).toFixed(2));


//  User Info: Get the username and home directory of the current user

const user = os.userInfo();
console.log(" Username:", user.username);
console.log(" Home Directory:", user.homedir);


//  Network Interfaces: Print the IP address of your machine

const nets = os.networkInterfaces();
for(const name of Object.keys(nets)){
    for(const net of nets[name]){
        if(net.family === "IPv4" && !net.internal){
            console.log(` IP Address (${name}):`, net.address);
        }
    }
}


//  Temp Directory: Log the default path for temporary files on your system

console.log(" Temp Directory:", os.tmpdir());


// Hostname: Display the computer's network name (hostname)

console.log(" Hostname:", os.hostname());