package com.hr.assist.hrAIAssist.dto;


import jakarta.validation.constraints.NotBlank;

public record SearchRequest(

        @NotBlank(message = "Query is required")
        String query,
        Integer userUid
) {
}
