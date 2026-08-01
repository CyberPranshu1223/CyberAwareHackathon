const questions = [
  {
    id: 1,
    question: "You receive an email claiming to be from your bank asking for your OTP. What should you do?",
    options: [
      "Share the OTP immediately",
      "Verify the sender and never share the OTP",
      "Reply with your password",
      "Forward the email to friends"
    ],
    answer: 1,
    explanation: "Banks never ask for OTPs through email. Always use official banking channels."
  },

  {
    id: 2,
    question: "Which password is the strongest?",
    options: [
      "12345678",
      "password123",
      "Cyber@2026!Safe",
      "abcdef"
    ],
    answer: 2,
    explanation: "Strong passwords are long and include uppercase, lowercase, numbers, and special symbols."
  },

  {
    id: 3,
    question: "You find a free public Wi‑Fi network at a railway station. What is the safest option?",
    options: [
      "Use it for online banking",
      "Connect without checking anything",
      "Avoid sensitive activities or use a trusted VPN",
      "Share passwords over the network"
    ],
    answer: 2,
    explanation: "Public Wi‑Fi can be risky. Avoid sensitive activities such as banking unless you use a trusted VPN and secure connection."
  },

  {
    id: 4,
    question: "Someone calls pretending to be from your bank and asks for your OTP. What should you do?",
    options: [
      "Tell them the OTP",
      "Hang up and contact the bank using its official number",
      "Give your debit card PIN",
      "Share your password"
    ],
    answer: 1,
    explanation: "Never share OTPs over phone calls. Contact the bank through its official customer care number."
  },

  {
    id: 5,
    question: "You receive a QR code promising a free prize. What should you do?",
    options: [
      "Scan it immediately",
      "Verify the source and inspect the link before scanning",
      "Share it with friends",
      "Enter your bank details"
    ],
    answer: 1,
    explanation: "QR codes can lead to phishing or fraudulent websites. Always verify the source before scanning."
  },

  {
    id: 6,
    question: "Which of the following is an example of phishing?",
    options: [
      "A fake email asking for login details",
      "Installing Windows updates",
      "Charging your phone",
      "Restarting your computer"
    ],
    answer: 0,
    explanation: "Phishing tricks users into revealing confidential information such as passwords or OTPs."
  },

  {
    id: 7,
    question: "What should you do before downloading software?",
    options: [
      "Download from any random website",
      "Download only from trusted or official sources",
      "Disable antivirus first",
      "Ignore file permissions"
    ],
    answer: 1,
    explanation: "Downloading software from official or trusted sources reduces the risk of malware infection."
  },

  {
    id: 8,
    question: "What is Two‑Factor Authentication (2FA)?",
    options: [
      "Using two passwords",
      "Adding an extra verification step after entering your password",
      "Logging in from two devices",
      "Sharing your password with two people"
    ],
    answer: 1,
    explanation: "2FA adds an extra layer of security by requiring a second verification step in addition to your password."
  },

{
  id: 9,
  question: "What is the safest way to store passwords?",
  options: [
    "Write them on paper and keep it in public",
    "Use the same password everywhere",
    "Use a trusted password manager",
    "Save them in a social media draft"
  ],
  answer: 2,
  explanation: "A trusted password manager helps store strong, unique passwords securely."
},

{
  id: 10,
  question: "A website asks for your login details but the URL looks strange. What should you do?",
  options: [
    "Log in anyway",
    "Check the URL carefully and avoid suspicious sites",
    "Share the link with friends",
    "Disable browser security warnings"
  ],
  answer: 1,
  explanation: "Phishing websites often use fake or misspelled URLs to steal credentials."
},

{
  id: 11,
  question: "What should you do if your device is lost or stolen?",
  options: [
    "Ignore it",
    "Immediately lock the device and change important passwords",
    "Post your passwords online",
    "Wait for someone to return it"
  ],
  answer: 1,
  explanation: "Locking the device and changing passwords helps protect your accounts and data."
},

{
  id: 12,
  question: "Why are software updates important?",
  options: [
    "They only change the wallpaper",
    "They fix security vulnerabilities and bugs",
    "They make the device heavier",
    "They delete all your files"
  ],
  answer: 1,
  explanation: "Updates often include patches for security flaws that attackers may exploit."
},

{
  id: 13,
  question: "Which message is most likely a scam?",
  options: [
    "Your friend says hello",
    "Congratulations! You won ₹10,00,000. Click now!",
    "Your teacher shared homework",
    "Your library sent a reminder"
  ],
  answer: 1,
  explanation: "Messages promising unrealistic rewards are common scam techniques."
},

{
  id: 14,
  question: "What is social engineering?",
  options: [
    "Building a social media app",
    "Tricking people into revealing confidential information",
    "Repairing computers",
    "Designing websites"
  ],
  answer: 1,
  explanation: "Social engineering targets human behavior rather than technical weaknesses."
},

{
  id: 15,
  question: "Before posting a photo online, what should you check?",
  options: [
    "Whether it contains personal or location information",
    "Whether strangers can see sensitive details",
    "Privacy settings and visible information",
    "All of the above"
  ],
  answer: 3,
  explanation: "Photos can reveal location, identity, documents, or other sensitive information."
}
]