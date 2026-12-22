---
#icon: material/folder-open-outline
icon: material/medal
---

# Mission 1: Ask Control Hub about your voice flow from Visual Studio Code

**<details><summary>What you will connect <span style="color: orange;"></span></summary>**

Visual Studio Code needs two connections:

1. **Webex Contact Center MCP** is the tool connection. A Webex token, generated for that server, lets Visual Studio Code read your entry point, dial number, and voice flow.
2. **OpenRouter** is the language model. You will paste the OpenRouter API key from your credentials file, the same key used for Autonomous AI Mission 8. **GPT6-Luna** reads your question, calls the Contact Center tools, and writes the answer.

## </details>

## Feature Description

By connecting Visual Studio Code to the Webex Contact Center MCP server and configuring a large language model (LLM), you can interact with your tenant using natural language. The AI client uses the available MCP tools to carry out your requests, whether you’re reviewing existing configurations, making changes, or creating new ones.
<br>
<br>
Work through these tasks:

1. **Task 1:** Review how the Webex Contact Center MCP server is enabled in Control Hub. <span style="color: red;">[Read Only]</span>
2. **Task 2:** Connect the Webex Contact Center MCP server to Visual Studio Code.
3. **Task 3:** Connect the OpenRouter token to Visual Studio Code.
4. **Task 4:** Ask Chat what it can do, look up your entry point, add a note, and confirm the note in Control Hub.

---

## Build

### (<span style="color: red;"><strong>Read Only</strong></span>) Task 1. Enable Contact Center MCP server in Collaboration Hub

(<span style="color: red;"><strong>Read Only</strong></span>) As you all share one tenant for this lab, this configuration is already prebuilt. Just read through the steps below:

