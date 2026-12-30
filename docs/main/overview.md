---
#icon: material/folder-open-outline
icon: material/bullseye-arrow
---

## Get your login credentials

On your screen, look for the file named **LTRCCT-2000_Attendee(ID)**. Open the file.<br>
    ![Profiles](../graphics/Lab1_AI_Agent/Login5-1.png)

Open the file. You should see the following information related to your ID. One of the items is the Attendee ID that you will need to enter in the next step.
   ![Profiles](../graphics/Lab1_AI_Agent/Login5.png)

As the next step, you need to set up your lab for your Attendee ID. In this case, you will all do configuration on the same tenant without interrupting other users.

<!-- Markdown content with embedded HTML -->
<div class="attendee-id-box">
    <h3><b>Please submit the Attendee ID below.</b></h3>
    <p>All configuration entries in the lab guide will be renamed to include your Attendee ID.</p>
    <form id="info">
        <label for="attendee">Attendee ID:</label>
        <input type="text" id="attendee" name="attendee" placeholder="Enter 3 digits" maxlength="3" required>
        <button type="button" onclick="setValues()">Save</button>
    </form>
    <p class="attendee-id-status">Your stored Attendee ID is: <w class="attendee">No ID stored</w></p>
</div>

## Overview of the lab's Use Case


You are designing a **Webex AI Agent** for a flower shop to assist customers with answering questions and ordering flowers. To support agents and supervisors with the latest AI tools, you will configure **AI Assistant** features.


### AI Agent Capabilities

- **Recommending flowers based on customer preferences or occasions**
- **Collecting order details for both standard and custom bouquets**
- **Calculating total price in real time**
- **Gathering delivery information, including address and delivery date**
- **Order confirmations via SMS**
- **Transferring to a specific queue with human agents, when needed for complex inquiries**

### Administrators Support

- **Connect Visual Studio Code to the Webex Contact Center MCP server**
- **Ask about entry points, dial numbers, and voice flows in plain language**
- **Review and update Control Hub configuration from the AI client**

### Human Agent Support

- **Enable the agent with call summaries**
- **Provide live transcripts to improve the understanding of the customer's request**
- **Suggest a response to the agent based on the knowledge base**
- **Utilize the AI Memory feature to increase the customer experience over the call**

### Supervisor Support

- **Evaluate agent's and AI Agent's quality of service using Evaluation form**

## Learning Objectives

Welcome to **"Hands-on AI in Action with Webex Contact Center: Building Connected Intelligence from Self-Service to Agent Assistance"**

### ![Profiles](../graphics/NewLab/Overview/1.1.png)

In this lab, participants will: <br><br>
**• Uncover Trends & Opportunities:** Analyze customer conversation data to identify key themes, trends, and automation opportunities for improved service efficiency. <br><br>
**• Integrate Intelligent AI Agents:** Utilize Cisco Autonomous AI Agent to build dynamic, context-aware self-service flows that adapt to customer needs in real-time. <br><br>
**• Seamless AI-to-Human Collaboration:** Experience smooth transitions from AI agents to human agents, ensuring continuous context and interaction summaries for effective issue resolution. <br><br>
**• Enable Administrators with AI Tools:** Use AI tools that help build and support the Webex Contact Center environment. <br><br>
**• Enhance In-Interaction Insights:** Experience AI-driven call summarization and AI Memory to enhance agent productivity and service quality.<br><br>
**• Evaluate Agent's performance:** Learn to leverage AI QM to evaluate the agent's quality of provided service based on the preconfigured template.<br><br>
**• Administer in plain language:** Connect Visual Studio Code to the Contact Center MCP and ask about your configuration.

## Disclaimer

The lab design and configuration examples provided are for educational purposes. For production design queries, please consult your Cisco representative or an authorized Cisco partner.
Let’s get started and discover how **Webex Contact Center Flow Designer** takes customer experiences from good to great!
