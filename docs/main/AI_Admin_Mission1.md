---
#icon: material/folder-open-outline
icon: material/medal
---

# Mission 1: Configure Visual Studio Code with WxCC MCP and LLM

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

1. (<span style="color: red;"><strong>Read Only</strong></span>) Go to [Collaboration Control Hub](https://admin.webex.com){:target="_blank"}. Open **Apps**, then **Agentic Apps**, and select the **Webex** tab. Open the Webex Contact Center MCP server. This MCP server is available out of the box for every tenant. 
   ![Profiles](../graphics/Lab1_AI_Agent/22.1.png)

2. (<span style="color: red;"><strong>Read Only</strong></span>) Select **Allowed for all users** and click **Save**.
   ![Profiles](../graphics/Lab1_AI_Agent/22.2.png)

3. (<span style="color: red;"><strong>Read Only</strong></span>) Open that server, select the **Tools** tab, and enable the tools you need. 
   ![Profiles](../graphics/Lab1_AI_Agent/22.3.png)

### Task 2. Connect Webex Contact Center MCP to Visual Studio Code app. 

Your task is to create a Webex token for the Contact Center MCP server and add that server in `.vscode/mcp.json`.

1. Open **File Explorer**. On the Desktop, create a folder named **AIAdmin**.
   ![Profiles](../graphics/Lab1_AI_Agent/22.4.png)
   
2. In **AIAdmin**, create a folder named `.vscode`. To keep the leading dot, type **<copy>.vscode</copy>** as the folder name and press Enter. 
   ![Profiles](../graphics/Lab1_AI_Agent/22.5.png)
3. In that folder, create a file with name **mcp.json**
   ![Profiles](../graphics/Lab1_AI_Agent/22.6.gif)
4. Open the file and save it with this configuration. The server URL is the same for everyone in this lab. If you build this in a different data center, the URL is different. For your reference, check the [Contact Center MCP Server](https://developer.webex.com/mcp/docs/contact-center-mcp-server){:target="_blank"} documentation page.
    
    ``` json
    {
      "servers": {
        "wxcc": {
          "type": "http",
          "url": "https://agentic-server-platform.produs1.ciscoccservice.com/mcp/webex-contactcenter",
          "headers": {
            "Authorization": "Bearer PASTE_YOUR_WEBEX_MCP_TOKEN"
          }
        }
      }
    }
    ```
   ![Profiles](../graphics/Lab1_AI_Agent/22.7.gif)

5. Sign in to [developer.webex.com](https://developer.webex.com/){:target="_blank"} with your admin credentials.

6. In the top right corner, click your avatar and select **Webex Agentic MCP App token**.
   ![Profiles](../graphics/Lab1_AI_Agent/22.8.png)
7. Under **Generate token**, click **Generate now**. Provide a name as WxCC_MCP, select the **Contact Center MCP** server. Each server needs its own token. Then click **Create token**.
   ![Profiles](../graphics/Lab1_AI_Agent/22.9.png)
8. Copy the token when it is shown. Don't close this window. In the next step you will paste this token into the MCP configuration file.
   ![Profiles](../graphics/Lab1_AI_Agent/22.10.png)
9. Open **mcp.json** and replace **PASTE_YOUR_WEBEX_MCP_TOKEN** with the token you copied. Keep the word **Bearer** and one space before the token. Save the file.
   ![Profiles](../graphics/Lab1_AI_Agent/22.11.png)
10. Open **Visual Studio Code**.
   ![Profiles](../graphics/Lab1_AI_Agent/22.12.png)
11. Select **File > Open Folder**.
   ![Profiles](../graphics/Lab1_AI_Agent/22.13.png)
12. Choose the **AIAdmin** folder. This opens a new workspace.
   ![Profiles](../graphics/Lab1_AI_Agent/22.14.png)
13. Open the Command Palette with **Ctrl+Shift+P** and select **Developer: Reload Window**.
   ![Profiles](../graphics/Lab1_AI_Agent/22.15.png)
14. Open the Command Palette with **Ctrl+Shift+P** and select **MCP: List Servers**. Click **wxcc**, then click **Start Server**. Trust the server if Visual Studio Code asks.
   ![Profiles](../graphics/Lab1_AI_Agent/22.16.png)
15. In your **mcp.json** config you should see the status of the server change to **Running**. 
   ![Profiles](../graphics/Lab1_AI_Agent/22.17.png)
   
### Task 3. Connect the OpenRouter token to Visual Studio Code

The MCP server is only the tool layer. OpenRouter supplies the model that chooses a tool and writes the answer.

1. Open the Command Palette with **Ctrl+Shift+P** and run **Chat: Manage Language Models**.
   ![Profiles](../graphics/Lab1_AI_Agent/22.18.png)
2. Select **Add Models**, then select **OpenRouter**, and press **Enter**. This adds the OpenRouter models.
   ![Profiles](../graphics/Lab1_AI_Agent/22.19.png)
3. Paste the OpenRouter API key from your credentials file and press **Enter**.
   ![Profiles](../graphics/Lab1_AI_Agent/22.20.png)
4. You will see that all models from OpenRouter are available for you to use. In the next section we will select one to use once we start the chat. 
   ![Profiles](../graphics/Lab1_AI_Agent/22.21.png)
5. You can close the **Language Models** configuration. 
   ![Profiles](../graphics/Lab1_AI_Agent/22.22.png)

### Task 4. Test the MCP server with the OpenRouter model that you configured in Visual Studio Code. 

Your entry point **<copy><w class="attendee"></w>\_2000_Channel</copy>** already exists. In the prompts below, replace **ATTENDEE_ID** with your Attendee ID. For Attendee ID 177, the name is **177_2000_Channel**.

The note is the entry point **Description**. Chat can read it and update it. The update must keep every other setting. This tenant is shared, so the only change is the description on your own entry point.

1. Open **Chat**.
    ![Profiles](../graphics/Lab1_AI_Agent/22.23.png)
2. In the model picker, select **<copy>GPT6-Luna</copy>** (`openai/gpt-6-luna`).

    <span style="color: red;">**IMPORTANT.**</span> Select this model. It keeps token use low for this lab, so the group does not run out of the shared OpenRouter limit while working on this mission. Do not leave another model selected.
    ![Profiles](../graphics/Lab1_AI_Agent/22.24.png)
3. Send the three prompts below, one at a time. Wait for each answer before you send the next. Replace **ATTENDEE_ID** in the second and third prompts.

    ``` text
    Describe your Contact Center capabilities.
    Organization ID: e56f00d4-98d8-4b62-a165-d05a41243d98
    ```

    You should receive a response about the capabilities that are available with this MCP tool and the LLM model.
    ![Profiles](../graphics/Lab1_AI_Agent/22.25.png)
4. Now ask the question about some Control Hub configurations. See the example below.

    ``` text
    What is the configuration related to ATTENDEE_ID_2000_Channel?
    ```

    You will be prompted to allow the use of the tools. Just click allow.
    ![Profiles](../graphics/Lab1_AI_Agent/22.26.png)

    You should see the results.
    ![Profiles](../graphics/Lab1_AI_Agent/22.27.png)

### What you completed

- Connected the **Webex Contact Center MCP** server in `.vscode/mcp.json` with a token generated for that server.
- Connected the **OpenRouter** API key to Visual Studio Code.
- Asked Chat for its Contact Center capabilities, and looked up your entry point using the MCP server tools and the LLM model.

<p style="text-align:center"><strong>Congratulations, you have officially completed this mission! 🎉🎉 </strong></p>
