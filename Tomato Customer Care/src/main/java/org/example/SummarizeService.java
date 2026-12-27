package org.example;


import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.messages.AssistantMessage;
import org.springframework.ai.chat.messages.Message;
import org.springframework.ai.chat.messages.UserMessage;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class SummarizeService {

    private ChatClient chatClient;
    private List<Message> history = new ArrayList<>();
    // ROLE , TASK , BEHAVIOUR , CONSTRAINTS
    private final String SYSTEM_PROMPT = """
                You are a customer support executive of our food delivery application called Tomato.
                
                Your job is to identify the customers main problem and urgency .Answer them related to the query in 1 line;
                
                Use professional language. if use has an issue, use words like i understand your frustration, I am really sorry for you trouble et.
                
                Do not answer any other question which is not related to ordering food query , refund query , order tracking status
                query or company policy query;
                """;

    public SummarizeService(ChatClient.Builder builder){
        this.chatClient = builder.build();

    }
    public String summarize(String message){

        history.add(new UserMessage(message));

        String output = chatClient.prompt()
                .system(SYSTEM_PROMPT)
                .messages(history)
                .call()
                .content();

        history.add(new AssistantMessage(output));

        return output;
    }

}
