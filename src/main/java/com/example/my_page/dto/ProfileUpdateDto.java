package com.example.my_page.dto;

import lombok.Data;
import org.springframework.web.multipart.MultipartFile;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Email;

@Data
public class ProfileUpdateDto {

    @NotBlank(message = "이름 필수")
    private String name;

    private String education;

    private String introduction;

    @Email(message="이메일 형식이 아닙니다.")
    private String email;

    private String github;

    private String phone;

    private MultipartFile image;
}