1. (<span style="color: red;"><strong>Read Only</strong></span>) Go to [Collaboration Control Hub](https://admin.webex.com){:target="_blank"}. Open **Apps**, then **Agentic Apps**, and select the **Webex** tab. Open the Webex Contact Center MCP server. This MCP server is availabe out of the box for every tenant. 
   ![Profiles](../graphics/Lab1_AI_Agent/22.1.png)

2. (<span style="color: red;"><strong>Read Only</strong></span>) Select **Allowed for all users** and click **Save**.
   ![Profiles](../graphics/Lab1_AI_Agent/22.2.png)

3. (<span style="color: red;"><strong>Read Only</strong></span>) Open that server, select the **Tools** tab, and enable the tools you need. 
   ![Profiles](../graphics/Lab1_AI_Agent/22.3.png)

### Task 2. Connect Webex Contact Center MCP to Visual Studio Code app. 

Your task is to create a Webex token for the Contact Center MCP server and add that server in `.vscode/mcp.json`.

1. Open **File Explorer**. On the Desktop, create a folder named **AIAdmin** on Desktp directory.
   ![Profiles](../graphics/Lab1_AI_Agent/22.4.png)
   
2. In **AIAdmin**, create a folder named `.vscode`. To keep the leading dot, type **<copy>.vscode.</copy>** as the folder name and press Enter. Windows removes the last dot and leaves `.vscode`.

    In that folder, create **mcp.json** and save it with this configuration. The server URL is the same for everyone in this lab. If you build this in a different data center, the URL is different. Sign in and copy the server URL from the [Contact Center MCP Server](https://developer.webex.com/mcp/docs/contact-center-mcp-server){:target="_blank"} page.

    ``` json
    {
      "servers": {
        "wxcc": {
          "type": "stdio",
          "command": "npx",
          "args": [
            "-y",
            "mcp-remote",
            "https://agentic-server-platform.produs1.ciscoccservice.com/mcp/webex-contactcenter",
            "--header",
            "Authorization: Bearer PASTE_YOUR_WEBEX_MCP_TOKEN"
          ]
        }
      }
    }
    ```

3. Sign in to [developer.webex.com](https://developer.webex.com/){:target="_blank"} with your admin credentials.

4. In the top right corner, click your avatar and select **Webex Agentic MCP App token**.

5. Under **Generate token**, click **Generate now**. Select the **Contact Center MCP** server. Each server needs its own token.

6. Copy the token when it is shown. You cannot open it again later. Generate it during this mission. Keep it out of chat and screenshots.

7. Open **mcp.json** and replace **PASTE_YOUR_WEBEX_MCP_TOKEN** with the token you copied. Keep the word **Bearer** and one space before the token. Save the file.

8. Chat does not read the organization ID from `mcp.json`. If it guesses, it decodes the token and Contact Center returns **403 Access denied**. The characters before `_P0A1_` in the token are not the organization ID.

    In **AIAdmin**, create a folder named `.github`. Type **<copy>.github.</copy>** and press Enter. Windows removes the last dot and leaves `.github`.

    In that folder, create **copilot-instructions.md** and paste the block below. Visual Studio Code adds this file to every Chat request in the folder. The organization ID below is the shared lab tenant.

    ``` markdown
    Use the wxcc MCP server for Webex Contact Center questions.

    Organization ID: e56f00d4-98d8-4b62-a165-d05a41243d98

    Pass this exact value as orgId or org_id on every Contact Center tool call.
    Do not decode the access token. The characters before _P0A1_ are not the organization ID.
    Do not delete configuration. This tenant is shared by the whole lab.
    ```

9. Open **Visual Studio Code**. Select **File > Open Folder** and choose the **AIAdmin** folder. This opens a new workspace. You should see `.vscode/mcp.json` and `.github/copilot-instructions.md` in the Explorer, and **wxcc** under MCP servers.

10. If **wxcc** is not listed yet, open the Command Palette with **Ctrl+Shift+P** and select **Developer: Reload Window**.

11. Open the Command Palette and select **MCP: List Servers**. Click **wxcc**, then click **Start Server**. Trust the server if Visual Studio Code asks.

12. The Output view should open. If it does not, select **View > Output**. A successful connection reports that tools were discovered, and the server is also attached in Chat.

    If Output says **You don't have access to this MCP server yet**, stop and ask a proctor. The server is not allowed yet, or its tools are still disabled.

### Task 3. Connect the OpenRouter token to Visual Studio Code

The MCP server is only the tool layer. OpenRouter supplies the model that chooses a tool and writes the answer. You will choose the model in Task 4. Do not send a Chat message yet.

1. Open the Command Palette with **Ctrl+Shift+P** and run **Chat: Manage Language Models**.

2. Select **Add Models**, then select **OpenRouter**. This adds the OpenRouter models.

3. Paste the OpenRouter API key from your credentials file. It is the same key you entered in Mission 8, Task 3. Save or confirm the dialog.

4. **OpenRouter** appears in the language-model list with its models. Leave this screen. The model you will use is selected in Chat, in the next task.

### Task 4. Ask about your entry point and add a note

Your entry point **<copy><w class="attendee"></w>\_2000_Channel</copy>** already exists. In the prompts below, replace **ATTENDEE_ID** with your Attendee ID. For Attendee ID 177, the name is **177_2000_Channel**.

The note is the entry point **Description**. Chat can read it and update it. The update must keep every other setting. This tenant is shared, so the only change is the description on your own entry point.

1. Open **Chat**. In the model picker, select **<copy>GPT6-Luna</copy>** (`openai/gpt-6-luna`). Confirm **wxcc** is started.

    <span style="color: red;">**IMPORTANT.**</span> Select this model. It keeps token use low for this lab, so the group does not run out of the shared OpenRouter limit while working on this mission. Do not leave another model selected.

2. Send:

    ``` text
    Reply with exactly: OpenRouter is connected.
    ```

    The reply should be **OpenRouter is connected.** The wording can vary slightly. A successful reply means the OpenRouter key and **GPT6-Luna** are accepted.

3. Send the three prompts below, one at a time. Wait for each answer before you send the next. Replace **ATTENDEE_ID** in the second and third prompts.

    ``` text
    Describe your Contact Center capabilities.
    Organization ID: e56f00d4-98d8-4b62-a165-d05a41243d98
    Use this organization ID for orgId and org_id. Do not decode the token.
    ```

    ``` text
    What is the configuration related to ATTENDEE_ID_2000_Channel?
    Use the same organization ID. Do not change or delete anything.
    ```

    The answer should name your entry point **<copy><w class="attendee"></w>\_2000_Channel</copy>**. It may also name the routing flow **<copy>AutonomousAI_Flow_2000_<w class="attendee"></w></copy>** and the queue **<copy><w class="attendee"></w>\_2000_Voice_Queue</copy>**. If it names another attendee's entry point, tell Chat to search again with your Attendee ID only.

    ``` text
    Add a note to ATTENDEE_ID_2000_Channel that this is the entry point for the user with ID ATTENDEE_ID.
    Change only the description. Keep every other setting on this entry point.
    Do not delete anything, and do not change any other entry point.
    ```

4. When Visual Studio Code asks to run a tool, read the tool name and the entry point name first. Click **Allow in this Session** for a read, and for an update that changes only the description of **your** entry point. Click **Reject** if the tool would delete anything, create an entry point, or edit someone else's entry point.

5. Check the change in Control Hub. Open [Collaboration Control Hub](https://admin.webex.com){:target="_blank"}, go to **Contact Center**, and open the entry point **<copy><w class="attendee"></w>\_2000_Channel</copy>**. The **Description** should read: **Entry point for the user with ID <w class="attendee"></w>**. If the description is still empty, ask Chat to update that same entry point again and then refresh the page.

### What you completed

- Connected the **Webex Contact Center MCP** server in `.vscode/mcp.json` with a token generated for that server.
- Told Chat the shared organization ID in `.github/copilot-instructions.md`, so it does not decode one from the token.
- Connected the Mission 8 **OpenRouter** API key and selected **GPT6-Luna**.
- Asked Chat for its Contact Center capabilities, looked up your entry point, added a description note, and confirmed that note in Control Hub.

<p style="text-align:center"><strong>Congratulations, you have officially completed this mission! 🎉🎉 </strong></p>
