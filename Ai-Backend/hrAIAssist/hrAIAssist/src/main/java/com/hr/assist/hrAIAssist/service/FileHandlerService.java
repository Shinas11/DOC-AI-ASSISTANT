package com.hr.assist.hrAIAssist.service;



import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@Service
/**
 * Service responsible for handling uploaded files and extracting their text content
 * for downstream processing (e.g., chunking and embedding generation).
 */
public class FileHandlerService {

    /**
     * Extracts all readable text content from an uploaded PDF file.
     *
     * @param file the uploaded PDF as a {@link MultipartFile}
     * @return the extracted plain text from the PDF document
     * @throws IOException if the file bytes cannot be read, or if the PDF fails to load or parse
     */
    public String extractText(MultipartFile file) throws IOException {
        // Load the PDF into memory using Apache PDFBox; try-with-resources ensures proper cleanup
        try (PDDocument document = Loader.loadPDF(file.getBytes())) {
            PDFTextStripper stripper = new PDFTextStripper();
            return stripper.getText(document);
        }
    }
}
