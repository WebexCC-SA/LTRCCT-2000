---
#icon: material/folder-open-outline
icon: material/medal
---

# Mission 5: Configure Transfer Action for Webex AI Agent

**<details><summary>What is a Transfer to Webex AI Agent Action? <span style="color: orange;"></span></summary>**

Transfer Action is a task that an AI agent performs by understanding user intents and transferring the interaction back to the WxCC flow with custom data for connecting to another Webex AI Agent.

## </details>

## Mission overview

Your mission is to:

For this mission, the proctor has created a Webex AI Agent named **Flower_Wholesale**. The goal of this mission is to transfer the call from the AI Agent that you created to **Flower_Wholesale** AI Agent using the Transfer operation. <br>
![Profiles](../graphics/Lab1_AI_Agent/TransfertoAI.png)

---

## Build

### Task 1. Configure Voice flow to Transfer the call to **Flower_Wholesale** AI Agent

1. Go to **Collaboration Control Hub** and open up your flow **<copy>AutonomousAI_Flow_2000_<w class="attendee"></w></copy>**. Click on **Edit** the flow.
   ![Profiles](../graphics/Lab1_AI_Agent/14.6.gif)

2. Click on **Case** node and add one more option with value **<copy>Wholesale</copy>**.
   ![Profiles](../graphics/Lab1_AI_Agent/14.7.gif)

3. Bring additional **VirtualAgentV2** node to the flow.
   ![Profiles](../graphics/Lab1_AI_Agent/14.8.gif)

4. Connect **Wholesale** output from **Case** node to **VirtualAgentV2**. Connect **Handled** output from **VirtualAgentV2** to the **DisconnectContact** node. Connect **Escalate** output from **VirtualAgentV2** to the default Queue that is configured with **<w class="attendee"></w>\_2000_Voice_Queue**.
   ![Profiles](../graphics/Lab1_AI_Agent/14.9.gif)

5. Click on the **VirtualAgentV2** and select **Webex AI Agent (Autonomous)** with name **Flower_Wholesale**.
   ![Profiles](../graphics/Lab1_AI_Agent/14.10.gif)

6. **Validate** and **Publish** the flow.
   ![Profiles](../graphics/Lab1_AI_Agent/14.11.gif)

### Task 2. Test Webex AI Agent transfer to Webex AI Agent

Place a call to the number associated with your Channel **<copy><w class="attendee"></w>\_2000_Channel</copy>** and ask to order several boxes of roses. **For example, ask for 2 boxes of red roses**. You will be connected to an AI agent who can assist you with ordering flowers if you need to purchase at least one box (each box contains 100 flowers). In this case, the price will be different. Below, you can find the screenshot of the knowledge base used by the Flower_Wholesale AI Agent.
![Profiles](../graphics/Lab1_AI_Agent/14.12.png)


(<span style="color: red;"><strong>Read Only</strong></span>) You can also review the full configuration of the **Flower_Wholesale** AI Agent in AI Agent Studio.
![Profiles](../graphics/Lab1_AI_Agent/14.14.png)


### Task 3. Configure the context share between two AI Agents.

For now, when the first AI agent transferred the call to the second AI agent, the context was not shared. So the wholesale AI agent would need to ask the customer questions about the context that was already shared with the first AI agent. For example, how many boxes of flowers they need. There is a feature to share the context between AI agents and you will be enabling it in this Task. 

1. Go to your voice flow and open up the configurations for the Wholesale AI agent.
![Profiles](../graphics/Lab1_AI_Agent/14.15.png)

2. Open up **State Event** section and under the **Event Data** enter the following (use the **copy** icon on the code block):

    ``` json
    {
      "agent_metadata": {
        "dynamic_welcome_message": true
      }
    }
    ```

    ![Profiles](../graphics/Lab1_AI_Agent/14.16.png)

3. **Validate** and **Publish** the flow. 
    ![Profiles](../graphics/Lab1_AI_Agent/14.17.png)


4. Place a test call and ask to order 3 boxes of red roses. You should be redirected to the Wholesale department and the second AI agent should know the context of the conversation once it is connected.

### Task 4. Mission Question

Answer the question for this mission. Slido uses the Attendee ID you saved in Getting Started as your name.

<div class="slido-mission-question" data-slido-src="https://app.sli.do/event/oLqPcwF31B4e3a1U5H8Cbz/embed/polls/da4609d5-5ebe-4326-9286-f39274b484af">
<iframe src="https://app.sli.do/event/oLqPcwF31B4e3a1U5H8Cbz/embed/polls/da4609d5-5ebe-4326-9286-f39274b484af" frameBorder="0" allow="clipboard-write" title="Slido"></iframe>
</div>

<p style="text-align:center"><strong>Congratulations, you have officially completed this mission! 🎉🎉 </strong></p>