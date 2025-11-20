const functions = require("firebase-functions");
const axios = require("axios");

// MTN MoMo sandbox credentials
const momoBaseUrl = "https://sandbox.momodeveloper.mtn.com";
const subscriptionKey = "5951cafc1bb14e4eb932fd1197b87b15"; // Sandbox Primary Key
const targetEnvironment = "sandbox";
const userId = "";   // Placeholder: fill with your API User UUID after creating API User
const apiKey = "";   // Placeholder: fill with your API Key after generating it

exports.momoRequestToPay = functions.https.onCall(async (data, context) => {
  const { amount, currency, phoneNumber, externalId, payerMessage, payeeNote } = data;

  // Placeholder response while API User and API Key are not yet created
  if (!userId || !apiKey) {
    return {
      success: false,
      message: "API User not created yet. Replace userId and apiKey after creating the API User."
    };
  }

  try {
    // 1️⃣ Get OAuth token
    /*
    const tokenRes = await axios.post(
      `${momoBaseUrl}/collection/token/`,
      {},
      {
        headers: {
          "Ocp-Apim-Subscription-Key": subscriptionKey,
          "Authorization": `Basic ${Buffer.from(`${userId}:${apiKey}`).toString("base64")}`,
        },
      }
    );
    const accessToken = tokenRes.data.access_token;

    // 2️⃣ Send request-to-pay
    const requestRes = await axios.post(
      `${momoBaseUrl}/collection/v1_0/requesttopay`,
      {
        amount,
        currency,
        externalId,
        payer: {
          partyIdType: "MSISDN",
          partyId: phoneNumber,
        },
        payerMessage,
        payeeNote,
      },
      {
        headers: {
          "Authorization": `Bearer ${accessToken}`,
          "X-Reference-Id": externalId, // unique per transaction
          "X-Target-Environment": targetEnvironment,
          "Ocp-Apim-Subscription-Key": subscriptionKey,
          "Content-Type": "application/json",
        },
      }
    );

    return { success: true, referenceId: externalId };
    */

  } catch (error) {
    console.error(error.response ? error.response.data : error);
    return { success: false, error: error.message };
  }
});
