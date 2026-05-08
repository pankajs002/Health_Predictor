# CareConnect - Healthcare Support Portal

## Overview
🚀 Try the project here:
  https://pankajx002.github.io/Health_Predictor/

CareConnect is a web-based healthcare support platform that connects patients in need of medical assistance with dedicated volunteers. The platform uses intelligent automation to prioritize requests and match them with appropriate resources and volunteers.

## Features

### For Patients
- **Request Support**: Submit requests for various types of healthcare support including:
  - Medical Funds
  - Blood Requirements
  - Medical Consultation
  - Other urgent needs
- **Urgency Levels**: Categorize requests as Low, Medium, or High priority
- **Automated Response**: Receive instant feedback based on request urgency and type
- **Detailed Description**: Provide context about their situation for better assistance

### For Volunteers
- **Easy Registration**: Sign up as a volunteer with your available skills
- **Skill Categories**: Register as:
  - Doctor
  - Nurse
  - Driver
  - Fundraising Specialist
  - General Volunteer
- **Location-Based Matching**: Specify your location to connect with nearby patients in need

### AI/Automation Features
- Intelligent request prioritization based on urgency levels
- Automated notifications for high-priority cases (2-hour response target)
- Specialized handling for emergency requests (blood requirements, critical consultations)
- Smart volunteer task assignment based on skill set

## Project Structure

```
AI_Health_predictor/
├── index.html      # Main HTML structure
├── style.css       # Styling and layout
├── script.js       # Functionality and AI logic
└── README.md       # This file
```

## Technical Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Styling**: Custom CSS with responsive design
- **Logic**: Client-side JavaScript with automation rules

## How to Use

1. Open `index.html` in your web browser
2. Choose your role:
   - **Request Support**: If you need healthcare assistance
   - **Become Volunteer**: If you want to help others
3. Fill out the required information
4. Submit your request/registration
5. Receive immediate confirmation and next steps

## Key Components

### Patient Request Form
- Collects personal information (name, email, phone)
- Support type selection
- Urgency level indicator
- Detailed situation description

### Volunteer Registration Form
- Personal information collection
- Skill set selection
- Location information

### Response System
- Real-time feedback messages
- Priority-based responses
- Specialized messages for different support types

## Automation Logic

The platform includes intelligent routing:
- **High Priority Requests**: Triggers immediate team notification (2-hour response)
- **Blood Requests**: Notifies nearby blood banks
- **Consultation Requests**: Connects with medical volunteers within 24 hours
- **Standard Requests**: Routed to general support team

## Future Enhancements

- Backend database integration
- Real-time volunteer matching algorithm
- Payment gateway for medical funds
- Notification system (email/SMS)
- User dashboard and request tracking
- Location-based services
- Rating and review system

## Installation

No installation required! Simply open `index.html` in any modern web browser.

## Browser Compatibility

Works on all modern browsers supporting:
- HTML5
- CSS3
- ES6 JavaScript

## Contributing

To contribute to CareConnect, please follow these guidelines:
1. Test functionality thoroughly
2. Maintain code clarity and comments
3. Ensure responsive design

## License

This project is part of the AI Health Predictor initiative.

## Support

For issues or questions about CareConnect, please create an issue in the project repository.

---

**Built with ❤️ for healthcare support and community assistance**
