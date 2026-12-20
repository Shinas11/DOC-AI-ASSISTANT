package com.hr.assist.hrAIAssist.controller;


import com.hr.assist.hrAIAssist.service.DocumentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {

    private final DocumentService documentService;

    public DocumentController(DocumentService documentService) {
        this.documentService = documentService;
    }

    @PostMapping("/upload")
    public ResponseEntity<?> upload(@RequestParam("file") MultipartFile file, @RequestParam("userId") Long userId) {
        try {
            int chunks =
                    documentService.processDocument(file);

            return ResponseEntity.ok(
                    Map.of(
                            "message",
                            "Document processed successfully",
                            "fileName",
                            file.getOriginalFilename(),
                            "chunks",
                            chunks
                    )
            );

        } catch (IllegalArgumentException e) {

            return ResponseEntity.badRequest()
                    .body(
                            Map.of(
                                    "error",
                                    e.getMessage()
                            )
                    );

        } catch (IOException e) {

            return ResponseEntity.internalServerError()
                    .body(
                            Map.of(
                                    "error",
                                    "Unable to process PDF"
                            )
                    );
        }
    }
}