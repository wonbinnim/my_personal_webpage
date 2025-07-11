package com.example.my_page.controller;


import com.example.my_page.domain.StoragedFile;
import com.example.my_page.service.StorageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/storage")
@CrossOrigin(origins = "*")
public class StorageController {


    @Autowired
    private StorageService storageService;

    @PostMapping("/upload")
    public ResponseEntity<Map<String, Object>> upload(
            @RequestParam("file") MultipartFile file,
            @RequestParam("title") String title) {

        try{
            StoragedFile storagedFile = storageService.saveFile(file, title);
            return ResponseEntity.ok(Map.of("success", true, "message", "파일업로드 성공", "file", storagedFile));
        }
        catch(Exception e){
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("success",false, "message","파일업로드 실패"));
        }
    }

    @GetMapping("/files")
    public ResponseEntity<List<Map<String, Object>>> getFiles() {
        List<StoragedFile> files = storageService.getAllFiles();
        List<Map<String, Object>> response = files.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }

    @GetMapping("/files/{id}/download")
    public ResponseEntity<Resource> downloadFile(@PathVariable Long id, @RequestParam(required = false) Boolean preview) {
        try {
            StoragedFile fileEntity = storageService.getFileById(id);

            File file = new File(fileEntity.getFilePath());
            if (!file.exists()) {
                return ResponseEntity.notFound().build();
            }

            Resource resource = new FileSystemResource(file);

            String dispositionType = (preview != null && preview) ? "inline" : "attachment";

            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION,
                            dispositionType + "; filename=\"" + fileEntity.getFileName() + "\"")
                    .contentType(MediaType.parseMediaType(fileEntity.getContentType()))
                    .body(resource);

        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/files/{id}")
    public ResponseEntity<?> deleteFile(@PathVariable Long id) {
        try {
            storageService.deleteFile(id);

            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "파일이 삭제되었습니다");

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "파일 삭제 실패: " + e.getMessage());

            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(errorResponse);
        }
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStorageStats() {
        Map<String, Object> stats = storageService.getStorageStats();
        return ResponseEntity.ok(stats);
    }

    private Map<String, Object> convertToDto(StoragedFile file) {
        Map<String, Object> dto = new HashMap<>();
        dto.put("id", file.getId());
        dto.put("title", file.getTitle());
        dto.put("fileName", file.getFileName());
        dto.put("fileSize", file.getFileSize());
        dto.put("contentType", file.getContentType());
        dto.put("fileExtension", file.getFileExtension());
        dto.put("uploadAt", file.getUploadAt().toString());
        return dto;
    }
}

