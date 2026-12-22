---
#icon: material/folder-open-outline
icon: material/medal
---

# Mission 9: Ask Control Hub about your voice flow from Visual Studio Code

**<details><summary>What you will connect <span style="color: orange;"></span></summary>**

Visual Studio Code will use two different connections:

1. **OpenRouter** is the language model. You will paste the same OpenRouter API key you used in Mission 8. Visual Studio Code sends your questions to **GPT6-Luna** through that key.
2. **Webex Contact Center MCP** is the tool connection. It uses a **Webex Client Identity Token (WCIT)** from the Webex Developer Portal, not the OpenRouter key. The model calls Contact Center tools on your behalf and returns the answer in plain language.

Keep both values out of chat prompts, screenshots, and files you share. This mission is **read only**. The lab tenant is shared. Do not create, change, delete, or publish Contact Center configuration from Visual Studio Code.

## </details>

## Feature Description

Visual Studio Code is already installed on the lab PC. Complete Mission 8 first so your credentials file contains the OpenRouter API key.

Work through these tasks in order:

1. **Task 1:** Connect the OpenRouter token to Visual Studio Code.
2. **Task 2:** Connect the Webex Contact Center MCP server to Visual Studio Code.
3. **Task 3:** Ask, in plain language, for the voice flow configuration related to your number.

Reference pages, if a screen does not match this guide:

