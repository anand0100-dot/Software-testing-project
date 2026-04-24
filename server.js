const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/create-bug", async (req, res) => {
  const { summary, description } = req.body;

  try {
    const response = await axios.post(
      "https://anand0100.atlassian.net/rest/api/3/issue",
      {
        fields: {
          project: { key: "SCRUM" }, // ✅ correct project key

          summary: summary || "Test issue from app",

          // ✅ ADF format (important fix)
          description: {
            type: "doc",
            version: 1,
            content: [
              {
                type: "paragraph",
                content: [
                  {
                    type: "text",
                    text: description || "Created via API"
                  }
                ]
              }
            ]
          },

          issuetype: { name: "Task" } // ✅ safe issue type
        }
      },
      {
        auth: {
          username: "at063620@gmail.com",   // ⚠️ put your Jira email
          password: "ATATT3xFfGF0LwDi1LE4MVug5F1nJPVt3KF3kkC4-Hu8F7Zj8J5uCF4FtNB0uH65nkzJLVsklw24n_NIH-xActNHTXbgM4le8hAi2L0FUu2ziFiPxDNbwMaecMIq5YT52nNoxndMwAa7hkitDamlfr4uhBdl_cuT3F-keWqp6IZHddV3p33mIkU=707C68C0"      // ⚠️ put your new token
        },
        headers: {
          "Content-Type": "application/json"
        }
      }
    );

    res.json({ issueKey: response.data.key });

  } catch (error) {
    console.log("FULL ERROR 👉", JSON.stringify(error.response?.data, null, 2));
    res.status(500).send("Error creating Jira bug");
  }
});

app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});
