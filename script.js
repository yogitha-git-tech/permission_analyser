const appDatabase = {
  "WhatsApp": ["Contacts", "Camera", "Microphone", "Storage", "Internet"],
  "Instagram": ["Contacts", "Camera", "Microphone", "Location", "Storage", "Internet"],
  "Telegram": ["Contacts", "Camera", "Microphone", "Location", "Storage", "Internet"],
  "Snapchat": ["Contacts", "Camera", "Microphone", "Location", "Storage", "Internet"],
  "Facebook": ["Contacts", "Camera", "Microphone", "Location", "Storage", "Internet"],
  "YouTube": ["Camera", "Microphone", "Location", "Storage", "Internet"],
  "Truecaller": ["SMS", "Contacts", "Location", "Storage", "Internet"],
  "Google Pay": ["SMS", "Contacts", "Camera", "Location", "Internet"],
  "PhonePe": ["SMS", "Contacts", "Camera", "Location", "Storage", "Internet"],
  "Paytm": ["SMS", "Contacts", "Camera", "Location", "Storage", "Internet"],
  "Zomato": ["SMS", "Contacts", "Camera", "Location", "Storage", "Internet"],
  "Swiggy": ["SMS", "Camera", "Location", "Storage", "Internet"],
  "Ola": ["SMS", "Contacts", "Camera", "Microphone", "Location", "Storage", "Internet"],
  "Uber": ["Contacts", "Camera", "Microphone", "Location", "Storage", "Internet"],
  "Spotify": ["Contacts", "Microphone", "Storage", "Internet"],
  "Netflix": ["Storage", "Internet"],
  "Amazon": ["SMS", "Contacts", "Camera", "Microphone", "Location", "Storage", "Internet"],
  "Flipkart": ["SMS", "Contacts", "Camera", "Location", "Storage", "Internet"],
  "Meesho": ["SMS", "Contacts", "Camera", "Location", "Storage", "Internet"],
  "Gmail": ["Contacts", "Camera", "Storage", "Internet"],
  "Chrome": ["Camera", "Microphone", "Location", "Storage", "Internet"],
  "Google Maps": ["Contacts", "Microphone", "Location", "Storage", "Internet"],
  "Free Fire": ["Microphone", "Storage", "Internet"],
  "BGMI": ["Microphone", "Storage", "Internet"],
  "Candy Crush": ["Contacts", "Storage", "Internet"],
  "ShareChat": ["Contacts", "Camera", "Microphone", "Location", "Storage", "Internet"],
  "MX TakaTak": ["Contacts", "Camera", "Microphone", "Location", "Storage", "Internet"],
  "JioCinema": ["Location", "Storage", "Internet"],
  "Hotstar": ["Location", "Storage", "Internet"],
  "Calculator": []
};

function analyze() {
  let appName = document.getElementById("appName").value;
  if (appName === "") appName = "This App";
  let boxes = document.querySelectorAll('input[type="checkbox"]:checked');
  let score = 0;
  let reasons = document.getElementById("reasons");
  reasons.innerHTML = "";
  boxes.forEach(box => {
    score += Number(box.value);
    let name = box.parentElement.innerText.trim();
    let text = "";
    if (name.includes("SMS")) text = "SMS: Can read your OTP and private messages";
    if (name.includes("Contacts")) text = "Contacts: Can see your friends and family numbers";
    if (name.includes("Camera")) text = "Camera: Can take photos and videos";
    if (name.includes("Microphone")) text = "Microphone: Can record your voice";
    if (name.includes("Location")) text = "Location: Can track where you go";
    if (name.includes("Storage")) text = "Storage: Can see your photos and files";
    if (name.includes("Internet")) text = "Internet: Can send your data online";
    let li = document.createElement("li");
    li.innerText = text;
    reasons.appendChild(li);
  });
  let percent = Math.round((score / 135) * 100);
  let result = document.getElementById("result");
  let bar = document.getElementById("bar");
  let tip = document.getElementById("tip");
  bar.style.width = percent + "%";
  if (score <= 20) {
    result.innerText = appName + " - Low Risk - " + percent + "%";
    result.style.color = "#22c55e";
    bar.style.background = "#22c55e";
    tip.innerText = "Safe: This app looks safe to use";
    tip.className = "safe-blink";
  } else if (score <= 50) {
    result.innerText = appName + " - Medium Risk - " + percent + "%";
    result.style.color = "#eab308";
    bar.style.background = "#eab308";
    tip.innerText = "Careful: Check why this app needs these permissions";
    tip.className = "careful-blink";
  } else {
    result.innerText = appName + " - High Risk - " + percent + "%";
    result.style.color = "#ef4444";
    bar.style.background = "#ef4444";
    tip.innerText = "🚨 Warning: Do not give all permissions to this app";
    tip.className = "warning-blink";
  }
}

function tickPermissions(permissions) {
  document.querySelectorAll('input[type="checkbox"]').forEach(function(box) {
    box.checked = permissions.some(function(p) {
      return box.parentElement.innerText.includes(p);
    });
  });
}

function selectApp(name, permissions) {
  document.getElementById("appName").value = name;
  tickPermissions(permissions);
  analyze();
}

function resetApp() {
  document.getElementById("appName").value = "";
  document.querySelectorAll('input[type="checkbox"]').forEach(function(box) {
    box.checked = false;
  });
  document.getElementById("result").innerText = "Waiting...";
  document.getElementById("bar").style.width = "0%";
  document.getElementById("reasons").innerHTML = "";
  let tip = document.getElementById("tip");
  tip.innerText = "Select permissions and click Analyze Risk to see your result here.";
  tip.className = "";
}

function findApp() {
  let typed = document.getElementById("appName").value.trim().toLowerCase().replace(/\s+/g, "");
  if (typed.length >= 3) {
    for (let app in appDatabase) {
      let key = app.toLowerCase().replace(/\s+/g, "");
      if (key === typed || key.startsWith(typed)) {
        tickPermissions(appDatabase[app]);
        break;
      }
    }
  }
  analyze();
}

let appInput = document.getElementById("appName");
let list = document.createElement("datalist");
list.id = "appList";
Object.keys(appDatabase).forEach(function(app) {
  let option = document.createElement("option");
  option.value = app;
  list.appendChild(option);
});
document.body.appendChild(list);
appInput.setAttribute("list", "appList");

document.querySelectorAll('input[type="checkbox"]').forEach(function(box) {
  box.addEventListener("change", analyze);
});
appInput.addEventListener("input", findApp);