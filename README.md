# permission_analyser# 🛡️ App Permission Risk Analyzer

A web app that shows how risky a mobile app’s permissions are, with a score, a risk level and simple explanations.

## ✨ Features
- Sign up, login and password reset (Firebase Authentication)
- Select 7 permissions: SMS, Contacts, Camera, Microphone, Location, Storage, Internet
- 30 built-in app presets that auto-tick permissions
- Low / Medium / High result with a progress bar, reasons and a safety tip
- Profile page with logout

## 📸 Preview
| Login | Home |
|---|---|
| ![Login](screenshots/login.png) | ![Home](screenshots/home.png) |

| High Risk | Medium Risk |
|---|---|
| ![High](screenshots/high.png) | ![Medium](screenshots/med.png) |

| Low Risk | Profile |
|---|---|
| ![Low](screenshots/low.png) | ![Profile](screenshots/profile.png) |

## 📊 Risk Scoring
| Permission | Points |
|---|---|
| SMS, Contacts | 30 each |
| Camera, Microphone, Location | 20 each |
| Storage | 10 |
| Internet | 5 |

Total score: **0–20 Low**, **21–50 Medium**, **above 50 High**. The percentage shown is score ÷ 135.

## 🧰 Tech Stack
HTML5 · CSS3 · JavaScript · Firebase Authentication

## 🚀 Run Locally
```bash
git clone https://github.com/yogitha-git-tech/permission_analyser.git
cd permission_analyser
```
Open the folder in VS Code, start **Live Server** and open `login.html`.

## ⚠️ Limitations
- App presets are a built-in list; permissions are not read from a real phone.
- The home page login check uses `localStorage`, so it is not a secure session check.

## 🔮 Future Scope
- Android app that reads installed app permissions
- Larger app database
- Saved analysis history

## 👩‍💻 Author
**Yogitha J**, M.A.M. College of Engineering and Technology
