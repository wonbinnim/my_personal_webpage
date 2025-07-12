package com.example.my_page.controller;

import com.example.my_page.domain.Profile;
import com.example.my_page.domain.Project;
import com.example.my_page.dto.ProfileUpdateDto;
import com.example.my_page.dto.ProjectUpdateDto;
import com.example.my_page.service.ProfileService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    @Autowired
    private ProfileService profileService;


    @PostMapping("/auth")
    public ResponseEntity<Map<String, Object>> authenticate(@RequestParam String password) {
        String ps = profileService.getPassword();
        if(ps.equals(password)) {
         
            return ResponseEntity.ok(Map.of("success", true, "message", "인증 성공"));
        }
        else{
            return ResponseEntity.badRequest().body(Map.of("success",false, "message","비밀번호가 다릅니다"));
        }
    }

    @PostMapping("/update")
    public ResponseEntity<Map<String, Object>> updateProfile(@Valid @ModelAttribute ProfileUpdateDto dto, BindingResult bindingResult) {
        if (bindingResult.hasErrors()) {
            return ResponseEntity.badRequest().body(Map.of("success",false, "message","이름은 필수"));
        }

        Profile updateProfile = profileService.updateProfile(dto);
        return ResponseEntity.ok(Map.of("success",true, "message", "프로필 업데이트 성공", "profile", updateProfile));
    }

}
