const {
  GoogleGenerativeAI,
} = require(
  "@google/generative-ai"
);

const genAI =
  new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
  );

async function generateTripPlan(
  destination,
  days,
  budget,
  interests
) {

  const model =
    genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

  const prompt = `
Generate travel plan in JSON.

Destination: ${destination}
Days: ${days}
Budget: ${budget}
Interests: ${interests}

Return JSON only.

{
 "itinerary":[
   {
     "day":1,
     "activities":[]
   }
 ],
 "budget":{
   "flights":"",
   "accommodation":"",
   "food":"",
   "activities":"",
   "total":""
 },
 "hotels":[
   {
      "name":"",
      "type":""
   }
 ]
}
`;

  const result =
    await model.generateContent(
      prompt
    );

  return result.response.text();
}

module.exports = {
  generateTripPlan,
};