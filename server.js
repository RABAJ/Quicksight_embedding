const express = require('express');
const AWS = require('aws-sdk');
const cors = require('cors');

const app = express();
const port = 8080;

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Serve index.html for root route
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

const quicksight = new AWS.QuickSight({
  region: process.env.AWS_REGION,
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
});

const AWS_ACCOUNT_ID = process.env.AWS_ACCOUNT_ID;
// const DASHBOARD_ID = '0e3e703e-c8f9-45f9-abef-e04ebfb7dfd9';
// const DASHBOARD_ID = '2d5633f7-bf56-4162-a5a0-113ee9cb2a32';
const DASHBOARD_ID = '0a70d311-9d17-464f-855d-b6e50520c527';
const IDENTITY_TYPE = 'IAM';

app.get('/get-embed-url', async (req, res) => {
  try {
    const params = {
      AwsAccountId: AWS_ACCOUNT_ID,
      DashboardId: DASHBOARD_ID,
      IdentityType: IDENTITY_TYPE,
      SessionLifetimeInMinutes: 600,
      UndoRedoDisabled: true,
      ResetDisabled: true,
      Namespace: 'default',
    };

    const data = await quicksight.getDashboardEmbedUrl(params).promise();
    res.json({ 
      embedUrl: data.EmbedUrl,
      status: 'success',
      dashboardId: DASHBOARD_ID,
      accountId: AWS_ACCOUNT_ID
    });
  } catch (err) {
    console.error('Error getting embed URL:', err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, () => {
  console.log(`QuickSight embed URL server running on port ${port}`);
  console.log(`Node.js version: ${process.version}`);
});


