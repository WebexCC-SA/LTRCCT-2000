---
#icon: material/folder-open-outline
icon: material/medal
---

# Mission 1: Ask Control Hub about your voice flow from Visual Studio Code

**<details><summary>What you will connect <span style="color: orange;"></span></summary>**

Visual Studio Code needs two connections:

1. **Webex Contact Center MCP** is the tool connection. A Webex token, generated for that server, lets Visual Studio Code read your entry point, dial number, and voice flow.
2. **OpenRouter** is the language model. You will paste the OpenRouter API key from your credentials file, the same key used for Autonomous AI Mission 8. **GPT6-Luna** reads your question, calls the Contact Center tools, and writes the answer.

The OpenRouter key does not log in to Webex. The Webex token does not call the model.

## </details>

## Feature Description

Visual Studio Code is already installed. Your credentials file already contains the OpenRouter API key.

This mission follows the same Visual Studio Code connection that is used in [LAB-31123, Lab 1](https://webexcc-sa.github.io/LAB-31123/lab1_webex-mcp-in-ide/){:target="_blank"}. That lab uses an OpenAI key. This mission uses your **OpenRouter** key instead.

Work through these tasks in order:

1. **Task 1:** Connect the Webex Contact Center MCP server to Visual Studio Code.
2. **Task 2:** Connect the OpenRouter token to Visual Studio Code.
3. **Task 3:** Ask, in plain language, for the voice flow configuration related to your number.

---

## Proctor setup

<span style="color: red;">**Students skip this section.**</span> The proctor completes it once for the shared organization. Do not change **Agentic Apps** during the mission.

Allowing the app is not enough. Until the read tools are enabled, Visual Studio Code fails with **You don't have access to this MCP server yet**.

1. Go to [Collaboration Control Hub](https://admin.webex.com){:target="_blank"}. Open **Apps**, then **Agentic Apps**, and select the **Webex** tab.

2. Open the **Webex Contact Center MCP** server. On **General**, select **Allowed for all users** and click **Save**. Leave the **Contact Center Operation** server unchanged.

3. Open the **Tools** tab. Enable only these tools:

    - **View Config** (`wxcc-view-config`)
    - **List Flows** (`wxcc-list-flows`)
    - **Get Flow** (`wxcc-get-flow`)

4. Leave every other tool disabled. These five can change or delete the lab, so they stay off:

    - **Admin Config** (`wxcc-admin-config`)
    - **Create Flow** (`wxcc-create-flow`)
    - **Save Flow Draft** (`wxcc-save-flow-draft`)
    - **Patch Flow Draft** (`wxcc-patch-flow-draft`)
    - **Realtime** (`wxcc-realtime`)

5. Click **Save** if the page shows it. Disabled tools are hidden from Visual Studio Code.

---

## Build

### Task 1. Connect Webex Contact Center to Visual Studio Code

Your task is to create a Webex token for the Contact Center MCP server and add that server in `.vscode/mcp.json`.

1. In Visual Studio Code, select **File > Open Folder**. Create a folder named **AIAdmin** on the Desktop and open it.

2. Sign in to [developer.webex.com](https://developer.webex.com/){:target="_blank"} with your admin credentials.

3. Open the [Contact Center MCP Server](https://developer.webex.com/mcp/docs/contact-center-mcp-server){:target="_blank"} page. Copy the **Server URL** shown after you sign in. The Contact Center URL is specific to your tenant.

4. In the top right corner, click your avatar and select **Webex Agentic MCP App token**.

5. Under **Generate token**, click **Generate now**. Select the **Contact Center MCP** server. Each server needs its own token.

6. Copy the token when it is shown. You cannot open it again later. Generate it during this mission. Keep it out of chat and screenshots.

7. In the AIAdmin folder, create `.vscode/mcp.json`. Paste the block below. Replace the server URL and the token, then save the file.

    ``` json
    {
      "servers": {
        "wxcc": {
          "type": "stdio",
          "command": "npx",
          "args": [
            "-y",
            "mcp-remote",
            "PASTE_THE_CONTACT_CENTER_MCP_SERVER_URL",
            "--header",
            "Authorization: Bearer PASTE_YOUR_WEBEX_MCP_TOKEN"
          ]
        }
      }
    }
    ```

8. Open the Command Palette with **Ctrl+Shift+P** and select **Developer: Reload Window**.

9. Open the Command Palette again and select **MCP: List Servers**. Click **wxcc**, then click **Start Server**. Trust the server if Visual Studio Code asks.

10. The Output view should open. If it does not, select **View > Output**. A successful connection reports that tools were discovered, and the server is also attached in Chat. You should see **wxcc-view-config**, **wxcc-list-flows**, and **wxcc-get-flow**.

    If Output says **You don't have access to this MCP server yet**, stop and ask a proctor. The Tools tab in the proctor setup is still missing those three tools.

### Task 2. Connect the OpenRouter token to Visual Studio Code

The MCP server is only the tool layer. **GPT6-Luna**, reached through OpenRouter, is the model that chooses a tool and writes the answer.

1. Open the Command Palette with **Ctrl+Shift+P** and run **Chat: Manage Language Models**.

2. Select **Add Models**, then select **Custom Endpoint**. The other lab selects **OpenAI** here. This mission uses the OpenRouter key from your credentials file, so **Custom Endpoint** is the provider that accepts it.

3. Use these values:

    > Group name: **<copy>OpenRouter</copy>**
    >
    > Display name: **<copy>GPT6-Luna</copy>**
    >
    > API key: the OpenRouter API key from your credentials file (the same key you entered in Mission 8, Task 3)
    >
    > API type: **Responses**

4. Visual Studio Code opens `chatLanguageModels.json`. Keep the `apiKey` line it generated, set the model as below, and save.

    ``` json
    [
      {
        "name": "OpenRouter",
        "vendor": "customendpoint",
        "apiKey": "${input:openrouterApiKey}",
        "apiType": "responses",
        "models": [
          {
            "id": "openai/gpt-6-luna",
            "name": "GPT6-Luna",
            "url": "https://openrouter.ai/api/v1/responses",
            "apiType": "responses",
            "toolCalling": true,
            "maxInputTokens": 128000,
            "maxOutputTokens": 16000,
            "statefulResponses": false
          }
        ]
      }
    ]
    ```

    Leave `statefulResponses` set to **false**. OpenRouter does not keep the previous response, and the voice-flow lookup needs the tool result sent back with the next request. If the generated `apiKey` name differs, keep the generated line. Keep the raw API key out of this file.

5. In the Chat model picker, select **GPT6-Luna**. If it is missing, search Settings for **<copy>byokModels</copy>**, enable **chat.agentHost.byokModels.enabled**, run **Developer: Reload Window**, and select the model again.

6. Send:

    ``` text
    Reply with exactly: OpenRouter is connected.
    ```

    The reply should be **OpenRouter is connected.** The wording can vary slightly. A successful reply means the OpenRouter key and **<copy>openai/gpt-6-luna</copy>** are accepted.

### Task 3. Ask for the voice flow related to your number

1. In Chat, confirm the model is **GPT6-Luna** and that **wxcc** is started.

2. From your credentials file, copy the support number for **<copy><w class="attendee"></w>\_2000_Channel</copy>**. Paste the prompt below and replace the number placeholder.

    ``` text
    List me the voice flow configuration that is related to my number PASTE_YOUR_SUPPORT_NUMBER.
    My entry point is ATTENDEE_ID_2000_Channel.
    My flow name is AutonomousAI_Flow_2000_ATTENDEE_ID.
    Show the dial number, the entry point or channel name, the routing flow name, and the queue name if the flow includes one.
    Use only read tools. Do not create, change, delete, or publish anything.
    ```

3. When Visual Studio Code asks to run a tool, read the tool name first. For **wxcc-view-config**, **wxcc-list-flows**, or **wxcc-get-flow**, click **Allow in this Session**. Reject any other tool and tell a proctor.

4. Compare the answer with Mission 2:

    > Entry point: **<copy><w class="attendee"></w>\_2000_Channel</copy>**
    >
    > Routing flow: **<copy>AutonomousAI_Flow_2000_<w class="attendee"></w></copy>**
    >
    > Queue: **<copy><w class="attendee"></w>\_2000_Voice_Queue</copy>**

    The number in the answer must be the number you pasted, and the names must include your Attendee ID. If the reply names another attendee's flow, tell Chat to search again with your Attendee ID only.

### What you completed

- Connected the **Webex Contact Center MCP** server in `.vscode/mcp.json` with a token generated for that server.
- Connected the Mission 8 **OpenRouter** API key and selected **GPT6-Luna**.
- Asked in plain language for the voice flow related to your number, and checked the entry point, flow, and queue.

<p style="text-align:center"><strong>Congratulations, you have officially completed this mission! 🎉🎉 </strong></p>
