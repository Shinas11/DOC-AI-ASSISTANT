package com.hr.assist.hrAIAssist.controller;


import com.hr.assist.hrAIAssist.dto.SearchRequest;
import com.hr.assist.hrAIAssist.dto.SearchResponse;
import com.hr.assist.hrAIAssist.service.RagService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/search")
public class UserSearchController {

    private final RagService ragService;

    public UserSearchController(RagService ragService) {
        this.ragService = ragService;
    }

    @PostMapping
    public ResponseEntity<SearchResponse> search(
            @Valid @RequestBody SearchRequest request) {

        SearchResponse response =
                ragService.search(request.query());

        return ResponseEntity.ok(response);
    }
}
