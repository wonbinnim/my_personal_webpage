package com.example.my_page.dto;

import jakarta.persistence.Id;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ProjectUpdateDto {

    private Integer id;

    @NotBlank(message = "제목은 필수")
    private String title;

    private String content;

    private String period;

    private String githubLink;


}
