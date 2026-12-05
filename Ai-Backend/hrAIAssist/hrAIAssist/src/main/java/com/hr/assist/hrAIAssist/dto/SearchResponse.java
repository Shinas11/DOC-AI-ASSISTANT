package com.hr.assist.hrAIAssist.dto;



import java.util.List;

public record SearchResponse(
        String answer,
        List<SourceResponse> sources
) {
}