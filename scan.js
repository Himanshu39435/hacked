const terminal = document.getElementById("terminal")
const bar = document.getElementById("progressBar")

const photos = document.getElementById("photos")
const contacts = document.getElementById("contacts")
const videos = document.getElementById("videos")

const scanText = document.getElementById("scanText")

let progress = 0

const logs = [
">Initializing the global system bypass...",
"> Scanning open ports [80, 443, 8080, 21]...",
"> Connection established to hidden relay node...",
"> Bypassing hardware firewall [V6.2]...",
"> Accessing kernel memory space...",
"> Root access: GRANTED.",
"> Scanning local storage /dev/disk0s1...",
"> Targeting DCIM/Camera/ folder...",
"> Found 8,231 private photos.",
"> Found 154 private videos.",
"> Generating thumbnails for remote preview...",
"> Accessing browser cookies and saved logins...",
"> Found saved passwords for: Instagram, Facebook, LinkedIn.",
"> Extracting Chrome/Safari history [Last 6 months]...",
"> Accessing SMS database...",
"> Extracting 24,000+ private messages...",
"> Scanning contacts book...",
"> Found 842 contacts (Syncing with remote server)...",
"> Targeting WhatsApp/Telegram database...",
"> Decrypting WhatsApp chat backups [AES-256]...",
"> Downloading voice notes and attachments...",
"> Locating secure notes and PDF documents...",
"> Connecting to cloud accounts (Google/iCloud)...",
"> Accessing saved credit card information...",
"> Found cards: **** **** **** 4122, **** **** **** 9081...",
"> Targeting banking applications...",
"> Attempting brute force on secure wallet...",
"> Vault status: [|||||-----] 50% decrypted...",
"> Vault status: [||||||||--] 80% decrypted...",
"> Vault status: [||||||||||] 100% SUCCESS.",
"> Locating exact GSP coordinates...",
"> Live location synced to intruder HQ.",
"> Activating front camera (Remote link)...",
"> Capturing background image...",
"> Accessing microphone buffer...",
"> Recording ambient audio...",
"> Compressing all stolen data into .X-PACKET...",
"> Total data size identified: 3.4GB.",
"> Establishing multi-threaded upload tunnel...",
"> Uploading Photo_Archive.zip...",
"> Uploading Social_Media_Secrets.db...",
"> Uploading WhatsApp_History.crypt...",
"> Uploading Private_Notes.vault...",
"> Uploading Identity_Files.iso...",
"> Upload status: [████████] 100% COMPLETE.",
"> Installing persistent Trojan-V4 backdoor...",
"> Disabling system security updates...",
"> Bypassing 'Find My Device' protocols...",
"> Clearing local intrusion logs...",
"> Finalizing remote handoff...",
"> Exfiltration successful."
]

let line = 0

function printLogs(){

if(line >= logs.length){
setTimeout(()=>{window.location.href="final.html"},1500)
return
}

terminal.innerHTML += logs[line] + "<br>"

terminal.scrollTop = terminal.scrollHeight

line++

setTimeout(printLogs,120)

}

printLogs()

// progress bar

setInterval(()=>{

progress++

bar.style.width = progress + "%"

scanText.innerText = "SCANNING SYSTEM... " + progress + "%"

},120)

// counters

let p=0,c=0,v=0

setInterval(()=>{

p += Math.floor(Math.random()*120)
c += Math.floor(Math.random()*12)
v += Math.floor(Math.random()*6)

photos.innerText = p.toLocaleString()
contacts.innerText = c
videos.innerText = v

},150)