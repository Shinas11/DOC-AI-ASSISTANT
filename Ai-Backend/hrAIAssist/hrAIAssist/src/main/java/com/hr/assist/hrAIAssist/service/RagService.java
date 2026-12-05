package com.hr.assist.hrAIAssist.service;



import com.hr.assist.hrAIAssist.dto.SearchResponse;
import com.hr.assist.hrAIAssist.dto.SourceResponse;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.SearchRequest;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RagService {

    private final VectorStore vectorStore;
    private final ChatClient chatClient;

    public RagService(
            VectorStore vectorStore,
            ChatClient chatClient) {

        this.vectorStore = vectorStore;
        this.chatClient = chatClient;
    }

    public SearchResponse search(String query) {

        List<Document> documents =
                vectorStore.similaritySearch(
                        SearchRequest.builder()
                                .query(query)
                                .topK(5)
                                .similarityThreshold(0.50)
                                .build()
                );

        if (documents == null ||
                documents.isEmpty()) {

            return new SearchResponse(
                    "The information is not available in the HR policy documents.",
                    List.of()
            );
        }

        String context =
                documents.stream()
                        .map(Document::getText)
                        .reduce(
                                "",
                                (a, b) -> a + "\n\n---\n\n" + b
                        );

        String prompt = """
                You are an HR policy assistant.

                Answer the employee's question using ONLY
                the HR policy context provided below.

                Do not invent policies, numbers, dates,
                benefits or rules.

                If the answer is not present in the context,
                respond exactly:

                "The information is not available in the HR policy documents."

                Keep the answer clear and concise.

                HR POLICY CONTEXT:
                %s

                EMPLOYEE QUESTION:
                %s
                """.formatted(
                context,
                query
        );

        String answer =
                chatClient
                        .prompt()
                        .user(prompt)
                        .call()
                        .content();

        List<SourceResponse> sources =
                documents.stream()
                        .map(document ->
                                new SourceResponse(
                                        String.valueOf(
                                                document.getMetadata()
                                                        .get("source")
                                        ),
                                        document.getMetadata()
                                                .get("chunkNumber")
                                )
                        )
                        .distinct()
                        .toList();

        return new SearchResponse(
                answer,
                sources
        );
    }
}
