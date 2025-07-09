package com.example.my_page.service;

import com.example.my_page.domain.Profile;
import com.example.my_page.dto.ProfileUpdateDto;
import com.example.my_page.repository.ProfileRepository;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.util.Optional;

@NoArgsConstructor
@Service
public class ProfileService {

    @Autowired
    private ProfileRepository profileRepository;

    @Value("${app.upload.path}")
    private String uploadBasePath;

    //프로필 불러오기
    public Profile getProfile() {
        Optional<Profile> profile = profileRepository.findById(1);
        if(profile.isPresent()) {
            return profile.get();
        }
        else{
            throw new RuntimeException("프로필 준비 중");
        }
    }

    //프로필 수정하기
    public Profile updateProfile(ProfileUpdateDto dto) {
        Profile profile = getProfile();

        profile.setName(dto.getName());
        profile.setEducation(dto.getEducation());
        profile.setIntroduction(dto.getIntroduction());
        profile.setEmail(dto.getEmail());
        profile.setGithub(dto.getGithub());
        profile.setPhone(dto.getPhone());

        //사진파일처리
        if(dto.getImage()!=null && !dto.getImage().isEmpty()){
            try {
                String imagePath = saveProfileImage(dto.getImage());
                profile.setImagePath(imagePath);
            } catch (IOException e) {
                throw new RuntimeException("파일 저장 중 오류가 발생했습니다: " + e.getMessage());
            }
        }
        
        return profileRepository.save(profile);
    }

    public String saveProfileImage(MultipartFile image) throws IOException {
        // 프로필 전용 디렉토리
        String uploadDir = uploadBasePath + "/profiles/";
        String fileName = System.currentTimeMillis() + "_" + image.getOriginalFilename();
        String filePath = uploadDir + fileName;

        // 디렉토리 생성
        File directory = new File(uploadDir);
        if (!directory.exists()) {
            directory.mkdirs();
        }

        // 파일 저장
        image.transferTo(new File(filePath));

        return fileName;  // 파일명만 반환
    }

    public String getPassword() {
        Optional<Profile> profile = profileRepository.findById(1);
        if (profile.isPresent()) {
            return profile.get().getPassword();
        } else {
            throw new RuntimeException("프로필 준비 중");
        }
    }
}