- [Bring your own language model key in Visual Studio Code](https://code.visualstudio.com/docs/agent-customization/model-providers){:target="_blank"}
- [OpenRouter with GitHub Copilot](https://openrouter.ai/docs/cookbook/coding-agents/github-copilot-byok){:target="_blank"}
- [Webex Contact Center MCP Server](https://developer.webex.com/mcp/docs/contact-center-mcp-server){:target="_blank"}
- [Connect Visual Studio Code to a Webex MCP server](https://developer.webex.com/mcp/docs/webex-agentic-mcp-servers-vscode){:target="_blank"}

---

## Build

### Task 1. Connect the OpenRouter token to Visual Studio Code

Your task is to add **GPT6-Luna** to Visual Studio Code chat with the OpenRouter API key from your credentials file.

1. Open **Visual Studio Code**. Do not install it again.

2. If Chat asks you to sign in to GitHub, sign in and return to Visual Studio Code. If you are already signed in, continue.

3. Open **Settings** with **Ctrl+,**. Search for **<copy>byokModels</copy>**. Enable **chat.agentHost.byokModels.enabled** (BYOK models in the agent host).

4. Open the Command Palette with **Ctrl+Shift+P** and run **Chat: Manage Language Models**.

5. Select **Add Models**, then select **Custom Endpoint**.

6. Use these values:

    > Group name: **<copy>OpenRouter</copy>**
    >
    > Display name: **<copy>GPT6-Luna</copy>**
    >
    > API key: the OpenRouter API key from your credentials file (the same key you entered in Mission 8, Task 3)
    >
    > API type: **Responses**

7. Visual Studio Code opens `chatLanguageModels.json`. Keep the `apiKey` value that Visual Studio Code generated, and match the rest of the file to the shape below. Then save the file.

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
            "vision": false,
            "maxInputTokens": 128000,
            "maxOutputTokens": 16000,
            "statefulResponses": false
          }
        ]
      }
    ]
    ```

    Leave `statefulResponses` set to **false**. OpenRouter answers each request on its own, so Visual Studio Code must send the full conversation, including tool results, on the next request. That is what lets the lookup in Task 3 continue after the first tool call.

    Keep the API key out of this file. If the generated `apiKey` line uses a different input name, keep that generated line. If a raw key is already in the file, remove it and leave the generated input reference in place.

8. Open the Chat view. In the model picker, select **GPT6-Luna**. If it is missing, run **Developer: Reload Window** from the Command Palette and check the picker again.

9. Send this message:

    ``` text
    Reply with exactly: OpenRouter is connected.
    ```

    The reply must be **OpenRouter is connected.** If the request fails, compare the API key, the model id **<copy>openai/gpt-6-luna</copy>**, and the URL **<copy>https://openrouter.ai/api/v1/responses</copy>** with Mission 8 before you continue.

### Task 2. Connect Webex Contact Center to Visual Studio Code

**<details><summary>What is the Webex Contact Center MCP server? <span style="color: orange;"></span></summary>**

The Webex Contact Center MCP server lets an AI client read Contact Center configuration through tools, including flows, entry points, and dial numbers. Visual Studio Code does not talk to Control Hub by itself. GPT6-Luna decides which read tool to call, and the MCP server runs that call with your Webex identity.

## </details>

The proctor has already allowed the Webex Contact Center MCP server and left only read tools enabled. Do not change that app in Control Hub. If the server is missing when you connect, ask a proctor.

1. Open the [Webex Contact Center MCP Server](https://developer.webex.com/mcp/docs/contact-center-mcp-server){:target="_blank"} page and sign in with your admin credentials.

2. Copy the **Server URL** shown on the page after you sign in. Use that regional URL for the rest of this task.

3. On that page, select **VS Code**.

4. Generate a **WCIT** token. Copy it when it is shown. This token starts with permission to connect to the MCP platform. When a tool needs Contact Center read access, Visual Studio Code asks you to approve that extra access. Do not paste this token into Chat.

5. In the install form, set:

    > Server name: **<copy>wxcc</copy>**
    >
    > Server URL: the URL you copied in step 2
    >
    > WCIT token: the token you generated in step 4

    Click **Install** for **VS Code** and allow the browser to open Visual Studio Code.

6. In Visual Studio Code, start the server. Use either of these paths:

    - Select **Manage** on the new server, then **Start Server**.
    - Or open the Command Palette, run **MCP: List Servers**, select **wxcc**, and select **Start Server**.

    If Visual Studio Code asks you to trust the server, trust it for this lab session.

7. Confirm the server is running and that read tools are available. You should see tools such as **wxcc-view-config** and **wxcc-list-flows**. Write tools are disabled for this lab. If a consent prompt appears, approve read access only. If a tool is offered that creates, updates, or deletes configuration, reject it and tell a proctor.

    If the Install button does not add the server, run **MCP: Add Server** from the Command Palette. Choose **HTTP**, paste the Server URL, and use the server id **<copy>wxcc</copy>**. When Visual Studio Code asks for authentication, provide the WCIT as the bearer token through that prompt. Do not save the token in a file you will copy or commit.

### Task 3. Ask for the voice flow related to your number

Your task is to ask GPT6-Luna, in plain language, for the voice flow tied to your support number, then check the answer against the configuration from Mission 2.

1. In Chat, confirm the selected model is still **GPT6-Luna** and that the **wxcc** server is running.

2. Keep tool confirmation turned on. Approve a tool call only when its name is a read tool and the arguments mention your own number, entry point, or flow. Reject any call that creates, updates, deletes, or publishes configuration.

3. From your credentials file, copy the support number assigned to your entry point **<copy><w class="attendee"></w>\_2000_Channel</copy>**. Paste the prompt below into Chat and replace the number placeholder with that support number.

    ``` text
    List me the voice flow configuration that is related to my number PASTE_YOUR_SUPPORT_NUMBER.
    My entry point is ATTENDEE_ID_2000_Channel.
    My flow name is AutonomousAI_Flow_2000_ATTENDEE_ID.
    Use only read-only Webex Contact Center tools.
    Show the dial number, the entry point or channel name, the routing flow name, and the queue name if the flow includes one.
    Do not create, change, delete, or publish anything.
    If a tool would write configuration, stop and tell me instead of calling it.
    ```

4. Review the tool calls before you approve them. A correct lookup uses read tools to find the dial number, the entry point, and the flow. It does not need to change Control Hub.

5. Compare the answer with your configuration from Mission 2:

    > Entry point: **<copy><w class="attendee"></w>\_2000_Channel</copy>**
    >
    > Routing flow: **<copy>AutonomousAI_Flow_2000_<w class="attendee"></w></copy>**
    >
    > Queue: **<copy><w class="attendee"></w>\_2000_Voice_Queue</copy>**

    The support number in the answer must be the number you pasted. The names must be yours, not another attendee's. If the reply names a different flow, tell Chat to search again with your Attendee ID only and not to change anything.

### What you completed

- Connected the Mission 8 **OpenRouter** API key to Visual Studio Code and selected **GPT6-Luna**.
- Connected the **Webex Contact Center MCP** server with a Webex WCIT token.
- Asked in plain language for the voice flow configuration related to your number, and checked that the answer matches your entry point, flow, and queue.

<p style="text-align:center"><strong>Congratulations, you have officially completed this mission! 🎉🎉 </strong></p>
