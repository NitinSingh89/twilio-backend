// server.js
const express = require('express');
const cors = require('cors');
const { jwt: { AccessToken } } = require('twilio');
const VoiceResponse = AccessToken.VoiceGrant;

// अपनी Twilio क्रेडेंशियल्स यहाँ बदलें
const twilioAccountSid = 'ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'; // आपका Account SID
const twilioApiKey = 'SKxxxxxxxxxxxxxxxxxxxxxxxxxxxxx';     // आपकी API Key
const twilioApiSecret = 'your_api_secret';                 // आपका API Secret

// एक TwiML ऐप SID बनाएँ और उसे यहाँ डालें
// https://www.twilio.com/console/voice/twiml/apps
const twimlAppSid = 'APxxxxxxxxxxxxxxxxxxxxxxxxxxxxx';
const identity = 'react-native-user'; // उपयोगकर्ता की पहचान

const app = express();
app.use(cors());

app.get('/access-token', (req, res) => {
  const accessToken = new AccessToken(
    twilioAccountSid,
    twilioApiKey,
    twilioApiSecret,
    { identity: identity }
  );

  const grant = new VoiceResponse({
    outgoingApplicationSid: twimlAppSid,
  });
  accessToken.addGrant(grant);

  res.send(accessToken.toJwt());
});

app.listen(3000, () => {
  console.log('Access token server running on port 3000');
});