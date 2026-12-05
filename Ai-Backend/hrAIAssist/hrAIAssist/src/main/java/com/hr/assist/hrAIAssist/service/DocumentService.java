package com.hr.assist.hrAIAssist.service;


import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class DocumentService {

    private final FileHandlerService pdfService;
    private final TextChunkService chunkService;
    private final VectorStore vectorStore;

    public DocumentService(
            FileHandlerService pdfService,
            TextChunkService chunkService,
            VectorStore vectorStore) {

        this.pdfService = pdfService;
        this.chunkService = chunkService;
        this.vectorStore = vectorStore;
    }

    public int processDocument(MultipartFile file)
            throws IOException {

        if (file.isEmpty()) {
            throw new IllegalArgumentException(
                    "File cannot be empty"
            );
        }

        String fileName = file.getOriginalFilename();

        if (fileName == null ||
                !fileName.toLowerCase().endsWith(".pdf")) {

            throw new IllegalArgumentException(
                    "Only PDF files are supported"
            );
        }

        String text = pdfService.extractText(file);

        if (text == null || text.isBlank()) {

            throw new IllegalArgumentException(
                    "No readable text found in PDF"
            );
        }

        List<String> chunks =
                chunkService.splitText(text);

        List<Document> documents =
                new ArrayList<>();

        for (int i = 0; i < chunks.size(); i++) {

            String chunk = chunks.get(i);

            Map<String, Object> metadata =
                    new HashMap<>();

            metadata.put(
                    "source",
                    fileName
            );

            metadata.put(
                    "chunkNumber",
                    i + 1
            );

            Document document =
                    new Document(
                            chunk,
                            metadata
                    );

            documents.add(document);
        }

        vectorStore.add(documents);

        return documents.size();
    }
}
